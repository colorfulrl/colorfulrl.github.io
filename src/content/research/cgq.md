---
title: "Chunk-Guided Q-Learning"
authors: ["Gwanwoo Song", "Kwanyoung Park", "Youngwoon Lee"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=yojuz84NLb"
abstract: "In offline reinforcement learning (RL), single-step temporal-difference (TD) learning can suffer from bootstrapping error accumulation over long horizons. Action-chunked TD methods mitigate this by backing up over multiple steps, but can introduce suboptimality by restricting the policy class to open-loop action sequences. To resolve this trade-off, we present Chunk-Guided Q-Learning (CGQ), a single-step TD algorithm that guides a fine-grained single-step critic by regularizing it toward a chunk-based critic trained using temporally extended backups. This reduces compounding error while preserving fine-grained value propagation. We theoretically show that CGQ attains tighter critic optimality bounds than either single-step or action-chunked TD learning alone. Empirically, CGQ achieves strong performance on challenging long-horizon OGBench tasks, often outperforming both single-step and action-chunked methods."
draft: false
graphLabel: "CGQ"
graphDescription: "Song et al. (2026). Chunk-Guided Q-Learning trains a normal single-step critic while pulling it toward a chunk-based critic with longer backups. This reduces compounding error yet keeps a reactive policy; strong on long-horizon OGBench tasks."
graphEdges:
  - target: q-chunking
    label: extends
  - target: offline-rl
    label: instance of
  - target: ogbench
    label: evaluated on
---
