---
title: "Target-driven visual navigation in indoor scenes using deep reinforcement learning"
authors: ["Yuke Zhu", "Roozbeh Mottaghi", "Eric Kolve", "Joseph J. Lim", "A. Gupta", "Li Fei-Fei", "Ali Farhadi"]
year: 2016
venue: "ICRA 2016"
arxiv: "https://arxiv.org/abs/1609.05143"
abstract: "Two less addressed issues of deep reinforcement learning are (1) lack of generalization capability to new goals, and (2) data inefficiency, i.e., the model requires several (and often costly) episodes of trial and error to converge, which makes it impractical to be applied to real-world scenarios. In this paper, we address these two issues and apply our model to target-driven visual navigation. To address the first issue, we propose an actor-critic model whose policy is a function of the goal as well as the current state, which allows better generalization. To address the second issue, we propose the AI2-THOR framework, which provides an environment with high-quality 3D scenes and a physics engine. Our framework enables agents to take actions and interact with objects. Hence, we can collect a huge number of training samples efficiently. We show that our proposed method (1) converges faster than the state-of-the-art deep reinforcement learning methods, (2) generalizes across targets and scenes, (3) generalizes to a real robot scenario with a small amount of fine-tuning (although the model is trained in simulation), (4) is end-to-end trainable and does not need feature engineering, feature matching between frames or 3D reconstruction of the environment."
graphLabel: "Target-driven Navigation"
graphDescription: "Zhu et al. (2016). Policy điều hướng nhận cả ảnh đích làm đầu vào để tổng quát sang mục tiêu mới."
draft: false
---
