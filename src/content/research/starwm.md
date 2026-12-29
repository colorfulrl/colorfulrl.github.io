---
title: "StarWM: Self-Supervised Trained Attention Routing for Robust World Models"
authors: ["Zeqiang Zhang", "Fabian Wurzberger", "Maximilian Otte", "Daniel Schmid", "Sebastian Gottwald", "Arne P Raulf", "Daniel A Braun"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://arxiv.org/abs/2609.30667"
abstract: "A robust world model must strike the balance between faithfully capturing environmental dynamics and abstracting away from irrelevant content. While reconstruction-based world models ensure faithful supervision, they misallocate representational capacity by pixel area rather than dynamics relevance for visual tasks, which can cause task-irrelevant content to dominate the learned representation. Alternatively, reconstruction-free methods avoid this bias but risk discarding possibly relevant information. We propose StarWM, which uses a cross-attention module trained on self-supervised dynamics to decide where reconstruction applies. A dual-stream decoder then restricts reconstruction to the attended regions, with stop-gradient barriers preventing interference between the two objectives. These components allows reconstruction to supervise the visual content of attended regions without contaminating the latent with non-predictive information. On DeepMind Control with dynamic video backgrounds, default (reward-free) StarWM achieves the strongest performance under random-frame distractors and substantially outperforms reconstruction-based baselines under sequential video. In addition, its reward-augmented variant matches or exceeds reconstruction-free methods on sequential video, achieving the highest overall return across all distractor regimes. Mechanistic probing confirms StarWM{} preserves state attributes with near-perfect fidelity through long-horizon imagination while systematically discarding distractors. Code is available on [GitHub](https://github.com/zeqiang-zhang/StarWM)."
draft: false
graphLabel: "StarWM"
graphDescription: "Zhang et al. (2026). Uses attention trained on self-supervised dynamics to decide where a world model should reconstruct pixels, so capacity goes to regions that matter for dynamics. Strongest performance under random-frame distractors in DeepMind Control."
graphEdges:
  - target: world-models-concept
    label: instance of
  - target: dreamerv3
    label: related to
  - target: r2-dreamer
    label: related to
  - target: dm-control
    label: evaluated on
---
