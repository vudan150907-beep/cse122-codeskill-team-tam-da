"""Validate public assignment metadata and matching private test-bank entries."""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILES = [
    os.path.join(ROOT, "assets", "js", "baitap-cpp-data-part1.js"),
    os.path.join(ROOT, "assets", "js", "baitap-cpp-data-part2.js"),
]
problems = []
decoder = json.JSONDecoder()
for path in FILES:
    source = open(path, encoding="utf-8").read()
    begin = source.index("[", source.index("concat(") + len("concat("))
    rows, _ = decoder.raw_decode(source[begin:])
    problems.extend(rows)

ids = [str(p.get("id", "")).strip() for p in problems]
assert len(problems) == 60, "Expected 60 assignments, got %d" % len(problems)
assert len(set(ids)) == 60 and all(ids), "Assignment IDs are missing or duplicated"
for p in problems:
    required = ("code", "title", "difficulty", "topic", "description", "summary", "input", "output", "constraints", "starter", "solution", "time_limit", "memory_limit")
    missing = [key for key in required if not p.get(key)]
    assert not missing, "%s missing %s" % (p.get("id"), ",".join(missing))
    samples = [case for case in p.get("tests", []) if case.get("sample")]
    assert len(samples) >= 1, "%s has no public sample" % p.get("id")
    assert int(p["time_limit"]) > 0 and int(p["memory_limit"]) > 0, "%s has invalid resource limits" % p.get("id")
    assert all(isinstance(x, str) and x.strip() for x in p["constraints"]), "%s has empty constraints" % p.get("id")

with open(os.path.join(ROOT, "server", "judge_cases.json"), encoding="utf-8") as fh:
    private = json.load(fh)
for p in problems:
    hidden = private.get(str(p["id"]), [])
    assert hidden, "%s has no private tests" % p["id"]
    assert all(case.get("input") is not None and case.get("output") is not None for case in hidden)

ui = open(os.path.join(ROOT, "assets", "js", "baitap.js"), encoding="utf-8").read()
assert 'openProblem(el.dataset.openId)' in ui, "Detail click handler must preserve string IDs"
assert 'PROBLEMS.find((p) => p.id === id)' in ui, "Detail lookup must use the canonical ID"
print("PASS: 60 unique assignments, required details/samples/private tests, and ID-safe detail-open path")
