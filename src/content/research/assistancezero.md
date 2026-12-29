---
title: "AssistanceZero: Scalably Solving Assistance Games"
authors: ["Cassidy Laidlaw", "Eli Bronstein", "Timothy Guo", "Dylan Feng", "Lukas Berglund", "Justin Svegliato", "Stuart Russell", "Anca Dragan"]
year: 2025
venue: "ICML 2025"
arxiv: "https://openreview.net/forum?id=b9hVMJi0t2"
abstract: "Assistance games are a promising alternative to reinforcement learning from human feedback (RLHF) for training AI assistants. Assistance games resolve key drawbacks of RLHF, such as incentives for deceptive behavior, by explicitly modeling the interaction between assistant and user as a two-player game where the assistant cannot observe their shared goal. Despite their potential, assistance games have only been explored in simple settings. Scaling them to more complex environments is difficult because it requires both solving intractable decision-making problems under uncertainty and accurately modeling human users' behavior. We present the first scalable approach to solving assistance games and apply it to a new, challenging Minecraft-based assistance game with over 10^400 possible goals. Our approach, AssistanceZero, extends AlphaZero with a neural network that predicts human actions and rewards, enabling it to plan under uncertainty. We show that AssistanceZero outperforms model-free RL algorithms and imitation learning in the Minecraft-based assistance game. In a human study, our AssistanceZero-trained assistant significantly reduces the number of actions participants take to complete building tasks in Minecraft. Our results suggest that assistance games are a tractable framework for training effective AI assistants in complex environments. Code and videos are available at https://anonymous.4open.science/w/scalably-solving-assistance-games/."
draft: false
graphLabel: "AssistanceZero"
graphDescription: "Laidlaw et al. (2025). Extends AlphaZero to predict human actions and rewards, solving a Minecraft assistance game with a vast number of possible goals."
graphEdges:
  - target: alphazero
    label: extends
  - target: mcts
    label: uses
  - target: minecraft
    label: related to
  - target: multi-agent-rl
    label: related to
---
