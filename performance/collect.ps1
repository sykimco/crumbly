param(
    [Parameter(Mandatory)][string]$Output,
    [Parameter(Mandatory)][string]$Token,
    [int]$IntervalSeconds = 5
)
$ErrorActionPreference = 'Stop'
$headers = @{ 'X-Perf-Subject' = 'perf-1'; 'X-Perf-Token' = $Token }
$path = [System.IO.Path]::GetFullPath($Output)
$metrics = @('jvm.memory.used?tag=area:heap', 'jvm.gc.pause', 'hikaricp.connections.active', 'hikaricp.connections.pending')
"time,source,name,value" | Set-Content -LiteralPath $path
while ($true) {
    $time = [DateTime]::UtcNow.ToString('o')
    foreach ($metric in $metrics) {
        try {
            $result = Invoke-RestMethod -Uri "http://127.0.0.1:18080/__perf/actuator/metrics/$metric" -Headers $headers -TimeoutSec 3
            $value = ($result.measurements | Where-Object statistic -EQ 'VALUE' | Select-Object -First 1).value
            if ($null -eq $value) { $value = ($result.measurements | Select-Object -First 1).value }
            '"{0}",actuator,"{1}",{2}' -f $time, $metric, $value | Add-Content -LiteralPath $path
        } catch { }
    }
    $stats = docker stats --no-stream --format '{{.Name}},{{.CPUPerc}},{{.MemUsage}}' 2>$null
    foreach ($line in $stats) {
        if ($line -match '^crumbly-perf-') { '"{0}",docker,"{1}","{2}"' -f $time, ($line -split ',')[0], ($line -split ',', 2)[1] | Add-Content -LiteralPath $path }
    }
    Start-Sleep -Seconds $IntervalSeconds
}
