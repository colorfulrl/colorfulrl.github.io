---
title: "Acme: A Research Framework for Distributed Reinforcement Learning"
authors: ["Matthew W. Hoffman", "B. Shahriari", "John Aslanides", "Gabriel Barth-Maron", "Nikola Momchev", "Danila Sinopalnikov", "P. Stańczyk", "Sabela Ramos", "Anton Raichuk", "Damien Vincent", "L'eonard Hussenot", "Robert Dadashi", "Gabriel Dulac-Arnold", "Manu Orsini", "A. Jacq", "Johan Ferret", "Nino Vieillard", "Seyed Kamyar Seyed Ghasemipour", "Sertan Girgin", "O. Pietquin", "Feryal M. P. Behbahani", "Tamara Norman", "Abbas Abdolmaleki", "Albin Cassirer", "Fan Yang", "Kate Baumli", "Sarah Henderson", "Abe Friesen", "Ruba Haroun", "Alexander Novikov", "Sergio Gomez Colmenarejo", "Serkan Cabi", "Caglar Gulcehre", "Tom Le Paine", "S. Srinivasan", "Andrew Cowie", "Zi-Yun Wang", "Bilal Piot", "N. de Freitas"]
year: 2020
venue: "arXiv 2020"
arxiv: "https://arxiv.org/abs/2006.00979"
abstract: "Deep reinforcement learning has led to many recent-and groundbreaking-advancements. However, these advances have often come at the cost of both the scale and complexity of the underlying RL algorithms. Increases in complexity have in turn made it more difficult for researchers to reproduce published RL algorithms or rapidly prototype ideas. To address this, we introduce Acme, a tool to simplify the development of novel RL algorithms that is specifically designed to enable simple agent implementations that can be run at various scales of execution. Our aim is also to make the results of various RL algorithms developed in academia and industrial labs easier to reproduce and extend. To this end we are releasing baseline implementations of various algorithms, created using our framework. In this work we introduce the major design decisions behind Acme and show how these are used to construct these baselines. We also experiment with these agents at different scales of both complexity and computation-including distributed versions. Ultimately, we show that the design decisions behind Acme lead to agents that can be scaled both up and down and that, for the most part, greater levels of parallelization result in agents with equivalent performance, just faster."
draft: false
graphLabel: "Acme"
graphDescription: "A research framework of modular components that scale the same agent from single process to distributed training."
graphEdges:
  - target: scaling-rl
    label: enables
  - target: d4pg
    label: implements
---
