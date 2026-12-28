import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_FILES = [
    os.path.join(ROOT, "assets", "js", "baitap-cpp-data-part1.js"),
    os.path.join(ROOT, "assets", "js", "baitap-cpp-data-part2.js"),
    os.path.join(ROOT, "assets", "js", "arena", "coding-challenges-data.js"),
]
private_path = os.path.join(ROOT, "server", "judge_cases.json")
private = json.load(open(private_path, "r", encoding="utf-8")) if os.path.isfile(private_path) else {}

for path in DATA_FILES:
    text = open(path, "r", encoding="utf-8").read()
    first = text.index("[", text.index("concat(") + len("concat(")) if "concat(" in text else text.index("[")
    items, end = json.JSONDecoder().raw_decode(text[first:])
    for item in items:
        item.setdefault("time_limit", 1)
        item.setdefault("memory_limit", 256)
        tests = item.get("tests") or []
        if not tests:
            continue
        is_arena = os.path.basename(path) == "coding-challenges-data.js"
        if is_arena:
            key = "arena:" + str(item.get("id", ""))
            hidden = tests
            visible = [t for t in tests if t.get("sample")]
        else:
            key = str(item.get("id", ""))
            hidden = [t for t in tests if not t.get("sample")]
            visible = [t for t in tests if t.get("sample")]
        if hidden:
            private[key] = hidden
        if hidden and not is_arena:
            item["tests"] = visible
    text = text[:first] + json.dumps(items, ensure_ascii=False, indent=2) + text[first + end:]
    with open(path, "w", encoding="utf-8", newline="") as f:
        f.write(text)

with open(os.path.join(ROOT, "server", "judge_cases.json"), "w", encoding="utf-8") as f:
    json.dump(private, f, ensure_ascii=False, indent=2)
