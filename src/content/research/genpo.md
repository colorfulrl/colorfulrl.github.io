---
title: "GenPO: Generative Diffusion Models Meet On-Policy Reinforcement Learning"
authors: ["Shutong Ding", "Ke Hu", "Shan Zhong", "Haoyang Luo", "Weinan Zhang", "Jingya Wang", "Jun Wang", "Ye Shi"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://openreview.net/forum?id=BmRNz1TpCc"
abstract: "Recent advances in reinforcement learning (RL) have demonstrated the powerful exploration capabilities and multimodality of generative diffusion-based policies. While substantial progress has been made in offline RL and off-policy RL settings, integrating diffusion policies into on-policy frameworks like PPO remains underexplored. This gap is particularly significant given the widespread use of large-scale parallel GPU-accelerated simulators, such as IsaacLab, which are optimized for on-policy RL algorithms and enable rapid training of complex robotic tasks. A key challenge lies in computing state-action log-likelihoods under diffusion policies, which is straightforward for Gaussian policies but intractable for flow-based models due to irreversible forward-reverse processes and discretization errors (e.g., Euler-Maruyama approximations). To bridge this gap, we propose GenPO, a generative policy optimization framework that leverages exact diffusion inversion to construct invertible action mappings. GenPO introduces a novel doubled dummy action mechanism that enables invertibility via alternating updates, resolving log-likelihood computation barriers. Furthermore, we also use the action log-likelihood for unbiased entropy and KL divergence estimation, enabling KL-adaptive learning rates and entropy regularization in on-policy updates. Extensive experiments on eight IsaacLab benchmarks, including legged locomotion (Ant, Humanoid, Anymal-D, Unitree H1, Go2), dexterous manipulation (Shadow Hand), aerial control (Quadcopter), and robotic arm tasks (Franka), demonstrate GenPO’s superiority over existing RL baselines. Notably, GenPO is the first method to successfully integrate diffusion policies into on-policy RL, unlocking their potential for large-scale parallelized training and real-world robotic deployment."
draft: false
graphLabel: "GenPO"
graphDescription: "Ding et al. (2025). Makes diffusion policies work with on-policy RL by using exact diffusion inversion to obtain tractable action likelihoods."
graphEdges:
  - target: diffusion-model
    label: uses
  - target: ppo
    label: extends
  - target: generative-policy
    label: instance of
---
