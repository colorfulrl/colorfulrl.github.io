---
title: "RobustZero: Enhancing MuZero Reinforcement Learning Robustness to State Perturbations"
authors: ["Yushuai Li", "Hengyu Liu", "Torben Pedersen", "Yuqiang He", "Kim Larsen", "Lu Chen", "Christian Jensen", "Jiachen Xu", "Tianyi LI"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=DaOdkXgLvE"
abstract: "The MuZero reinforcement learning method has achieved superhuman performance at games, and advances that enable MuZero to contend with complex actions now enable use of MuZero-class methods in real-world decision-making applications. However, some real-world applications are susceptible to state perturbations caused by malicious attacks and noisy sensors. To enhance the robustness of MuZero-class methods to state perturbations, we propose RobustZero, the first MuZero-class method that is robust to worst-case and random-case state perturbations, with zero prior knowledge of the environment’s dynamics. We present a training framework for RobustZero that features a self-supervised representation network, targeting the generation of a consistent initial hidden state, which is key to obtain consistent policies before and after state perturbations, and it features a unique loss function that facilitates robustness. We present an adaptive adjustment mechanism to enable model update, enhancing robustness to both worst-case and random-case state perturbations. Experiments on two classical control environments, three energy system environments, three transportation environments, and four Mujoco environments demonstrate that RobustZero can outperform state-of-the-art methods at defending against state perturbations."
draft: false
graphLabel: "RobustZero"
graphDescription: "Li et al. (2025). Makes MuZero robust to worst-case and random state perturbations, by learning a consistent initial hidden state."
graphEdges:
  - target: muzero
    label: extends
  - target: robust-rl
    label: addresses
---
