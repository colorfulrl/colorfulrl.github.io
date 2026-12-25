---
title: "Recovery RL: Safe Reinforcement Learning with Learned Recovery Zones"
authors: ["Brijen Thananjeyan", "Ashwin Balakrishna", "Suraj Nair", "Michael Luo", "Krishnan Srinivasan", "Minho Hwang", "Joseph E. Gonzalez", "Julian Ibarz", "Chelsea Finn", "Ken Goldberg"]
year: 2021
venue: "RA-L 2021"
arxiv: "https://arxiv.org/abs/2010.15920"
abstract: "Safety remains a central obstacle preventing widespread use of RL in the real world: learning new tasks in uncertain environments requires extensive exploration, but safety requires limiting exploration. We propose Recovery RL, an algorithm which navigates this tradeoff by (1) leveraging offline data to learn about constraint violating zones before policy learning and (2) separating the goals of improving task performance and constraint satisfaction across two policies: a task policy that only optimizes the task reward and a recovery policy that guides the agent to safety when constraint violation is likely. We evaluate Recovery RL on 6 simulation domains, including two contact-rich manipulation tasks and an image-based navigation task, and an image-based obstacle avoidance task on a physical robot. We compare Recovery RL to 5 prior safe RL methods which jointly optimize for task performance and safety via constrained optimization or reward shaping and find that Recovery RL outperforms the next best prior method across all domains. Results suggest that Recovery RL trades off constraint violations and task successes 2 - 20 times more efficiently in simulation domains and 3 times more efficiently in physical experiments. See https://tinyurl.com/rl-recovery for videos and supplementary material."
draft: false
graphLabel: "Recovery RL"
graphDescription: "Thananjeyan et al. (2021). Learns from offline data where violations are likely, then switches to a separate recovery policy in those zones. Decouples task learning from safety, in simulation and on a real robot."
graphEdges:
  - target: safe-rl
    label: based on
  - target: constrained-mdp
    label: addresses
---
