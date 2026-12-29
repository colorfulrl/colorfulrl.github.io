---
title: "World Models in Pieces: Structural Certification for General Agents"
authors: ["Yikai Lu", "Yifei Wu", "Xinyu Lu", "Tongxin Li"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=BfeHBPYkZ0"
abstract: "In the big-world regime, agents cannot be universally capable and their ability is inevitably specialized across a world model in pieces. Consequently, standard uniform guarantees fail to distinguish between the understanding of critical bottlenecks and irrelevant failures. We first formalize this limitation by proving that general agents are not universal, rendering standard worst-case analysis uninformative. To overcome this, we introduce structural certification, a transition-local framework that maps bounded goal-conditioned performance to entry-wise guarantees on the agent's internal world model. Our main contribution is constructive. We provide algorithms that filter specific transitions using deep compositional goals and prove that a general agent on these goals has a structural world model with a O(1/n)+O(δ) error bound. Conversely, this bound is tight in the small-δ regime, whose existence is explicitly guaranteed by our certification. These results enable the certifiable deployment of general agents by localizing the specific transitions where long-horizon planning is reliable."
draft: false
graphLabel: "World Models in Pieces"
graphDescription: "Lu et al. (2026). General agents need not understand every transition equally well. Structural certification turns bounded performance on deep compositional goals into guarantees about specific transitions of the agent's internal world model."
graphEdges:
  - target: world-models-concept
    label: analyzes
  - target: inverting-bellman
    label: related to
  - target: goal-conditioned-rl
    label: related to
---
