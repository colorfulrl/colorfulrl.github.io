---
title: "Balancing Plasticity and Stability with Fast and Slow Successor Features"
authors: ["Raymond Chua", "Doina Precup", "Blake Richards"]
year: 2026
venue: "ICML 2026"
arxiv: "https://openreview.net/forum?id=SbOzVVh3kr"
abstract: "A hallmark of intelligence is the ability to adapt in non-stationary environments, yet deep Reinforcement Learning (RL) agents often struggle in such settings. Prior studies introduce non-stationarity through abrupt shifts in features or dynamics, whereas real-world environments often evolve gradually through continual drift. This distinction has important implications for the \"stability-plasticity dilemma\" in RL, as abrupt task changes may demand more plasticity than naturalistic settings. To address this, we modify existing 3D Miniworld and MuJoCo environments to incorporate naturalistic, continual non-stationarity, and use them to examine how stability and adaptation affect performance under continuous environmental change. We find that methods favoring stability, such as synaptic consolidation, outperform approaches focused on plasticity, such as parameters resetting. Motivated by this result, and prior evidence that Successor Features (SFs) reduce interference, we investigate whether SFs are better consolidation targets than Q-values. Across both environments, applying neuro-inspired synaptic consolidation to SFs yields superior performance on continually changing settings. Moreover, consolidation is most effective when SFs are stabilized across multiple timescales, which capture complementary aspects of gradual environmental change. Together, these results suggest that stability is more critical in continual learning when changes are gradual, and that multi-timescale consolidation of predictive representations is an effective approach."
draft: false
graphLabel: "Fast & Slow SFs"
graphDescription: "Chua et al. (2026). Studies gradual environment drift rather than abrupt task changes. Methods favoring stability win there, and applying brain-inspired synaptic consolidation to successor features works better than applying it to Q-values."
graphEdges:
  - target: successor-features
    label: uses
  - target: continual-rl
    label: instance of
  - target: ewc
    label: related to
  - target: plasticity
    label: related to
---
