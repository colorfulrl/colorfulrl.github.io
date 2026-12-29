---
title: "Self-Supervised On-Policy Reinforcement Learning via Contrastive Proximal Policy Optimisation"
authors: ["Asim Osman", "Sasha Abramowitz", "Mark Bergh", "Ulrich Armel Mbou Sob", "Ruan John de Kock", "Omayma Mahjoub", "Oussama Hidaoui", "Noah De Nicola", "Arnol M Fokam", "Felix Chalumeau", "Daniel Rajaonarivonivelomanantsoa", "Siddarth Singh", "Refiloe Shabe", "Juan Formanek", "Simon Du Toit", "Arnu Pretorius"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2605.13554"
abstract: "Contrastive reinforcement learning (CRL) learns goal-conditioned Q-values through a contrastive objective over state-action and goal representations, removing the need for hand-crafted reward functions. Despite impressive success in achieving viable self-supervised learning in RL, all existing CRL algorithms rely on off-policy optimisation and are mostly constrained to continuous action spaces, with little research invested in discrete environments. This leaves CRL disconnected from widely used and effective, modern on-policy training pipelines adopted across both single-agent and multi-agent RL in continuous and discrete environments. To establish a first connection, we introduce Contrastive Proximal Policy Optimisation (CPPO). CPPO is an on-policy contrastive RL algorithm that derives policy advantages directly from contrastive Q-values and optimises them via the standard PPO objective, without requiring a reward function or a replay buffer. We evaluate CPPO across continuous and discrete, single-agent and cooperative multi-agent tasks. Whilst the existence of an on-policy approach is inherently useful, we observe that CPPO not only significantly outperforms the previous CRL baselines in 14 out of 18 tasks, but also matches or exceeds PPO’s performance, which uses hand-crafted dense rewards, in 12 out of the 18 tasks tested."
draft: false
graphLabel: "CPPO"
graphDescription: "Osman et al. (2026). The first on-policy contrastive RL algorithm: advantages come directly from contrastive Q-values and are optimized with the standard PPO objective, with no reward function and no replay buffer. Works in continuous, discrete and cooperative multi-agent tasks."
graphEdges:
  - target: ppo
    label: extends
  - target: contrastive-gcrl
    label: extends
  - target: contrastive-rl
    label: instance of
---
