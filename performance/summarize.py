"""Convert a measured k6 summary to a compact CSV; never invent missing values."""
import csv
import json
import sys


with open(sys.argv[1], encoding="utf-8") as source:
    metrics = json.load(source)["metrics"]
with open(sys.argv[2], "w", newline="", encoding="utf-8") as target:
    writer = csv.writer(target)
    writer.writerow(["metric", "count", "rate_per_second", "p50_ms", "p95_ms", "p99_ms"])
    names = ["http_reqs", "http_req_failed", "http_req_duration", "dropped_iterations", "vus_max", "response_validation_failed", "route_requests"]
    names.extend(name for name in metrics if name.startswith(("http_req_duration{flow:", "http_req_duration{endpoint:")))
    for name in names:
        values = metrics.get(name, {})
        if not values:
            continue
        if name.startswith("http_req_duration{") and values.get("max") == 0:
            continue  # k6 emits zero-valued trends for flows with no samples.
        count = values.get("count", values.get("passes", values.get("value", "")))
        rate = values.get("rate", values.get("value", "") if name == "http_req_failed" else "")
        writer.writerow([name, count, rate, values.get("med", ""), values.get("p(95)", ""), values.get("p(99)", "")])
