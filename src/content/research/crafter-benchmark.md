---
title: "Benchmarking the Spectrum of Agent Capabilities"
authors: ["Danijar Hafner"]
year: 2021
venue: "ICLR 2022"
arxiv: "https://arxiv.org/abs/2109.06780"
abstract: "Evaluating the general abilities of intelligent agents requires complex simulation environments. Existing benchmarks typically evaluate only one narrow task per environment, requiring researchers to perform expensive training runs on many different environments. We introduce Crafter, an open world survival game with visual inputs that evaluates a wide range of general abilities within a single environment. Agents either learn from the provided reward signal or through intrinsic objectives and are evaluated by semantically meaningful achievements that can be unlocked during each episode, such as discovering resources and crafting tools. Consistently unlocking all achievements requires strong generalization, deep exploration, and long-term reasoning. We experimentally verify that Crafter is of appropriate difficulty to drive future research and provide baselines scores of reward agents and unsupervised agents. Furthermore, we observe sophisticated behaviors emerging from maximizing the reward signal, such as building tunnel systems, bridges, houses, and plantations. We hope that Crafter will accelerate research progress by quickly evaluating a wide spectrum of abilities."
draft: false
graphLabel: "Crafter (Benchmark)"
graphDescription: "Hafner (2022). Introduces Crafter: an open-world survival game with visual inputs where agents are scored on semantically meaningful achievements. Tests generalization, deep exploration and long-term reasoning in a single environment."
graphEdges:
  - target: crafter
    label: introduces
  - target: exploration
    label: benchmarks
  - target: generalization-rl
    label: benchmarks
  - target: unsupervised-rl
    label: benchmarks
---
