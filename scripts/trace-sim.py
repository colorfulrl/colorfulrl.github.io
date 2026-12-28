"""Chạy các file src/data/sim/*.py và ghi lại từng dòng cho trang Playground.

Dùng: python scripts/trace-sim.py            (tất cả)
      python scripts/trace-sim.py sarsa      (một bài)

Mỗi bước chỉ lưu những biến vừa đổi so với bước trước; trang web tự cộng dồn.
"""
import json
import sys
from pathlib import Path

SIM = Path(__file__).resolve().parent.parent / "src" / "data" / "sim"

# Tên file -> (biến đếm của vòng lặp chính, những vòng được ghi chi tiết)
SIMS = {
    "bandit": ("t", {*range(1, 13), 50, 100, 200}),
    "value_iteration": ("sweep", set(range(1, 20))),
    "monte_carlo": ("episode", {1, 2, 3, 100}),
    "td_zero": ("episode", {1, 2, 3, 100}),
    "sarsa": ("episode", {1, 2, 500}),
    "q_learning": ("episode", {1, 2, 30}),
    "dyna_q": ("episode", {1, 2, 10}),
}
SKIP = {"GOAL", "CLIFF", "MOVES"}


def clean(name, value):
    if name == "model":
        return [clean("", key) for key in value]  # chỉ cần biết đã nhớ những cặp nào
    if isinstance(value, dict):
        return [clean("", v) for v in value.values()]
    if isinstance(value, (list, tuple)):
        return [clean("", v) for v in value]
    return round(value, 4) if isinstance(value, float) else value


def trace(name):
    group, keep = SIMS[name]
    source = (SIM / f"{name}.py").read_text(encoding="utf-8").rstrip()
    code = compile(source, name, "exec")
    loop = next(i for i, l in enumerate(source.splitlines(), 1) if l.startswith(f"for {group} "))
    steps, state = [], {}
    pending = last_group = None  # pending: dòng sắp chạy, ghi lại sau khi nó chạy xong

    def record(env):
        nonlocal last_group
        current = env.get(group)
        ended = pending == loop and current == last_group  # vòng lặp chính đã hết
        last_group = current
        if current not in keep or ended:
            return
        changed = {}
        for key, value in env.items():
            if key.startswith("__") or key in SKIP or callable(value) or type(value).__name__ == "module":
                continue
            value = clean(key, value)
            if key not in state or state[key] != value:
                changed[key] = state[key] = value
        steps.append({"line": pending, **changed})

    def tracer(frame, event, arg):
        nonlocal pending
        if frame.f_code is not code:
            return None
        if event in ("line", "return"):
            if pending and pending >= loop:
                record(frame.f_locals)
            pending = frame.f_lineno if event == "line" else None
        return tracer

    sys.settrace(tracer)
    try:
        exec(code, {})
    finally:
        sys.settrace(None)

    out = SIM / f"{name}.trace.json"
    out.write_text(
        json.dumps({"code": source, "group": group, "steps": steps}, separators=(",", ":")),
        encoding="utf-8",
    )
    print(f"{name}: {len(steps)} steps, {out.stat().st_size // 1024} KB")


for sim in sys.argv[1:] or SIMS:
    trace(sim)
