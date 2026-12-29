---
title: "Dyna-Style Safety Augmented Reinforcement Learning: Staying Safe in the Face of Uncertainty"
authors: ["Artur Eisele", "Bernd Frauenknecht", "Friedrich Solowjow", "Sebastian Trimpe"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2604.25508"
abstract: "Safety is a key problem in reinforcement learning, especially during exploration. While safety filters are promising to address this issue, they are ill-suited for high- dimensional systems with unknown dynamics. We propose Dyna-style Safety Augmented Reinforcement Learning (Dyna-SAuR), a novel algorithm that learns a control policy as well as a safety filter requiring minimal domain knowledge by leveraging a learned uncertainty-aware dynamics model. A novel filter learning formulation requires the filter to avoid failures and areas of high model uncertainty. As joint deployment of the control policy and filter allows to safely collect data and improve the dynamics model, certain areas grow and filter conservatism decreases over time. Dyna-SAuR reduces failures compared to established safe RL baselines by two orders of magnitude on goal-reaching CartPole and MuJoCo Walker."
draft: false
graphLabel: "Dyna-SAuR"
graphDescription: "Eisele et al. (2026). Learns a control policy together with a safety filter from an uncertainty-aware dynamics model: the filter avoids both failures and uncertain regions, and loosens as the model improves. Cuts failures by two orders of magnitude against safe-RL baselines on CartPole and MuJoCo Walker."
graphEdges:
  - target: safe-rl
    label: instance of
  - target: dyna
    label: based on
  - target: epistemic-uncertainty
    label: uses
---
