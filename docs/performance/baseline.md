# Crumbly baseline performance experiment

## Scope and provenance

This harness measures the current implementation before optimization. The source commit is saved in every run manifest. The run was made from a working tree containing the uncommitted performance harness and test-only instrumentation; the commit SHA alone does not identify the full harness revision. The current repository did not contain traffic analytics when this harness was written. Default community counts and flow weights below are **assumptions**, not production observations. Replace them with measurements before infrastructure sizing.

The existing CI and MySQL regression tests remain separate. k6 is intentionally not in ordinary CI.

## Isolated environment

`performance/compose.yaml` runs a dedicated `crumbly-perf` project: MySQL 8.0 (1 CPU, 1 GiB), Backend (1 CPU, 768 MiB; 256–512 MiB JVM heap; 10 Hikari connections), TMAP mock (0.25 CPU, 128 MiB), and k6 (0.5 CPU, 384 MiB). The Backend binds only to `127.0.0.1:18080`. The performance database uses its own volume. `run.ps1` deletes **only that performance volume** before each repeat and Flyway reapplies the schema.

The measurement host reported an Intel Core i5-14400F (10 cores, 16 logical processors). Docker Engine 29.10.2 reported 16 CPUs and 16,682,708,992 bytes of available memory. Container limits above, rather than the host totals, bound this experiment.

The public-data key is empty so startup/scheduled sync does not call the external service. The TMAP base URL points at the local mock. The seeded Google subjects are accepted only when both the `perf` profile and `crumbly.perf.enabled=true` are set, with a 32+ character secret header. Normal profiles have no performance authentication filter. Keep the performance port local and do not use this profile with production data.

## Assumed dataset and request model

Read-only local DB aggregate at the baseline commit: **19,170 bakeries**, 19,168 open, distributed across 17 regions. This count and region distribution are observations; the synthetic names and coordinates are assumptions. The same local DB held 1 review, 9 courses, and 1 post, which is too small to represent an initial service community. Default seed `20261230` therefore uses the observed 19,170 bakery rows and region counts, plus assumed 100 users, 300 public courses (two distinct ordered stops each), 500 distinct user/bakery reviews, 200 posts, 600 post comments, 300 course comments, 100 follows, and 200 notifications. The Python generator uses a fixed RNG seed and Flyway's actual table constraints. Synthetic bakery locations do not represent real geography.

One k6 iteration models a screen action, not one HTTP request. Assumed flow weights are bakery search 25%, bakery detail 20%, course list 15%, course detail 17%, community 15%, route 5%, and authenticated comment write 3%. Bakery search makes two requests; bakery detail, course detail, and community make three. Comment write makes an auth/CSRF request plus a POST. Weighted average is 2.32 HTTP requests per iteration. k6 converts the target HTTP RPS to an approximate iteration arrival rate; random flow selection means the actual `http_reqs.rate` may differ, especially during Smoke. Record both rates. These weights must be revised if real usage statistics become available. Image downloads, browser rendering, Google login, admin operations, and long-lived SSE connections are outside this first baseline and must be measured separately.

## Run order

From the repository root in PowerShell 7 with Docker Desktop running:

```powershell
./performance/run.ps1 -Stage smoke -Repeat 1
```

Review the Smoke summary and logs before proceeding. Then run each stable condition three times:

```powershell
./performance/run.ps1 -Stage peak -Repeat 3
./performance/run.ps1 -Stage peak -Repeat 3 -Cache cold
./performance/run.ps1 -Stage headroom -Repeat 3
./performance/run.ps1 -Stage stress -Repeat 3
./performance/run.ps1 -Stage stressplus -Repeat 3
# Only after Stress+ remains stable:
./performance/run.ps1 -Stage capacity100 -Repeat 3
```

Stages target approximately 1 HTTP RPS for 1 minute, then 5, 15, 30, and 50 HTTP RPS for 5 minutes each. A 30-second low-rate warmup precedes measurement. `-Cache cold` avoids route requests in warmup and varies the route pair; `-Cache warm` explicitly requests the fixed route pair before measurement. All repeats start from a fresh database. The runner restores its original dataset by recreating the performance volume, not by editing an existing application DB.

## Acceptance and evidence

Before measuring, the Smoke gate is HTTP failure rate below 1%, zero response validation failures, and zero dropped iterations. A failure halts progression. Higher stages use the same correctness gate; capacity is the highest stable stage under the stated resource limits. There is no invented latency SLO: report observed p50/p95/p99 per flow and overall, then decide an application SLO separately. The route mock call count is saved to compare cold and warm cache behavior. `resources.csv` samples Docker CPU/memory and Actuator heap, GC, and Hikari metrics. MySQL slow query logging is enabled at 200 ms, but the current runner does not export the slow-query table; inspect it before attributing a DB bottleneck. The collector is best effort; missing measurements must be reported as missing.

### Measured Smoke result

Run `smoke-warm-1` used source commit `4ad28226d8f663a04495e48dae9485860276645f`, the observed 19,170-bakery scale, and assumed community counts above. The target was 1 HTTP RPS for one minute; k6 completed 27 screen iterations and 64 HTTP requests, or **1.066 actual HTTP RPS**. Overall request p50/p95/p99 were **12.08/27.04/33.47 ms**. There were **0 HTTP failures, 0 validation failures, and 0 dropped iterations**. The TMAP mock was called once to prime the warm cache; the measured route request reused it. The SQL slow-query count was 0 at the 200 ms threshold. Random sampling selected no comment-write flow in this minute; a separate forced-write check completed 4 iterations and 8 HTTP requests with 0 failures and successful CSRF-protected comment creation. Its original result is `performance/results/write-check.json`. This Smoke result meets the predefined correctness gate. See `performance/results/` for per-flow values and resource samples.

### Measured Peak result

Three independent 5-minute runs targeting 5 HTTP RPS produced **5.016 median actual HTTP RPS** and **20.54 ms median overall p95**. Across the runs there were **0 failed requests, 0 validation failures, and 0 dropped iterations**. The individual runs and p99 values are retained in `performance/results/overview.csv` and the per-run CSV/JSON files. This stage meets the correctness gate; Headroom is the next stage.

### Measured Headroom result

Three independent 5-minute runs targeting 15 HTTP RPS produced **14.996 median actual HTTP RPS** and **19.35 ms median overall p95**. Across the runs there were **0 failed requests, 0 validation failures, and 0 dropped iterations**. The stage meets the correctness gate; Stress is the next stage. The lower p95 than Peak is an observation under this local test environment, not evidence of an optimization.

### Measured Stress result

Three independent 5-minute runs targeting 30 HTTP RPS produced **29.990 median actual HTTP RPS** and **15.53 ms median overall p95**. Across the runs there were **0 failed requests, 0 validation failures, and 0 dropped iterations**. Individual maximum responses exceeded 200 ms on two runs, while overall p99 medians remained below 21 ms. The stage meets the correctness gate; Stress+ is the next stage.

### Measured Stress+ result

Three independent 5-minute runs targeting 50 HTTP RPS produced **49.857 median actual HTTP RPS** and **502.42 ms median overall p95** (run p95 values: 697.59, 400.50, and 502.42 ms). The median overall p99 was **1,148.43 ms**. There were 0 failed requests and 0 dropped iterations, but latency increased sharply from Stress. All three runs sampled the full 10 active Hikari connections and pending connection counts up to 59, 38, and 42; Backend sampled roughly one full CPU. The TMAP mock had only its single priming call and the route cache hit estimate was 100%. MySQL slow-query counts over 200 ms were 0. This points to application and connection-pool pressure under these limits, though the precise cause needs profiling. The 100 RPS optional stage was **not run** because Stress+ did not remain latency-stable.

### Measured Cold versus Warm cache

Three independent 5-minute Peak Cold runs targeting 5 HTTP RPS produced **5.016 median actual HTTP RPS**, **21.28 ms median overall p95**, and **92.63 ms median overall p99**. All three runs had 0 failed requests and 0 dropped iterations. Their measured route requests and TMAP mock calls matched exactly (29/29, 29/29, and 35/35), so the estimated route cache hit rate was 0%. Peak Warm also had 5.016 median actual HTTP RPS; its overall p99 median was 24.52 ms, and its single mock call per run primed the fixed pair before measurement. Cold route p95 was about 95–101 ms, compared with roughly 6–8 ms in Warm runs. The configured mock delay was 80 ms. This comparison isolates the local mock and process cache; it does not represent real TMAP latency or rate limits.

### Verification and capacity interpretation

The modified Backend compiled and all **115 JUnit tests in 27 suites** passed using Java 17 and a separate MySQL 8.0 test schema in **2 minutes 24 seconds** (0 failures, 0 errors, 0 skipped). The Compose configuration check passed. A normal Backend returned 401 for performance authentication headers; the added test also verifies that the filter is absent from the `test` profile. Public-data credentials were not present in the performance containers.

Under these exact container limits, **30 HTTP RPS was the highest tested stage without a major latency increase**. The 50 RPS stage sustained throughput and correctness but had a p95 range of roughly 400–698 ms and p99 around 1.1–1.5 seconds. Hikari active connections reached its configured 10-connection limit on every 50 RPS run; pending connections peaked at 38–59, and Backend CPU samples approached its one-CPU limit. MySQL CPU samples remained below 41%, k6 below 14%, and the 200 ms MySQL slow-query count was 0. These observations suggest application-side throughput and connection acquisition pressure; they do not prove which code path caused the queue. No optimization was made before measuring.

`performance/results/` contains the measured artifacts for review. Each run saves a manifest, original k6 summary JSON, summary CSV, resource samples and summary, mock call count, cache estimate when supported, final row counts, slow query count, and top SQL digests. The original k6 JSON is the per-run aggregate output, not a request-by-request trace. Compare repeats using the median and range rather than choosing the best run.

## Limits and follow-up

This initial baseline does not reproduce production bakery geography, browser requests, photos, SSE connection occupancy, or an external TMAP outage. The fixed data sizes may not match the eventual service. k6 itself shares host resources; monitor its container and rerun on a separate load generator if it saturates. After the baseline, optimization experiments should retain the same seed, traffic mix, resource limits, and restore process. A later performance regression job can run Smoke on a dedicated runner, separate from the existing ordinary CI, after the baseline and thresholds are reviewed.
