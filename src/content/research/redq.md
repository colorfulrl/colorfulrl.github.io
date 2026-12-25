---
title: "Randomized Ensembled Double Q-Learning: Learning Fast Without a Model"
authors: ["Xinyue Chen", "Che Wang", "Zijian Zhou", "Keith Ross"]
year: 2021
venue: "ICLR 2021"
arxiv: "https://arxiv.org/abs/2101.05982"
abstract: "Using a high Update-To-Data (UTD) ratio, model-based methods have recently achieved much higher sample efficiency than previous model-free methods for continuous-action DRL benchmarks. In this paper, we introduce a simple model-free algorithm, Randomized Ensembled Double Q-Learning (REDQ), and show that its performance is just as good as, if not better than, a state-of-the-art model-based algorithm for the MuJoCo benchmark. Moreover, REDQ can achieve this performance using fewer parameters than the model-based method, and with less wall-clock run time. REDQ has three carefully integrated ingredients which allow it to achieve its high performance: (i) a UTD ratio >> 1; (ii) an ensemble of Q functions; (iii) in-target minimization across a random subset of Q functions from the ensemble. Through carefully designed experiments, we provide a detailed analysis of REDQ and related model-free algorithms. To our knowledge, REDQ is the first successful model-free DRL algorithm for continuous-action spaces using a UTD ratio >> 1."
draft: false
graphLabel: "REDQ"
graphDescription: "Chen et al. (2021). Randomized Ensembled Double Q-learning: an update-to-data ratio far above 1, a Q-ensemble, and in-target minimization over a random subset. Model-free, yet matches model-based sample efficiency on MuJoCo."
graphEdges:
  - target: replay-ratio
    label: scales
  - target: sac
    label: extends
  - target: model-free-rl
    label: based on
  - target: mbpo
    label: contrasts with
  - target: mujoco
    label: evaluated on
---
