---
title: "Penalizing Infeasible Actions and Reward Scaling in Reinforcement Learning with Offline Data"
authors: ["Jeonghye Kim", "Yongjae Shin", "Whiyoung Jung", "Sunghoon Hong", "Deunsol Yoon", "Youngchul Sung", "Kanghoon Lee", "Woohyung Lim"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=FSVdEzR4To"
abstract: "Reinforcement learning with offline data suffers from Q-value extrapolation errors. To address this issue, we first demonstrate that linear extrapolation of the Q-function beyond the data range is particularly problematic. To mitigate this, we propose guiding the gradual decrease of Q-values outside the data range, which is achieved through reward scaling with layer normalization (RS-LN) and a penalization mechanism for infeasible actions (PA). By combining RS-LN and PA, we develop a new algorithm called PARS. We evaluate PARS across a range of tasks, demonstrating superior performance compared to state-of-the-art algorithms in both offline training and online fine-tuning on the D4RL benchmark, with notable success in the challenging AntMaze Ultra task."
draft: false
graphLabel: "PARS"
graphDescription: "Kim et al. (2025). Prevents Q-values from extrapolating upward outside the data, using reward scaling with layer norm and a penalty on infeasible actions."
graphEdges:
  - target: offline-rl
    label: addresses
  - target: offline-to-online
    label: addresses
  - target: q-value-divergence
    label: addresses
  - target: d4rl
    label: evaluated on
---
