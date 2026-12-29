---
title: "MEAL: A Benchmark for Continual Multi-Agent Reinforcement Learning"
authors: ["Tristan Tomilin", "Luka van den Boogaard", "Samuel Garcin", "Constantin Ruhdorfer", "Bram Grooten", "Fabrice Kusters", "Yali Du", "Andreas Bulling", "Mykola Pechenizkiy", "Meng Fang"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=Mxg6mo1Xzj"
abstract: "Benchmarks play a central role in reinforcement learning (RL) research, yet their computational constraints often shape what is studied. Despite the motivation of lifelong learning, most continual RL papers consider only 3–10 sequential tasks, as CPU-bound environments make longer sequences impractical. Meanwhile, continual learning in cooperative multi-agent settings remains largely unexplored. To address these gaps, we introduce MEAL (Multi-agent Environments for Adaptive Learning), the first benchmark for continual multi-agent RL. By leveraging JAX and GPU acceleration, MEAL enables training on sequences of 100 tasks on a single GPU in a few hours. We find that long task sequences reveal failure modes that do not appear at smaller scales."
draft: false
graphLabel: "MEAL"
graphDescription: "Tomilin et al. (2026). The first benchmark for continual multi-agent RL. JAX acceleration allows sequences of 100 tasks on a single GPU in a few hours, revealing failure modes that short sequences hide."
graphEdges:
  - target: continual-rl
    label: instance of
  - target: multi-agent-rl
    label: instance of
  - target: continual-world
    label: related to
---
