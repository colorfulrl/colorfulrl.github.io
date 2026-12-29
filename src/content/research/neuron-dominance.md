---
title: "Understanding the Effects of Neuron Dominance in Deep Reinforcement Learning"
authors: ["Zifan Wu", "Qian Lin", "Blake Lawlor", "Haijun Zhao", "Daniel Brown"]
year: 2026
venue: "NeurIPS 2026"
arxiv: "https://openreview.net/forum?id=VNV1h77UnH"
abstract: "Recent studies in deep reinforcement learning have revealed that neural networks tend to lose their capacity to adapt to new targets over the course of training. The proliferation of inactive neurons, i.e., the so-called \"dormant neurons\", has been identified as one source of capacity loss. This paper investigates dominant neurons, neurons whose activation values are significantly larger than average, as a potential cause for neuron dormancy. We demonstrate the existence of dominant neurons in a number of visual control tasks, and perform an analysis of the learning dynamics showing how dominant neurons can induce dormancy in the subsequent layer. To gain a better understanding of this phenomenon, we examine it through the lens of representation learning and establish its connection with representation collapse. Furthermore, this paper evaluates several mitigation strategies for dominant neurons across a variety of visual control tasks. Our results show that strategies that induce lower peak activation scores tend to exhibit greater representational capacity, lower dormant neuron percentage, and better performance. Among these mitigation strategies, LayerNorm with weight decay has the strongest performance, despite its simplicity. Moreover, switching the value learning loss from regression to a classification loss also significantly mitigates the neuron dominance issue and improves the performance. As a potential explanation of the effectiveness of classification losses, we provide an analysis that shows how a classification loss can prevent representation collapse."
draft: false
graphLabel: "Neuron Dominance"
graphDescription: "Wu et al. (2026). Points to neurons with abnormally large activations as a cause of dormant neurons in the next layer, and links them to representation collapse. Strategies that lower peak activations keep more capacity and perform better in visual control."
graphEdges:
  - target: dormant-neuron
    label: extends
  - target: plasticity
    label: analyzes
---
