---
title: "Conservative Safety Critics for Exploration"
authors: ["Homanga Bharadhwaj", "Aviral Kumar", "Nicholas Rhinehart", "Sergey Levine", "Florian Shkurti", "Animesh Garg"]
year: 2020
venue: "ICLR 2020"
arxiv: "https://arxiv.org/abs/2010.14497"
abstract: "Safe exploration presents a major challenge in reinforcement learning (RL): when active data collection requires deploying partially trained policies, we must ensure that these policies avoid catastrophically unsafe regions, while still enabling trial and error learning. In this paper, we target the problem of safe exploration in RL by learning a conservative safety estimate of environment states through a critic, and provably upper bound the likelihood of catastrophic failures at every training iteration. We theoretically characterize the tradeoff between safety and policy improvement, show that the safety constraints are likely to be satisfied with high probability during training, derive provable convergence guarantees for our approach, which is no worse asymptotically than standard RL, and demonstrate the efficacy of the proposed approach on a suite of challenging navigation, manipulation, and locomotion tasks. Empirically, we show that the proposed approach can achieve competitive task performance while incurring significantly lower catastrophic failure rates during training than prior methods. Videos are at this url https://sites.google.com/view/conservative-safety-critics/home"
graphLabel: "CSC"
graphDescription: "Bharadhwaj et al. (2020). Conservative Safety Critics: overestimate the probability of failure to bound it during exploration."
draft: false
---
