"""Summarize recorded resource samples without filling absent measurements."""
import csv
import sys
from collections import defaultdict

samples = defaultdict(list)
with open(sys.argv[1], newline="", encoding="utf-8-sig") as source:
    for row in csv.DictReader(source):
        if row["source"] == "actuator":
            try:
                samples[row["name"]].append(float(row["value"]))
            except ValueError:
                pass
        elif row["source"] == "docker":
            try:
                cpu, memory = row["value"].split(",", 1)
                samples[row["name"] + " cpu_percent"].append(float(cpu.rstrip("%")))
                amount, unit = memory.split(" / ", 1)[0].strip().split("MiB", 1)
                samples[row["name"] + " memory_mib"].append(float(amount))
            except ValueError:
                pass

with open(sys.argv[2], "w", newline="", encoding="utf-8") as target:
    writer = csv.writer(target)
    writer.writerow(["metric", "sample_count", "max", "last"])
    for name, values in sorted(samples.items()):
        writer.writerow([name, len(values), max(values), values[-1]])
