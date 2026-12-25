---
title: "Video PreTraining (VPT): Learning to Act by Watching Unlabeled Online Videos"
authors: ["Bowen Baker", "Ilge Akkaya", "Peter Zhokhov", "Joost Huizinga", "Jie Tang", "Adrien Ecoffet", "Brandon Houghton", "Raul Sampedro", "Jeff Clune"]
year: 2022
venue: "NeurIPS 2022"
arxiv: "https://arxiv.org/abs/2206.11795"
abstract: "Pretraining on noisy, internet-scale datasets has been heavily studied as a technique for training models with broad, general capabilities for text, images, and other modalities. However, for many sequential decision domains such as robotics, video games, and computer use, publicly available data does not contain the labels required to train behavioral priors in the same way. We extend the internet-scale pretraining paradigm to sequential decision domains through semi-supervised imitation learning wherein agents learn to act by watching online unlabeled videos. Specifically, we show that with a small amount of labeled data we can train an inverse dynamics model accurate enough to label a huge unlabeled source of online data -- here, online videos of people playing Minecraft -- from which we can then train a general behavioral prior. Despite using the native human interface (mouse and keyboard at 20Hz), we show that this behavioral prior has nontrivial zero-shot capabilities and that it can be fine-tuned, with both imitation learning and reinforcement learning, to hard-exploration tasks that are impossible to learn from scratch via reinforcement learning. For many tasks our models exhibit human-level performance, and we are the first to report computer agents that can craft diamond tools, which can take proficient humans upwards of 20 minutes (24,000 environment actions) of gameplay to accomplish."
draft: false
graphLabel: "VPT"
graphDescription: "Baker et al. (2022). Labels a huge set of Minecraft videos with an inverse dynamics model trained on little labelled data, then behavior-clones a general prior. Fine-tuned with RL, it is the first reported agent to craft diamond tools."
graphEdges:
  - target: imitation-learning
    label: based on
  - target: behavior-cloning
    label: uses
  - target: minecraft
    label: evaluated on
  - target: scaling-rl
    label: related to
---
