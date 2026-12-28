---
title: "Don't flatten, tokenize! Unlocking the key to SoftMoE's efficacy in deep RL"
authors: ["Ghada Sokar", "Johan Obando-Ceron", "Aaron Courville", "Hugo Larochelle", "Pablo Samuel Castro"]
year: 2024
venue: "ICLR 2024"
arxiv: "https://arxiv.org/abs/2410.01930"
abstract: "The use of deep neural networks in reinforcement learning (RL) often suffers from performance degradation as model size increases. While soft mixtures of experts (SoftMoEs) have recently shown promise in mitigating this issue for online RL, the reasons behind their effectiveness remain largely unknown. In this work we provide an in-depth analysis identifying the key factors driving this performance gain. We discover the surprising result that tokenizing the encoder output, rather than the use of multiple experts, is what is behind the efficacy of SoftMoEs. Indeed, we demonstrate that even with an appropriately scaled single expert, we are able to maintain the performance gains, largely thanks to tokenization."
graphLabel: "Don't Flatten, Tokenize!"
graphDescription: "Sokar et al. (2024). Finds that the gain of SoftMoE comes mostly from tokenising the encoder output, not from having many experts."
draft: false
---
