---
title: "Improving Video Generation with Human Feedback"
authors: ["Jie Liu", "Gongye Liu", "Jiajun Liang", "Ziyang Yuan", "Xiaokun Liu", "Mingwu Zheng", "Xiele Wu", "Qiulin Wang", "Menghan Xia", "Xintao Wang", "Xiaohong Liu", "Fei Yang", "Pengfei Wan", "Di Zhang", "Kun Gai", "Yujiu Yang", "Wanli Ouyang"]
year: 2025
venue: "NeurIPS 2025"
arxiv: "https://arxiv.org/abs/2501.13918"
abstract: "Video generation has achieved significant advances through rectified flow techniques, but issues like unsmooth motion and misalignment between videos and prompts persist. In this work, we develop a systematic pipeline that harnesses human feedback to mitigate these problems and refine the video generation model. Specifically, we begin by constructing a large-scale human preference dataset focused on modern video generation models, incorporating pairwise annotations across multi-dimensions. We then introduce VideoReward, a multi-dimensional video reward model, and examine how annotations and various design choices impact its rewarding efficacy. From a unified reinforcement learning perspective aimed at maximizing reward with KL regularization, we introduce three alignment algorithms for flow-based models. These include two training-time strategies: direct preference optimization for flow (Flow-DPO) and reward weighted regression for flow (Flow-RWR), and an inference-time technique, Flow-NRG, which applies reward guidance directly to noisy videos. Experimental results indicate that VideoReward significantly outperforms existing reward models, and Flow-DPO demonstrates superior performance compared to both Flow-RWR and supervised fine-tuning methods. Additionally, Flow-NRG lets users assign custom weights to multiple objectives during inference, meeting personalized video quality needs."
graphLabel: "VideoAlign"
graphDescription: "Liu et al. (2025). A video preference dataset, a multi-dimensional reward model and alignment methods for flow-based models."
draft: false
---
