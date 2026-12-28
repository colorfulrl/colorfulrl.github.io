---
title: "Scaling Reinforcement Learning in World Models for Generalist Embodied Agents"
authors: ["Zhilong Zhang", "Yihao Sun", "Longfei Li", "Hao Luo", "Da Peng", "Yucheng Wang", "Guanghao Li", "Juncheng Mu", "Heyuan Yao", "Yang Yu", "Ceyuan Yang", "Qian Wang"]
year: 2026
venue: "arXiv 2026"
arxiv: "https://arxiv.org/abs/2612.35592"
abstract: "We investigate whether scaling reinforcement learning (RL) in a world model improves robot policy generalization to unseen real-world tasks. We begin by fine-tuning Omni, a pretrained unified multimodal model, on egocentric human video, UMI recordings, and real-robot trajectories to predict multi-view observations from visual histories and robot actions for closed-loop rollouts on novel tasks. To supply diverse training tasks at scale, we build an agent-driven task construction pipeline that grounds manipulation tasks in recorded robot videos, expands initial-scene diversity through image editing, and validates candidates via world-model rollouts. Across this task pool, our model-based RL system collects parallel rollouts in the world model and optimizes a vision-language-action (VLA) policy with PPO using feedback from a VLM reward model. Scaling from 16 to 64, 256, and 1,024 tasks with 16,384 initial scenes yields consistent gains on 228 unseen real-robot tasks, raising success from 41.58% before RL to 70.70%. Beyond higher success rates, RL improves instruction following and accelerates execution, making the VLA a more reliable low-level controller for long-horizon embodied agents."
graphLabel: "Scaling RL in WMs"
graphDescription: "Zhang et al. (2026). Optimises a vision-language-action policy with PPO inside a world model; more training tasks give consistent gains on unseen real-robot tasks."
draft: false
---
