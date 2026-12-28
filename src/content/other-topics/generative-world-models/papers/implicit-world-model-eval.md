---
title: "Evaluating the World Model Implicit in a Generative Model"
authors: ["Keyon Vafa", "Justin Y. Chen", "Ashesh Rambachan", "Jon Kleinberg", "Sendhil Mullainathan"]
year: 2024
venue: "NeurIPS 2024"
arxiv: "https://arxiv.org/abs/2406.03689"
abstract: "Recent work suggests that large language models may implicitly learn world models. How should we assess this possibility? We formalize this question for the case where the underlying reality is governed by a deterministic finite automaton. This includes problems as diverse as simple logical reasoning, geographic navigation, game-playing, and chemistry. We propose new evaluation metrics for world model recovery inspired by the classic Myhill-Nerode theorem from language theory. We illustrate their utility in three domains: game playing, logic puzzles, and navigation. In all domains, the generative models we consider do well on existing diagnostics for assessing world models, but our evaluation metrics reveal their world models to be far less coherent than they appear. Such incoherence creates fragility: using a generative model to solve related but subtly different tasks can lead to failures. Building generative models that meaningfully capture the underlying logic of the domains they model would be immensely valuable; our results suggest new ways to assess how close a given model is to that goal."
graphLabel: "Implicit World Models"
graphDescription: "Vafa et al. (2024). New metrics show that a model can give good directions in New York yet hold an incoherent map of the city."
draft: false
---
