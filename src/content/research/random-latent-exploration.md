---
title: "Random Latent Exploration for Deep Reinforcement Learning"
authors: ["Srinath Mahankali", "Zhang-Wei Hong", "Ayush Sekhari", "Alexander Rakhlin", "Pulkit Agrawal"]
year: 2024
venue: "ICML 2024"
arxiv: "https://arxiv.org/abs/2407.13755"
abstract: "We introduce Random Latent Exploration (RLE), a simple yet effective exploration strategy in reinforcement learning (RL). On average, RLE outperforms noise-based methods, which perturb the agent's actions, and bonus-based exploration, which rewards the agent for attempting novel behaviors. The core idea of RLE is to encourage the agent to explore different parts of the environment by pursuing randomly sampled goals in a latent space. RLE is as simple as noise-based methods, as it avoids complex bonus calculations but retains the deep exploration benefits of bonus-based methods. Our experiments show that RLE improves performance on average in both discrete (e.g., Atari) and continuous control tasks (e.g., Isaac Gym), enhancing exploration while remaining a simple and general plug-in for existing RL algorithms. Project website and code: https://srinathm1359.github.io/random-latent-exploration"
draft: false
graphLabel: "RLE"
graphDescription: "Mahankali et al. (2024). Random Latent Exploration conditions the policy on random latent vectors that define random rewards. Combines the simplicity of noise with the deep exploration of bonuses."
graphEdges:
  - target: exploration
    label: based on
  - target: atari
    label: evaluated on
  - target: rnd
    label: compares
---
