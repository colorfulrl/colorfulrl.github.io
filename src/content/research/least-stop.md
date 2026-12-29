---
title: "The Courage to Stop: Overcoming Sunk Cost Fallacy in Deep Reinforcement Learning"
authors: ["Jiashun Liu", "Johan Obando-Ceron", "Pablo Samuel Castro", "Aaron Courville", "Ling Pan"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=VzC3BAd9gf"
abstract: "Off-policy deep reinforcement learning (RL) agents typically leverage replay buffers for reusing past experiences during learning. This can help sample efficiency when the collected data is informative and aligned with the learning objectives; when that is not the case, it has the effect of \"polluting\" the replay buffer with data that can exacerbate optimization challenges in addition to wasting environment interactions due to redundant sampling. We argue that sampling these uninformative and wasteful transitions can be avoided by addressing the sunk cost fallacy which, in the context of deep RL, is the tendency towards continuing an episode until termination. To address this, we propose the learn to stop (LEAST) mechanism which uses statistics based on Q-values and gradient to guide early episode termination which helps agents recognize when to terminate unproductive episodes early. We demonstrate that our method improves learning efficiency on a variety of RL algorithms, evaluated on both the MuJoCo and DeepMind Control Suite benchmarks."
draft: false
graphLabel: "LEAST"
graphDescription: "Liu et al. (2025). Teaches agents to end unproductive episodes early, based on Q-values and gradients, so the replay buffer stays useful."
graphEdges:
  - target: experience-replay
    label: addresses
  - target: exploration
    label: related to
---
