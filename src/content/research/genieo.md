---
title: "GENIEO: Tractable Maximum-Entropy Off-Policy Learning with Invertible Generative Policies"
authors: ["Feihong Zhang", "Guojian Zhan", "Yinuo Wang", "Letian Tao", "Likun Wang", "Shiqi Liu", "Yao Lyu", "Shengbo Eben Li"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=hnh5y3DwoB"
abstract: "Generative models, such as diffusion and flow-based models, have emerged as powerful policy approximators in deep reinforcement learning (RL) due to their ability to represent multi-modal action distributions. However, their integration into maximum entropy RL remains challenging, as some existing methods treat generative processes as black-box samplers or rely on heuristic noise. In this paper, we propose GENIEO, a novel off-policy generative RL framework that leverages the tractable density of a paired augmented-action policy for entropy-regularized learning. By designing a structurally invertible affine dual-variable flow, we avoid the need for numerical ODE inversion. This design allows us to rigorously apply the change-of-variables formula to derive exact augmented-action log-densities and Monte Carlo entropy estimates, enabling their direct integration into the off-policy learning objective. Experimental evaluations across 14 challenging tasks from the DMControl and HumanoidBench suites demonstrate that GENIEO achieves the highest observed suite-average returns among the evaluated generative-policy baselines. By supporting entropy-regularized policy learning in complex, high-dimensional environments, our approach bridges the gap between expressive generative modeling and maximum entropy RL."
draft: false
graphLabel: "GENIEO"
graphDescription: "Zhang et al. (2026). Brings exact entropy to generative policies: an invertible affine flow on augmented actions gives exact log-densities without numerically inverting an ODE, so maximum-entropy off-policy learning works as intended. Tested on DMControl and HumanoidBench."
graphEdges:
  - target: maximum-entropy-rl
    label: instance of
  - target: generative-policy
    label: instance of
  - target: sac
    label: related to
  - target: dm-control
    label: evaluated on
---
