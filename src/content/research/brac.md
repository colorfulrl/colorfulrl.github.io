---
title: "Behavior Regularized Offline Reinforcement Learning"
authors: ["Yifan Wu", "George Tucker", "Ofir Nachum"]
year: 2019
venue: "arXiv 2019"
arxiv: "https://arxiv.org/abs/1911.11361"
abstract: "In reinforcement learning (RL) research, it is common to assume access to direct online interactions with the environment. However in many real-world applications, access to the environment is limited to a fixed offline dataset of logged experience. In such settings, standard RL algorithms have been shown to diverge or otherwise yield poor performance. Accordingly, recent work has suggested a number of remedies to these issues. In this work, we introduce a general framework, behavior regularized actor critic (BRAC), to empirically evaluate recently proposed methods as well as a number of simple baselines across a variety of offline continuous control tasks. Surprisingly, we find that many of the technical complexities introduced in recent methods are unnecessary to achieve strong performance. Additional ablations provide insights into which design choices matter most in the offline RL setting."
draft: false
graphLabel: "BRAC"
graphDescription: "Wu et al. (2019). A general behavior-regularized actor-critic framework for comparing offline RL methods fairly. Finds that many recent technical complexities are unnecessary, a conclusion TD3+BC later took to the extreme."
graphEdges:
  - target: offline-rl
    label: based on
  - target: actor-critic
    label: uses
  - target: bear
    label: generalizes
  - target: bcq
    label: generalizes
  - target: mujoco
    label: evaluated on
  - target: td3bc
    label: precursor to
---
