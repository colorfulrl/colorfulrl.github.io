---
title: "Where Does Forgetting Live in Actor-Critic? Component-Wise Diagnosis and Targeted Protection in Continual Reinforcement Learning"
authors: ["Kisung Shin", "Chang-Hoon Jeong", "Hanwool Sul", "Byoung-Tak Zhang"]
year: 2026
venue: "arXiv 2026"
arxiv: "https://arxiv.org/abs/2612.22921"
abstract: "Reinforcement learning agents that learn tasks in sequence tend to overwrite what they learned before. Most existing methods prevent this by deciding in advance what to protect, such as every weight equally or only the actor. However, whether such a fixed choice matches how the agent is actually forgetting has rarely been examined. To examine this, we probe the actor, the critic, and the shared encoder of actor-critic agents throughout continual training. We find that forgetting is far from uniform. The critic's value error rises first, the policy's divergence follows, and the shared representation still encodes past-task information after task performance has collapsed. Yet when the same protection budget is placed on one component at a time, protecting the actor preserves past-task performance and protecting the critic preserves the least. Guided by these findings, we introduce COMPASS (Component-wise Protection Assignment). During training, COMPASS measures how far each component has moved from what it learned on past tasks and spends a single function-space protection budget accordingly. Across task sequences with reward, dynamics, and observation shifts, COMPASS preserves past-task performance as well as the best hand-picked protection while learning new tasks about as quickly as an unprotected agent. Moreover, COMPASS outperforms methods that protect only the actor when training steps per task are limited and the next goal conflicts with the protected goals."
graphLabel: "COMPASS"
graphDescription: "Shin et al. (2026). Finds that protecting the actor preserves past tasks while protecting the critic helps least, then allocates the protection budget by component."
draft: false
---
