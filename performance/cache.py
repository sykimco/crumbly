"""Estimate route cache hits from the k6 request counter and mock call counter."""
import csv
import json
import sys

summary = json.load(open(sys.argv[1], encoding="utf-8"))
mock = json.load(open(sys.argv[2], encoding="utf-8-sig"))
requests = summary["metrics"].get("route_requests", {}).get("count", 0)
mock_calls = mock["calls"]
priming_calls = 1 if sys.argv[4] == "warm" else 0
measured_mock_calls = max(0, mock_calls - priming_calls)
hit_rate = (requests - measured_mock_calls) / requests if requests else None
with open(sys.argv[3], "w", newline="", encoding="utf-8") as target:
    writer = csv.writer(target)
    writer.writerow(["route_requests", "mock_calls_including_priming", "measured_mock_calls", "estimated_hit_rate"])
    writer.writerow([requests, mock_calls, measured_mock_calls, "" if hit_rate is None else round(hit_rate, 4)])
