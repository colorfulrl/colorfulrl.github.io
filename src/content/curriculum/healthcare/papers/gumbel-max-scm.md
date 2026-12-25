---
title: "Counterfactual Off-Policy Evaluation with Gumbel-Max Structural Causal Models"
authors: ["Michael Oberst", "David Sontag"]
year: 2019
venue: "ICML 2019"
arxiv: "https://arxiv.org/abs/1905.05824"
abstract: "We introduce an off-policy evaluation procedure for highlighting episodes where applying a reinforcement learned (RL) policy is likely to have produced a substantially different outcome than the observed policy. In particular, we introduce a class of structural causal models (SCMs) for generating counterfactual trajectories in finite partially observable Markov Decision Processes (POMDPs). We see this as a useful procedure for off-policy \"debugging\" in high-risk settings (e.g., healthcare); by decomposing the expected difference in reward between the RL and observed policy into specific episodes, we can identify episodes where the counterfactual difference in reward is most dramatic. This in turn can be used to facilitate review of specific episodes by domain experts. We demonstrate the utility of this procedure with a synthetic environment of sepsis management."
graphLabel: "Gumbel-Max SCM"
graphDescription: "Oberst & Sontag (2019, ICML). Sinh quỹ đạo phản thực tế để tìm những ca mà policy RL và bác sĩ khác nhau nhiều nhất, rồi đưa chuyên gia xem lại. Một cách \"debug\" policy trước khi dùng thật."
draft: false
---
