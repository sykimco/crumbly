param(
    [ValidateSet('smoke', 'peak', 'headroom', 'stress', 'stressplus', 'capacity100')][string]$Stage = 'smoke',
    [int]$Repeat = 1,
    [int]$Seed = 20261230,
    [int]$Bakeries = 19170,
    [int]$Users = 100,
    [int]$Courses = 300,
    [int]$Reviews = 500,
    [int]$Posts = 200,
    [ValidateSet('cold', 'warm')][string]$Cache = 'warm'
)
$ErrorActionPreference = 'Stop'
if ($Repeat -lt 1 -or $Repeat -gt 3) { throw 'Repeat must be 1..3' }
$stages = @{ smoke = @(1, '1m'); peak = @(5, '5m'); headroom = @(15, '5m'); stress = @(30, '5m'); stressplus = @(50, '5m'); capacity100 = @(100, '5m') }
$root = Split-Path -Parent $PSScriptRoot
$compose = Join-Path $PSScriptRoot 'compose.yaml'
$results = Join-Path $PSScriptRoot 'results'
New-Item -ItemType Directory -Force -Path $results | Out-Null
if (-not $env:PERF_DB_PASSWORD) { $env:PERF_DB_PASSWORD = [Convert]::ToHexString([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(24)) }
if (-not $env:PERF_AUTH_TOKEN) { $env:PERF_AUTH_TOKEN = [Convert]::ToHexString([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32)) }
$env:RATE = [string]$stages[$Stage][0]
$env:DURATION = $stages[$Stage][1]
$env:CACHE_MODE = $Cache
$env:BAKERY_COUNT = [string]$Bakeries
$env:COURSE_COUNT = [string]$Courses
$env:POST_COUNT = [string]$Posts
$env:PYTHONIOENCODING = 'utf-8'
$sha = (git -C $root rev-parse HEAD).Trim()
for ($iteration = 1; $iteration -le $Repeat; $iteration++) {
    $env:RUN_ID = "${Stage}-${Cache}-${iteration}"
    Write-Host "Preparing isolated data for $env:RUN_ID"
    docker compose -f $compose down -v --remove-orphans | Out-Null
    if ($LASTEXITCODE -ne 0) { throw 'Could not reset performance containers' }
    docker compose -f $compose up -d --build db tmap backend
    if ($LASTEXITCODE -ne 0) { throw 'Could not start performance containers' }
    $ready = $false
    for ($attempt = 0; $attempt -lt 60; $attempt++) {
        try {
            Invoke-RestMethod -Uri 'http://127.0.0.1:18080/__perf/actuator/health' -Headers @{ 'X-Perf-Subject' = 'perf-1'; 'X-Perf-Token' = $env:PERF_AUTH_TOKEN } -TimeoutSec 2 | Out-Null
            $ready = $true
            break
        } catch { Start-Sleep -Seconds 2 }
    }
    if (-not $ready) { docker compose -f $compose logs --tail=80 backend; throw 'Backend did not become ready' }
    python (Join-Path $PSScriptRoot 'seed.py') --seed $Seed --bakeries $Bakeries --users $Users --courses $Courses --reviews $Reviews --posts $Posts |
        docker compose -f $compose exec -T db sh -c 'MYSQL_PWD="$MYSQL_PASSWORD" mysql -u"$MYSQL_USER" "$MYSQL_DATABASE"'
    if ($LASTEXITCODE -ne 0) { throw 'Could not seed performance database' }
    $manifest = [ordered]@{ commit = $sha; run = $env:RUN_ID; seed = $Seed; bakeries = $Bakeries; users = $Users; courses = $Courses; reviews = $Reviews; posts = $Posts; target_http_rps = $env:RATE; planned_iterations_per_minute = [Math]::Round([double]$env:RATE * 60 / 2.32); duration = $env:DURATION; cache = $Cache; date_utc = [DateTime]::UtcNow.ToString('o') }
    $manifest | ConvertTo-Json | Set-Content -Encoding utf8 (Join-Path $results "$env:RUN_ID.manifest.json")
    Write-Host 'Warm-up: 30 seconds at approximately 1 HTTP RPS'
    docker compose -f $compose run --rm -e RATE=1 -e DURATION=30s -e WARMUP=1 -e RUN_ID=warmup k6 run --quiet /scripts/baseline.js | Out-Null
    if ($LASTEXITCODE -ne 0) { throw 'Warm-up failed' }
    if ($Cache -eq 'warm') {
        Invoke-RestMethod -Uri 'http://127.0.0.1:18080/api/routes?from=1&to=2&transport=WALK' -TimeoutSec 5 | Out-Null
    }
    docker compose -f $compose exec -T db sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -uroot -e "TRUNCATE TABLE performance_schema.events_statements_summary_by_digest;"' | Out-Null
    if ($LASTEXITCODE -ne 0) { throw 'Could not reset SQL counters' }
    $job = Start-Job -FilePath (Join-Path $PSScriptRoot 'collect.ps1') -ArgumentList (Join-Path $results "$env:RUN_ID.resources.csv"), $env:PERF_AUTH_TOKEN, 5
    try {
        docker compose -f $compose run --rm k6 run --quiet --summary-export "/results/$env:RUN_ID.json" /scripts/baseline.js
        if ($LASTEXITCODE -ne 0) { throw 'k6 thresholds failed' }
    } finally {
        Stop-Job $job -ErrorAction SilentlyContinue
        Receive-Job $job | Out-Null
        Remove-Job $job -Force
    }
    docker compose -f $compose exec -T tmap python -c 'import urllib.request; print(urllib.request.urlopen("http://127.0.0.1:8081/metrics").read().decode())' |
        Set-Content -Encoding utf8 (Join-Path $results "$env:RUN_ID.tmap.json")
    docker compose -f $compose exec -T db sh -c 'MYSQL_PWD="$MYSQL_PASSWORD" mysql -u"$MYSQL_USER" "$MYSQL_DATABASE" -N -e "SELECT COUNT(*) FROM bakery; SELECT COUNT(*) FROM course; SELECT COUNT(*) FROM user_post_comment;"' |
        Set-Content -Encoding utf8 (Join-Path $results "$env:RUN_ID.counts.txt")
    docker compose -f $compose exec -T db sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -uroot -N -e "SELECT COUNT(*) FROM mysql.slow_log;"' |
        Set-Content -Encoding utf8 (Join-Path $results "$env:RUN_ID.slow-count.txt")
    docker compose -f $compose exec -T db sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -uroot -N -e "SELECT DIGEST_TEXT,COUNT_STAR,ROUND(SUM_TIMER_WAIT/1000000000000,3) FROM performance_schema.events_statements_summary_by_digest WHERE SCHEMA_NAME = 0x6372756d626c795f70657266 ORDER BY SUM_TIMER_WAIT DESC LIMIT 20;"' |
        Set-Content -Encoding utf8 (Join-Path $results "$env:RUN_ID.query-digests.tsv")
    python (Join-Path $PSScriptRoot 'summarize.py') (Join-Path $results "$env:RUN_ID.json") (Join-Path $results "$env:RUN_ID.summary.csv")
    python (Join-Path $PSScriptRoot 'cache.py') (Join-Path $results "$env:RUN_ID.json") (Join-Path $results "$env:RUN_ID.tmap.json") (Join-Path $results "$env:RUN_ID.cache.csv") $Cache
    python (Join-Path $PSScriptRoot 'resources.py') (Join-Path $results "$env:RUN_ID.resources.csv") (Join-Path $results "$env:RUN_ID.resources-summary.csv")
}
python (Join-Path $PSScriptRoot 'aggregate.py')
