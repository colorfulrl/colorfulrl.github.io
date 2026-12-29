---
title: "Action Chunking Proximal Policy Optimization with Feedback Correction"
authors: ["Sanghyun Hahn", "Jonghyun Choi"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=CBSS9HNaVp"
abstract: "Action chunking provides temporal abstraction in reinforcement learning by selecting short action sequences instead of individual actions, but many existing approaches face two limitations in high-dimensional robotic control. First, many rely on value functions over action chunks, which can be difficult to learn as action dimensionality and chunk length grow. Second, executing chunks open-loop removes within-chunk feedback, limiting reactivity in contact-rich tasks. We present Action Chunking PPO (ACPPO), a PPO extension that uses a chunked actor while retaining a standard state-value critic, thereby avoiding chunked Q-functions. We further propose ACPPO-Corr, which augments the chunk planner with a stepwise feedback corrector that adjusts planned actions online within each chunk. Across 25 simulated robotics tasks from IsaacGym and Bi-DexHands, spanning locomotion, arm manipulation, and dexterous hand-object interaction, ACPPO-Corr achieves the strongest aggregate performance among evaluated methods and performs best on both decision-frequency-sensitive and decision-frequency-neutral task subsets. Ablations show that moderate chunk lengths work best and that corrector regularization is important for balancing chunk-level planning with local feedback. These results suggest that action chunking can be effective in online PPO when chunk-level planning is paired with closed-loop correction. The code is available at: https://github.com/hshhahn/ACPPO.git"
draft: false
graphLabel: "ACPPO"
graphDescription: "Hahn & Choi (2026). Extends PPO with an actor that outputs action chunks while keeping an ordinary state-value critic. The ACPPO-Corr variant adds a step-by-step corrector so the agent still reacts inside a chunk. Best aggregate result over 25 simulated robot tasks."
graphEdges:
  - target: ppo
    label: extends
  - target: temporal-abstraction
    label: uses
  - target: q-chunking
    label: related to
---
