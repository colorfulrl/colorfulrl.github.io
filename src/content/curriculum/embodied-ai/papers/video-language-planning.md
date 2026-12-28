---
title: "Video Language Planning"
authors: ["Yilun Du", "Sherry Yang", "Peter R. Florence", "Fei Xia", "Ayzaan Wahid", "Brian Ichter", "P. Sermanet", "Tian-He Yu", "Pieter Abbeel", "J. Tenenbaum", "L. Kaelbling", "Andy Zeng", "Jonathan Tompson"]
year: 2023
venue: "ICLR 2023"
arxiv: "https://arxiv.org/abs/2310.10625"
abstract: "We are interested in enabling visual planning for complex long-horizon tasks in the space of generated videos and language, leveraging recent advances in large generative models pretrained on Internet-scale data. To this end, we present video language planning (VLP), an algorithm that consists of a tree search procedure, where we train (i) vision-language models to serve as both policies and value functions, and (ii) text-to-video models as dynamics models. VLP takes as input a long-horizon task instruction and current image observation, and outputs a long video plan that provides detailed multimodal (video and language) specifications that describe how to complete the final task. VLP scales with increasing computation budget where more computation time results in improved video plans, and is able to synthesize long-horizon video plans across different robotics domains: from multi-object rearrangement, to multi-camera bi-arm dexterous manipulation. Generated video plans can be translated into real robot actions via goal-conditioned policies, conditioned on each intermediate frame of the generated video. Experiments show that VLP substantially improves long-horizon task success rates compared to prior methods on both simulated and real robots (across 3 hardware platforms)."
graphLabel: "Video Language Planning"
graphDescription: "Du et al. (2023). Kết hợp mô hình ngôn ngữ-thị giác và mô hình sinh video để lập kế hoạch dài hạn."
draft: false
---
