"""Summarize only completed run JSON files, preserving all individual results."""
import csv
import json
from pathlib import Path
from statistics import median

results = Path(__file__).parent / "results"
groups = {}
for manifest_path in sorted(results.glob("*.manifest.json")):
    manifest = json.loads(manifest_path.read_text(encoding="utf-8-sig"))
    run = manifest["run"]
    summary_path = results / f"{run}.json"
    if not summary_path.exists():
        continue
    metrics = json.loads(summary_path.read_text(encoding="utf-8"))["metrics"]
    latency = metrics["http_req_duration"]
    requests = metrics["http_reqs"]
    row = {
        "run": run,
        "target_http_rps": float(manifest["target_http_rps"]),
        "actual_http_rps": requests["rate"],
        "request_count": requests["count"],
        "failed_requests": metrics["http_req_failed"]["passes"],
        "dropped_iterations": metrics["dropped_iterations"]["count"],
        "p50_ms": latency["med"],
        "p95_ms": latency["p(95)"],
        "p99_ms": latency["p(99)"],
    }
    groups.setdefault(run.rsplit("-", 1)[0], []).append(row)

with (results / "overview.csv").open("w", newline="", encoding="utf-8") as target:
    writer = csv.writer(target)
    writer.writerow(["stage_cache", "completed_repeats", "median_actual_http_rps", "median_p50_ms", "median_p95_ms", "median_p99_ms", "total_failed_requests", "total_dropped_iterations"])
    for name, rows in groups.items():
        writer.writerow([name, len(rows), *[round(median(row[key] for row in rows), 3) for key in ("actual_http_rps", "p50_ms", "p95_ms", "p99_ms")], sum(row["failed_requests"] for row in rows), sum(row["dropped_iterations"] for row in rows)])
