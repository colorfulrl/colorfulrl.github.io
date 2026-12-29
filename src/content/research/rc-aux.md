---
title: "Predictive but Not Plannable: RC-aux for Latent World Models"
authors: ["Wenyuan Li", "Guang Li", "Keisuke Maeda", "Takahiro Ogawa", "Miki Haseyama"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2605.07278"
abstract: "A latent world model may achieve accurate short-horizon prediction while still inducing a latent space that is poorly aligned with planning. A key issue is spatiotemporal mismatch: these models are often trained with local predictive supervision, but deployed for long-horizon goal-directed search in latent spaces where Euclidean distance may not reflect what is reachable within a finite action budget. We present the Reachability-Correction auxiliary objective (RC-aux), a lightweight correction for this mismatch in reconstruction-free latent world models. RC-aux keeps the world-model backbone unchanged and adds planning-aligned supervision along two axes. Along the time axis, multi-horizon open-loop prediction trains the model beyond one-step consistency. Along the space axis, budget-conditioned reachability supervision, together with temporal hard negatives, encourages the latent space to distinguish states that are eventually reachable from those reachable within the current planning horizon. At test time, the learned reachability signal can also be used by a reachability-aware planner to favor trajectories that are both goal-directed and attainable under the available budget. We instantiate RC-aux on LeWorldModel and evaluate it under both continuation-training and matched-from-scratch settings. Across goal-conditioned pixel-control tasks and a LIBERO-Goal extension, RC-aux improves LeWM-style planning with modest additional cost. These results suggest that planning with latent world models depends not only on predictive accuracy, but also on whether the learned representation encodes the temporal and geometric structure required by downstream search. The code is available at https://github.com/Guang000/RC-aux."
draft: false
graphLabel: "RC-aux"
graphDescription: "Li et al. (2026). A latent world model can predict well yet be poor for planning, because Euclidean distance ignores what is reachable in time. This auxiliary objective adds multi-horizon prediction and budget-conditioned reachability to fix it."
graphEdges:
  - target: objective-mismatch
    label: addresses
  - target: decoder-free
    label: instance of
  - target: auxiliary-tasks
    label: uses
  - target: latent-dynamics
    label: uses
---
