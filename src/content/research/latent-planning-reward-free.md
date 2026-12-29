---
title: "Learning from Reward-Free Offline Data: A Case for Planning with Latent Dynamics Models"
authors: ["Uladzislau Sobal", "Wancong Zhang", "Kyunghyun Cho", "Randall Balestriero", "Tim G. J. Rudner", "Yann LeCun"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=hTZ0SJCGQX"
abstract: "A long-standing goal in AI is to develop agents capable of solving diverse tasks across a range of environments, including those never seen during training. Two dominant paradigms address this challenge: (i) reinforcement learning (RL), which learns policies via trial and error, and (ii) optimal control, which plans actions using a known or learned dynamics model. However, their comparative strengths in the offline setting—where agents must learn from reward-free trajectories—remain underexplored. In this work, we systematically evaluate RL and control-based methods on a suite of navigation tasks, using offline datasets of varying quality. On the RL side, we consider goal-conditioned and zero-shot methods. On the control side, we train a latent dynamics model using the Joint Embedding Predictive Architecture (JEPA) and employ it for planning. We investigate how factors such as data diversity, trajectory quality, and environment variability influence the performance of these approaches. Our results show that model-free RL benefits most from large amounts of high-quality data, whereas model-based planning generalizes better to unseen layouts and is more data-efficient, while achieving trajectory stitching performance comparable to leading model-free methods. Notably, planning with a latent dynamics model proves to be a strong approach for handling suboptimal offline data and adapting to diverse environments."
draft: false
graphLabel: "Reward-Free Planning"
graphDescription: "Sobal et al. (2025). Compares RL with planning in a JEPA latent model on reward-free offline data, and finds that planning generalizes better to new layouts."
graphEdges:
  - target: offline-rl
    label: analyzes
  - target: latent-dynamics
    label: uses
  - target: dino-wm
    label: related to
  - target: zero-shot-rl
    label: related to
---
