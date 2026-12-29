---
title: "Learning from Suboptimal Data in Continuous Control via Auto-Regressive Soft Q-Network"
authors: ["Jijia Liu", "Feng Gao", "Qingmin Liao", "Chao Yu", "Yu Wang"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=9LSx4IS9Mx"
abstract: "Reinforcement learning (RL) for continuous control often requires large amounts of online interaction data. Value-based RL methods can mitigate this burden by offering relatively high sample efficiency. Some studies further enhance sample efficiency by incorporating offline demonstration data to “kick-start” training, achieving promising results in continuous control. However, they typically compute the Q-function independently for each action dimension, neglecting interdependencies and making it harder to identify optimal actions when learning from suboptimal data, such as non-expert demonstration and online-collected data during the training process.To address these issues, we propose Auto-Regressive Soft Q-learning (ARSQ), a value-based RL algorithm that models Q-values in a coarse-to-fine, auto-regressive manner.First, ARSQ decomposes the continuous action space into discrete spaces in a coarse-to-fine hierarchy, enhancing sample efficiency for fine-grained continuous control tasks. Next, it auto-regressively predicts dimensional action advantages within each decision step, enabling more effective decision-making in continuous control tasks. We evaluate ARSQ on two continuous control benchmarks, RLBench and D4RL, integrating demonstration data into online training. On D4RL, which includes non-expert demonstrations, ARSQ achieves an average 1.62× performance improvement over SOTA value-based baseline. On RLBench, which incorporates expert demonstrations, ARSQ surpasses various baselines, demonstrating its effectiveness in learning from suboptimal online-collected data."
draft: false
graphLabel: "ARSQ"
graphDescription: "Liu et al. (2025). Predicts Q-values coarse-to-fine and one action dimension after another, which helps when learning from suboptimal data."
graphEdges:
  - target: value-based
    label: extends
  - target: cqn-as
    label: related to
  - target: maximum-entropy-rl
    label: related to
---
