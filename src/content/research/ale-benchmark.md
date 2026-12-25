---
title: "The Arcade Learning Environment: An Evaluation Platform for General Agents"
authors: ["Marc G. Bellemare", "Yavar Naddaf", "Joel Veness", "Michael Bowling"]
year: 2012
venue: "JAIR 2013"
arxiv: "https://arxiv.org/abs/1207.4708"
abstract: "In this article we introduce the Arcade Learning Environment (ALE): both a challenge problem and a platform and methodology for evaluating the development of general, domain-independent AI technology. ALE provides an interface to hundreds of Atari 2600 game environments, each one different, interesting, and designed to be a challenge for human players. ALE presents significant research challenges for reinforcement learning, model learning, model-based planning, imitation learning, transfer learning, and intrinsic motivation. Most importantly, it provides a rigorous testbed for evaluating and comparing approaches to these problems. We illustrate the promise of ALE by developing and benchmarking domain-independent agents designed using well-established AI techniques for both reinforcement learning and planning. In doing so, we also propose an evaluation methodology made possible by ALE, reporting empirical results on over 55 different games. All of the software, including the benchmark agents, is publicly available."
draft: false
graphLabel: "ALE (Benchmark)"
graphDescription: "Bellemare et al. (2013). Introduces the Arcade Learning Environment: one interface to hundreds of Atari 2600 games plus an evaluation methodology, with results on over 55 games. The testbed that DQN and most later value-based deep RL is measured on."
graphEdges:
  - target: atari
    label: introduces
  - target: rigorous-evaluation
    label: motivates
  - target: dqn
    label: foundational to
---
