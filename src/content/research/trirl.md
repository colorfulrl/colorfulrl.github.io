---
title: "Trust Region Inverse Reinforcement Learning: Explicit Dual Ascent using Local Policy Updates"
authors: ["Anish Abhijit Diwan", "Davide Tateo", "Christopher Mower", "Haitham Bou Ammar", "Jan Peters", "Oleg Arenz"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=XSYX75R6RC"
abstract: "Inverse reinforcement learning (IRL) is typically formulated as maximizing entropy subject to matching the distribution of expert trajectories. Classical (dual-ascent) IRL guarantees monotonic performance improvement but requires fully solving an RL problem each iteration to compute dual gradients. More recent adversarial methods avoid this cost at the expense of stability and monotonic dual improvement, by directly optimizing the primal problem and using a discriminator to provide rewards. In this work, we bridge the gap between these approaches by enabling monotonic improvement of the reward function and policy without having to fully solve an RL problem at every iteration. Our key theoretical insight is that a trust-region-optimal policy for a reward function update can be globally optimal for a smaller update in the same direction. This smaller update allows us to explicitly optimize the dual objective while only relying on a local search around the current policy. In doing so, our approach avoids the training instabilities of adversarial methods, offers monotonic performance improvement, and learns a reward function in the traditional sense of IRL—one that can be globally optimized to match expert demonstrations. Our proposed algorithm, Trust Region Inverse Reinforcement Learning (TRIRL), outperforms state-of-the-art imitation learning methods across multiple challenging tasks by a factor of 2.4x in terms of aggregate inter-quartile mean, while recovering reward functions that generalize to system dynamics shifts."
draft: false
graphLabel: "TRIRL"
graphDescription: "Diwan et al. (2026). Trust Region Inverse RL keeps the steady improvement of classical IRL without solving a full RL problem per step: a trust-region-optimal policy for one reward update is globally optimal for a smaller step in the same direction."
graphEdges:
  - target: inverse-rl
    label: instance of
  - target: trust-region
    label: uses
  - target: gail
    label: related to
  - target: airl
    label: related to
---
