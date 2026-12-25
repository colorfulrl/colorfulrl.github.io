---
title: "Hierarchical Multi-agent Reinforcement Learning for Cyber Network Defense"
authors: ["Aditya Vikram Singh", "Ethan Rathbun", "Emma Graham", "Lisa Oakley", "Simona Boboila", "Alina Oprea", "Peter Chin"]
year: 2025
venue: "RLC 2025"
arxiv: "https://arxiv.org/abs/2410.17351"
abstract: "Recent advances in multi-agent reinforcement learning (MARL) have created opportunities to solve complex real-world tasks. Cybersecurity is a notable application area, where defending networks against sophisticated adversaries remains a challenging task typically performed by teams of security operators. In this work, we explore novel MARL strategies for building autonomous cyber network defenses that address challenges such as large policy spaces, partial observability, and stealthy, deceptive adversarial strategies. To facilitate efficient and generalized learning, we propose a hierarchical Proximal Policy Optimization (PPO) architecture that decomposes the cyber defense task into specific sub-tasks like network investigation and host recovery. Our approach involves training sub-policies for each sub-task using PPO enhanced with cybersecurity domain expertise. These sub-policies are then leveraged by a master defense policy that coordinates their selection to solve complex network defense tasks. Furthermore, the sub-policies can be fine-tuned and transferred with minimal cost to defend against shifts in adversarial behavior or changes in network settings. We conduct extensive experiments using CybORG Cage 4, the state-of-the-art MARL environment for cyber defense. Comparisons with multiple baselines across different adversaries show that our hierarchical learning approach achieves top performance in terms of convergence speed, episodic return, and several interpretable metrics relevant to cybersecurity, including the fraction of clean machines on the network, precision, and false positives."
graphLabel: "H-MARL Defense"
graphDescription: "Singh et al. (2024). Chia phòng thủ mạng thành các tác vụ con, một policy cấp cao điều phối các policy con trên CybORG CAGE 4. Policy con có thể fine-tune rẻ khi đối thủ hoặc cấu hình mạng thay đổi."
draft: false
---
