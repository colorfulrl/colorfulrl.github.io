---
title: "Goal-Conditioned Agents that Learn Everything All at Once"
authors: ["Michael Matthews", "Matthew Jackson", "Michael Beukman", "Thomas Foster", "Alistair Letcher", "Scott Fujimoto", "Cédric Colas", "Jakob Foerster"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=rQxW0hnXYh"
abstract: "A goal-conditioned reinforcement learning agent acting in an environment will see a wealth of information throughout a trajectory, most of which is discarded when only considering the trajectory with respect to a single goal. All-goals learning, where each transition is used for learning off-policy with respect to every goal, allows agents to extract maximal information, however it is usually computationally infeasible when done via naive relabelling. This can be overcome by jointly outputting values and actions for every goal at once, allowing for efficient, parallel all-goals updates with a single pass through the network, in a process we call Learning Everything all at Once (LEO). We show that this approach significantly outperforms other methods on goal-conditioned Craftax and is competitive with existing baselines on continuous control environments, while achieving a 250x speed-up compared to all-goals relabelling. We hope that, by unlocking all-goals learning at scale, LEO can serve as a useful tool for RL practitioners in complex environments. We open source our code at https://anonymous.4open.science/r/CraftaxGC-D3E1."
draft: false
graphLabel: "LEO"
graphDescription: "Matthews et al. (2026). Learning Everything all at Once: the network outputs values and actions for every goal in one pass, so each transition teaches the agent about all goals. A 250x speed-up over naive relabelling, with strong results on goal-conditioned Craftax."
graphEdges:
  - target: goal-conditioned-rl
    label: improves
  - target: hindsight-relabeling
    label: related to
  - target: uvfa
    label: related to
---
