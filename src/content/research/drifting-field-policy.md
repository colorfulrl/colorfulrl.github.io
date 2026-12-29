---
title: "Drifting Field Policy: A One-Step Generative Policy via Wasserstein Gradient Flow"
authors: ["Juil Koo", "Mingue Park", "Jiwon Choi", "Yunhong Min", "Minhyuk Sung"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2605.07727"
abstract: "We propose Drifting Field Policy (DFP), a non-ODE one-step generative policy built on the drifting model paradigm. We frame the policy update as a reverse-KL Wasserstein-2 gradient flow toward a soft target policy, so that each DFP update corresponds to a gradient step in probability space. By construction, this gradient is decomposed into an ascent toward higher action-value regions and a score matching with the anchor policy as a trust region. We further derive a simple, tractable surrogate of the otherwise intractable update loss, akin to behavior cloning on top-K critic-selected actions. We find empirically that this mechanism uniquely benefits the drifting backbone owing to its non-ODE parameterization. With one-step action generation, DFP achieves state-of-the-art performance on several manipulation tasks across Robomimic and OGBench, outperforming ODE-based policies."
draft: false
graphLabel: "DFP"
graphDescription: "Koo et al. (2026). A one-step generative policy whose update is a Wasserstein gradient flow toward a soft target policy: one part climbs the action values, the other stays close to an anchor policy like a trust region. Strong on Robomimic and OGBench manipulation."
graphEdges:
  - target: generative-policy
    label: instance of
  - target: trust-region
    label: uses
  - target: ogbench
    label: evaluated on
---
