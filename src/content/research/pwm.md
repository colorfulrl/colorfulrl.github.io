---
title: "PWM: Policy Learning with Multi-Task World Models"
authors: ["Ignat Georgiev", "Varun Giridhar", "Nicklas Hansen", "Animesh Garg"]
year: 2025
venue: "ICLR 2025"
arxiv: "https://arxiv.org/abs/2407.02466"
abstract: "Reinforcement Learning (RL) has made significant strides in complex tasks but struggles in multi-task settings with different embodiments. World model methods offer scalability by learning a simulation of the environment but often rely on inefficient gradient-free optimization methods for policy extraction. In contrast, gradient-based methods exhibit lower variance but fail to handle discontinuities. Our work reveals that well-regularized world models can generate smoother optimization landscapes than the actual dynamics, facilitating more effective first-order optimization. We introduce Policy learning with multi-task World Models (PWM), a novel model-based RL algorithm for continuous control. Initially, the world model is pre-trained on offline data, and then policies are extracted from it using first-order optimization in less than 10 minutes per task. PWM effectively solves tasks with up to 152 action dimensions and outperforms methods that use ground-truth dynamics. Additionally, PWM scales to an 80-task setting, achieving up to 27% higher rewards than existing baselines without relying on costly online planning. Visualizations and code are available at https://www.imgeorgiev.com/pwm/."
draft: false
graphLabel: "PWM"
graphDescription: "Georgiev et al. (2025). Pretrains large multi-task world models on offline data and extracts policies with first-order gradients in under ten minutes per task. No online planning is needed."
graphEdges:
  - target: tdmpc2
    label: builds on
  - target: model-based-rl
    label: based on
  - target: policy-gradient
    label: uses
---
