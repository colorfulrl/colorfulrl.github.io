---
title: "Truly Batch Apprenticeship Learning with Deep Successor Features"
authors: ["Dong-Hun Lee", "S. Srinivasan", "F. Doshi-Velez"]
year: 2019
venue: "International Joint Conference on Artificial Intelligence 2019"
arxiv: "https://arxiv.org/abs/1903.10077"
abstract: "We introduce a novel apprenticeship learning algorithm to learn an expert's underlying reward structure in off-policy model-free batch settings. Unlike existing methods that require hand-crafted features, on-policy evaluation, further data acquisition for evaluation policies or the knowledge of model dynamics, our algorithm requires only batch data (demonstrations) of the observed expert behavior. Such settings are common in many real-world tasks---health care, finance, or industrial process control---where accurate simulators do not exist and additional data acquisition is costly. We develop a transition-regularized imitation learning model to learn a rich feature representation and a near-expert initial policy that makes the subsequent batch inverse reinforcement learning process viable. We also introduce deep successor feature networks that perform off-policy evaluation to estimate feature expectations of candidate policies. Under the batch setting, our method achieves superior results on control benchmarks as well as a real clinical task of sepsis management in the Intensive Care Unit."
graphLabel: "Batch Apprenticeship"
graphDescription: "Lee et al. (2019). Suy ra hàm reward của chuyên gia hoàn toàn từ dữ liệu batch."
draft: false
---
