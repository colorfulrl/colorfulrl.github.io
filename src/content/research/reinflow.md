---
title: "ReinFlow: Fine-tuning Flow Matching Policy with Online Reinforcement Learning"
authors: ["Tonghe Zhang", "Chao Yu", "Sichang Su", "Yu Wang"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://arxiv.org/abs/2505.22094"
abstract: "We propose ReinFlow, a simple yet effective online reinforcement learning (RL) framework that fine-tunes a family of flow matching policies for continuous robotic control. Derived from rigorous RL theory, ReinFlow injects learnable noise into a flow policy's deterministic path, converting the flow into a discrete-time Markov Process for exact and straightforward likelihood computation. This conversion facilitates exploration and ensures training stability, enabling ReinFlow to fine-tune diverse flow model variants, including Rectified Flow [35] and Shortcut Models [19], particularly at very few or even one denoising step. We benchmark ReinFlow in representative locomotion and manipulation tasks, including long-horizon planning with visual input and sparse reward. The episode reward of Rectified Flow policies obtained an average net growth of 135.36% after fine-tuning in challenging legged locomotion tasks while saving denoising steps and 82.63% of wall time compared to state-of-the-art diffusion RL fine-tuning method DPPO [43]. The success rate of the Shortcut Model policies in state and visual manipulation tasks achieved an average net increase of 40.34% after fine-tuning with ReinFlow at four or even one denoising step, whose performance is comparable to fine-tuned DDIM policies while saving computation time for an average of 23.20%. Project webpage: https://reinflow.github.io/"
draft: false
graphLabel: "ReinFlow"
graphDescription: "Zhang et al. (2025). Fine-tunes flow matching robot policies online by injecting learnable noise, which makes the path a tractable Markov process. Works with as few as one denoising step."
graphEdges:
  - target: generative-policy
    label: based on
  - target: flow-matching
    label: uses
  - target: dppo
    label: improves
  - target: offline-to-online
    label: related to
---
