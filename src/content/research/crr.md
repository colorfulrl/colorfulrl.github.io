---
title: "Critic Regularized Regression"
authors: ["Ziyu Wang", "Alexander Novikov", "Konrad Zolna", "Jost Tobias Springenberg", "Scott Reed", "Bobak Shahriari", "Noah Siegel", "Josh Merel", "Caglar Gulcehre", "Nicolas Heess", "Nando de Freitas"]
year: 2020
venue: "NeurIPS 2020"
arxiv: "https://arxiv.org/abs/2006.15134"
abstract: "Offline reinforcement learning (RL), also known as batch RL, offers the prospect of policy optimization from large pre-recorded datasets without online environment interaction. It addresses challenges with regard to the cost of data collection and safety, both of which are particularly pertinent to real-world applications of RL. Unfortunately, most off-policy algorithms perform poorly when learning from a fixed dataset. In this paper, we propose a novel offline RL algorithm to learn policies from data using a form of critic-regularized regression (CRR). We find that CRR performs surprisingly well and scales to tasks with high-dimensional state and action spaces -- outperforming several state-of-the-art offline RL algorithms by a significant margin on a wide range of benchmark tasks."
draft: false
graphLabel: "CRR"
graphDescription: "Wang et al. (2020). Critic Regularized Regression learns a policy by behavioural cloning filtered or weighted by the critic's advantage. Scales to high-dimensional state and action spaces."
graphEdges:
  - target: offline-rl
    label: based on
  - target: behavior-cloning
    label: extends
  - target: awac
    label: related to
  - target: dm-control
    label: evaluated on
---
