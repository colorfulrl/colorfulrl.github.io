---
title: "Value Flows"
authors: ["Perry Dong", "Chongyi Zheng", "Chelsea Finn", "Dorsa Sadigh", "Benjamin Eysenbach"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=2VyNYUVF2k"
abstract: "While most reinforcement learning methods today flatten the distribution of future returns to a single scalar value, distributional RL methods exploit the return distribution to provide stronger learning signals and to enable applications in exploration and safe RL. While the predominant method for estimating the return distribution is by modeling it as a categorical distribution over discrete bins or estimating a finite number of quantiles, such approaches leave unanswered questions about the fine-grained structure of the return distribution and about how to distinguish states with high return uncertainty for decision-making. The key idea in this paper is to use modern, flexible flow-based models to estimate the full future return distributions and identify those states with high return variance. We do so by formulating a new flow-matching objective that generates probability density paths satisfying the distributional Bellman equation. Building upon the learned flow models, we estimate the return uncertainty of distinct states using a new flow derivative ODE. We additionally use this uncertainty information to prioritize learning a more accurate return estimation on certain transitions. We compare our method (Value Flows) with prior methods in the offline and online-to-online settings. Experiments on 37 state-based and 25 image-based benchmark tasks demonstrate that Value Flows achieves a 1.3× improvement on average in success rates."
draft: false
graphLabel: "Value Flows"
graphDescription: "Dong et al. (2026). Models the full return distribution with flow matching so that its density path satisfies the distributional Bellman equation. The estimated return variance is then used to focus learning on uncertain transitions."
graphEdges:
  - target: distributional-rl
    label: instance of
  - target: flow-matching
    label: uses
  - target: c51
    label: related to
---
