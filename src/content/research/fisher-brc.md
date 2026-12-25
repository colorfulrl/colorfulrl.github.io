---
title: "Offline Reinforcement Learning with Fisher Divergence Critic Regularization"
authors: ["Ilya Kostrikov", "Jonathan Tompson", "Rob Fergus", "Ofir Nachum"]
year: 2021
venue: "ICML 2021"
arxiv: "https://arxiv.org/abs/2103.08050"
abstract: "Many modern approaches to offline Reinforcement Learning (RL) utilize behavior regularization, typically augmenting a model-free actor critic algorithm with a penalty measuring divergence of the policy from the offline data. In this work, we propose an alternative approach to encouraging the learned policy to stay close to the data, namely parameterizing the critic as the log-behavior-policy, which generated the offline data, plus a state-action value offset term, which can be learned using a neural network. Behavior regularization then corresponds to an appropriate regularizer on the offset term. We propose using a gradient penalty regularizer for the offset term and demonstrate its equivalence to Fisher divergence regularization, suggesting connections to the score matching and generative energy-based model literature. We thus term our resulting algorithm Fisher-BRC (Behavior Regularized Critic). On standard offline RL benchmarks, Fisher-BRC achieves both improved performance and faster convergence over existing state-of-the-art methods."
draft: false
graphLabel: "Fisher-BRC"
graphDescription: "Kostrikov et al. (2021). Parameterizes the critic as the log behaviour policy plus an offset, whose gradient penalty equals Fisher divergence regularization. Faster convergence than earlier offline methods."
graphEdges:
  - target: brac
    label: improves
  - target: offline-rl
    label: based on
  - target: d4rl
    label: evaluated on
---
