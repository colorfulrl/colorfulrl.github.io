---
title: "Navigation World Models"
authors: ["Amir Bar", "Gao-Yue Zhou", "Danny Tran", "Trevor Darrell", "Yann LeCun"]
year: 2024
venue: "CVPR 2024"
arxiv: "https://arxiv.org/abs/2412.03572"
abstract: "Navigation is a fundamental skill of agents with visual-motor capabilities. We introduce a Navigation World Model (NWM), a controllable video generation model that predicts future visual observations based on past observations and navigation actions. To capture complex environment dynamics, NWM employs a Conditional Diffusion Transformer (CDiT), trained on a diverse collection of egocentric videos of both human and robotic agents, and scaled up to 1 billion parameters. In familiar environments, NWM can plan navigation trajectories by simulating them and evaluating whether they achieve the desired goal. Unlike supervised navigation policies with fixed behavior, NWM can dynamically incorporate constraints during planning. Experiments demonstrate its effectiveness in planning trajectories from scratch or by ranking trajectories sampled from an external policy. Furthermore, NWM leverages its learned visual priors to imagine trajectories in unfamiliar environments from a single input image, making it a flexible and powerful tool for next-generation navigation systems1."
graphLabel: "Navigation World Model"
graphDescription: "Bar et al. (2024). World model sinh video theo hành động điều hướng, dùng để lập kế hoạch đường đi."
draft: false
---
