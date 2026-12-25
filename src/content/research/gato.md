---
title: "A Generalist Agent"
authors: ["Scott Reed", "Konrad Zolna", "Emilio Parisotto", "Sergio Gomez Colmenarejo", "Alexander Novikov", "Gabriel Barth-Maron", "Mai Gimenez", "Yury Sulsky", "Jackie Kay", "Jost Tobias Springenberg", "Tom Eccles", "Jake Bruce", "Ali Razavi", "Ashley Edwards", "Nicolas Heess", "Yutian Chen", "Raia Hadsell", "Oriol Vinyals", "Mahyar Bordbar", "Nando de Freitas"]
year: 2022
venue: "TMLR 2022"
arxiv: "https://arxiv.org/abs/2205.06175"
abstract: "Inspired by progress in large-scale language modeling, we apply a similar approach towards building a single generalist agent beyond the realm of text outputs. The agent, which we refer to as Gato, works as a multi-modal, multi-task, multi-embodiment generalist policy. The same network with the same weights can play Atari, caption images, chat, stack blocks with a real robot arm and much more, deciding based on its context whether to output text, joint torques, button presses, or other tokens. In this report we describe the model and the data, and document the current capabilities of Gato."
draft: false
graphLabel: "Gato"
graphDescription: "Reed et al. (2022). One transformer with one set of weights plays Atari, captions images, chats and stacks blocks with a real robot arm, choosing the output type from context."
graphEdges:
  - target: sequence-modeling
    label: scales
  - target: transformer
    label: uses
  - target: multi-game-dt
    label: related to
  - target: atari
    label: evaluated on
---
