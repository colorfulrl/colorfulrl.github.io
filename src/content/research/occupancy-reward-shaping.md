---
title: "Occupancy Reward Shaping: Improving Credit Assignment for Offline Goal-Conditioned Reinforcement Learning"
authors: ["Aravind Venugopal", "Jiayu Chen", "Xudong Wu", "Chongyi Zheng", "Benjamin Eysenbach", "Jeff Schneider"]
year: 2026
venue: "ICLR 2026"
arxiv: "https://openreview.net/forum?id=EW8DskWQ1K"
abstract: "The temporal lag between actions and their long-term consequences makes credit assignment a challenge when learning goal-directed behaviors from data. Generative world models capture the distribution of future states an agent may visit, indicating that they have captured temporal information. How can that temporal information be extracted to perform credit assignment? In this paper, we formalize how the temporal information stored in world models encodes the underlying geometry of the world. Leveraging optimal transport, we extract this geometry from a learned model of the occupancy measure into a reward function that captures goal-reaching information. Our resulting method, Occupancy Reward Shaping (ORS), largely mitigates the problem of credit assignment in sparse reward settings. ORS provably does not alter the optimal policy, yet empirically improves performance by 2.2× across 13 diverse long-horizon locomotion and manipulation tasks. Moreover, we demonstrate the effectiveness of ORS in the real world for controlling nuclear fusion on 3 Tokamak control tasks."
draft: false
graphLabel: "ORS"
graphDescription: "Venugopal et al. (2026). Extracts the geometry of the world from a learned occupancy model with optimal transport and turns it into a reward that points to the goal, without changing the optimal policy. A 2.2x gain over 13 tasks, and tested on tokamak control."
graphEdges:
  - target: reward-shaping
    label: uses
  - target: world-models-concept
    label: uses
  - target: credit-assignment
    label: addresses
  - target: goal-conditioned-rl
    label: instance of
---
