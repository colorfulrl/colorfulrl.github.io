---
title: "Multi-Game Decision Transformers"
authors: ["Kuang-Huei Lee", "Ofir Nachum", "Mengjiao Yang", "Lisa Lee", "Daniel Freeman", "Winnie Xu", "Sergio Guadarrama", "Ian Fischer", "Eric Jang", "Henryk Michalewski", "Igor Mordatch"]
year: 2022
venue: "NeurIPS 2022"
arxiv: "https://arxiv.org/abs/2205.15241"
abstract: "A longstanding goal of the field of AI is a method for learning a highly capable, generalist agent from diverse experience. In the subfields of vision and language, this was largely achieved by scaling up transformer-based models and training them on large, diverse datasets. Motivated by this progress, we investigate whether the same strategy can be used to produce generalist reinforcement learning agents. Specifically, we show that a single transformer-based model - with a single set of weights - trained purely offline can play a suite of up to 46 Atari games simultaneously at close-to-human performance. When trained and evaluated appropriately, we find that the same trends observed in language and vision hold, including scaling of performance with model size and rapid adaptation to new games via fine-tuning. We compare several approaches in this multi-game setting, such as online and offline RL methods and behavioral cloning, and find that our Multi-Game Decision Transformer models offer the best scalability and performance. We release the pre-trained models and code to encourage further research in this direction."
draft: false
graphLabel: "Multi-Game DT"
graphDescription: "Lee et al. (2022). A single Decision Transformer with one set of weights, trained purely offline, plays up to 46 Atari games at close-to-human level. Performance scales with model size, as in language and vision."
graphEdges:
  - target: decision-transformer
    label: extends
  - target: sequence-modeling
    label: based on
  - target: transformer
    label: uses
  - target: offline-rl
    label: based on
  - target: scaling-rl
    label: examines
  - target: atari
    label: evaluated on
---
