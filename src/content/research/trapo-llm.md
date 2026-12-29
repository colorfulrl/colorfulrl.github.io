---
title: "Trust-Region Adaptive Policy Optimization"
authors: ["Mingyu Su", "Jian Guan", "Yuxian Gu", "Minlie Huang", "Hongning Wang"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=oXlSEcxD6N"
abstract: "Post-training methods, especially Supervised Fine-Tuning (SFT) and Reinforcement Learning (RL), play an important role in improving large language models' (LLMs) complex reasoning abilities. However, the dominant two-stage pipeline (SFT then RL) suffers from a key inconsistency: SFT enforces rigid imitation that suppresses exploration and induces forgetting, limiting RL's potential for improvements. We address this inefficiency with TRAPO (Trust-Region Adaptive Policy Optimization), a hybrid framework that interleaves SFT and RL within each training instance by optimizing SFT loss on expert prefixes and RL loss on the model's own completions, unifying external supervision and self-exploration. To stabilize training, we introduce Trust-Region SFT (TrSFT), which minimizes forward KL divergence inside a trust region but attenuates optimization outside, effectively shifting toward reverse KL and yielding stable, mode-seeking updates favorable for RL. An adaptive prefix-selection mechanism further allocates expert guidance based on measured utility. Experiments on five mathematical reasoning benchmarks show that TRAPO consistently surpasses standard SFT, RL, and SFT-then-RL pipelines, as well as recent state-of-the-art approaches, establishing a strong new paradigm for reasoning-enhanced LLMs."
draft: false
graphLabel: "TRAPO"
graphDescription: "Su et al. (2026). Interleaves supervised fine-tuning and RL within each training example: imitation on expert prefixes, RL on the model's own completions, with a trust region that softens rigid imitation. Tested on five math benchmarks."
graphEdges:
  - target: rl-for-llm
    label: instance of
  - target: trust-region
    label: uses
  - target: math-reasoning
    label: evaluated on
---
