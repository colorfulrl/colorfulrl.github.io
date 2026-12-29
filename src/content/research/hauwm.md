---
title: "Learning to Be Uncertain: Pre-training World Models with Horizon-Calibrated Uncertainty"
authors: ["Shenghua Wan", "Le Gan", "De-Chuan Zhan"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=pZuZWRuPyi"
abstract: "Pre-training world models on large, action-free video datasets offers a promising path toward generalist agents, but a fundamental flaw undermines this paradigm. Prevailing methods train models to predict a single, deterministic future, an objective that is ill-posed for inherently stochastic environments where actions are unknown. We contend that a world model should instead learn a structured, probabilistic representation of the future where predictive uncertainty correctly scales with the temporal horizon. To achieve this, we introduce a pre-training framework, Horizon-cAlibrated Uncertainty World Model (HAUWM), built on a probabilistic ensemble that predicts frames at randomly sampled future horizons. The core of our method is a Horizon-Calibrated Uncertainty (HCU) loss, which explicitly shapes the latent space by encouraging predictive variance to grow as the model projects further into the future. This approach yields a latent dynamics model that is not only predictive but also equipped with a reliable measure of temporal confidence. When fine-tuned for downstream control, our pre-trained model significantly outperforms state-of-the-art methods across a diverse suite of benchmarks, including MetaWorld, the DeepMind Control Suite, and RoboDesk. These results highlight the critical role of structured uncertainty in robust decision-making."
draft: false
graphLabel: "HAUWM"
graphDescription: "Wan et al. (2026). Pretrains world models so that predictive uncertainty grows properly with the horizon, by predicting frames at random future distances with a probabilistic ensemble. Useful when training videos carry no action labels."
graphEdges:
  - target: world-models-concept
    label: instance of
  - target: aleatoric-uncertainty
    label: uses
---
