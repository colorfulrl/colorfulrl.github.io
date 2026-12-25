---
title: "ALFWorld: Aligning Text and Embodied Environments for Interactive Learning"
authors: ["Mohit Shridhar", "Xingdi Yuan", "Marc-Alexandre Côté", "Yonatan Bisk", "Adam Trischler", "Matthew Hausknecht"]
year: 2020
venue: "ICLR 2021"
arxiv: "https://arxiv.org/abs/2010.03768"
abstract: "Given a simple request like Put a washed apple in the kitchen fridge, humans can reason in purely abstract terms by imagining action sequences and scoring their likelihood of success, prototypicality, and efficiency, all without moving a muscle. Once we see the kitchen in question, we can update our abstract plans to fit the scene. Embodied agents require the same abilities, but existing work does not yet provide the infrastructure necessary for both reasoning abstractly and executing concretely. We address this limitation by introducing ALFWorld, a simulator that enables agents to learn abstract, text based policies in TextWorld (Côté et al., 2018) and then execute goals from the ALFRED benchmark (Shridhar et al., 2020) in a rich visual environment. ALFWorld enables the creation of a new BUTLER agent whose abstract knowledge, learned in TextWorld, corresponds directly to concrete, visually grounded actions. In turn, as we demonstrate empirically, this fosters better agent generalization than training only in the visually grounded environment. BUTLER's simple, modular design factors the problem to allow researchers to focus on models for improving every piece of the pipeline (language understanding, planning, navigation, and visual scene understanding)."
draft: false
graphLabel: "ALFWorld (Benchmark)"
graphDescription: "Shridhar et al. (2021). Aligns TextWorld with the embodied ALFRED benchmark, so agents learn abstract text policies and then execute them visually. Its BUTLER agent generalizes better than training only in the visual environment."
graphEdges:
  - target: alfworld
    label: introduces
  - target: language-as-abstraction
    label: uses
  - target: imitation-learning
    label: uses
---
