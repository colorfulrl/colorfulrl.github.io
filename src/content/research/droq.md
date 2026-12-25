---
title: "Dropout Q-Functions for Doubly Efficient Reinforcement Learning"
authors: ["Takuya Hiraoka", "Takahisa Imagawa", "Taisei Hashimoto", "Takashi Onishi", "Yoshimasa Tsuruoka"]
year: 2021
venue: "ICLR 2022"
arxiv: "https://arxiv.org/abs/2110.02034"
abstract: "Randomized ensembled double Q-learning (REDQ) (Chen et al., 2021b) has recently achieved state-of-the-art sample efficiency on continuous-action reinforcement learning benchmarks. This superior sample efficiency is made possible by using a large Q-function ensemble. However, REDQ is much less computationally efficient than non-ensemble counterparts such as Soft Actor-Critic (SAC) (Haarnoja et al., 2018a). To make REDQ more computationally efficient, we propose a method of improving computational efficiency called DroQ, which is a variant of REDQ that uses a small ensemble of dropout Q-functions. Our dropout Q-functions are simple Q-functions equipped with dropout connection and layer normalization. Despite its simplicity of implementation, our experimental results indicate that DroQ is doubly (sample and computationally) efficient. It achieved comparable sample efficiency with REDQ, much better computational efficiency than REDQ, and comparable computational efficiency with that of SAC."
draft: false
graphLabel: "DroQ"
graphDescription: "Hiraoka et al. (2022). Replaces REDQ's large ensemble with a small ensemble of Q-functions using dropout and layer normalization. Keeps REDQ's sample efficiency at roughly the computational cost of SAC."
graphEdges:
  - target: redq
    label: simplifies
  - target: replay-ratio
    label: scales
  - target: sac
    label: extends
  - target: mujoco
    label: evaluated on
---
