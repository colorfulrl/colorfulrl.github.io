---
title: "Universal Value-Function Uncertainties"
authors: ["Moritz Akiya Zanger", "Max Weltevrede", "Yaniv Oren", "Pascal R Van der Vaart", "Caroline Horsch", "Wendelin Boehmer", "Matthijs T. J. Spaan"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=NeAzH9u2jh"
abstract: "Estimating epistemic uncertainty in value functions is a crucial challenge for many aspects of reinforcement learning (RL), including efficient exploration, safe decision-making, and offline RL. While deep ensembles provide a robust method for quantifying value uncertainty, they come with significant computational overhead. Single-model methods, while computationally favorable, often rely on heuristics and typically require additional propagation mechanisms for myopic uncertainty estimates. In this work we introduce universal value-function uncertainties (UVU), which, similar in spirit to random network distillation (RND), quantify uncertainty as squared prediction errors between an online learner and a fixed, randomly initialized target network. Unlike RND, UVU errors reflect policy-conditional value uncertainty, incorporating the future uncertainties any policy may encounter. This is due to the training procedure employed in UVU: the online network is trained using temporal difference learning with a synthetic reward derived from the fixed, randomly initialized target network. We provide an extensive theoretical analysis of our approach using neural tangent kernel (NTK) theory and show that in the limit of infinite network width, UVU errors are exactly equivalent to the variance of an ensemble of independent universal value functions. Empirically, we show that UVU achieves equal performance to large ensembles on challenging multi-task offline RL settings, while offering simplicity and substantial computational savings."
draft: false
graphLabel: "UVU"
graphDescription: "Zanger et al. (2026). Measures value uncertainty with a single model: train a network by TD on a synthetic reward from a fixed random network, and use the prediction error. Unlike RND it accounts for the future uncertainty a policy will meet."
graphEdges:
  - target: rnd
    label: extends
  - target: uvfa
    label: related to
  - target: epistemic-uncertainty
    label: uses
---
