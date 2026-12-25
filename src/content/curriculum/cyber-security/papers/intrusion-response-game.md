---
title: "Learning Near-Optimal Intrusion Responses Against Dynamic Attackers"
authors: ["Kim Hammar", "Rolf Stadler"]
year: 2024
venue: "IEEE TNSM 2024"
arxiv: "https://arxiv.org/abs/2301.06085"
abstract: "We study automated intrusion response and formulate the interaction between an attacker and a defender as an optimal stopping game where attack and defense strategies evolve through reinforcement learning and self-play. The game-theoretic modeling enables us to find defender strategies that are effective against a dynamic attacker, i.e. an attacker that adapts its strategy in response to the defender strategy. Further, the optimal stopping formulation allows us to prove that optimal strategies have threshold properties. To obtain near-optimal defender strategies, we develop Threshold Fictitious Self-Play (T-FP), a fictitious self-play algorithm that learns Nash equilibria through stochastic approximation. We show that T-FP outperforms a state-of-the-art algorithm for our use case. The experimental part of this investigation includes two systems: a simulation system where defender strategies are incrementally learned and an emulation system where statistics are collected that drive simulation runs and where learned strategies are evaluated. We argue that this approach can produce effective defender strategies for a practical IT infrastructure."
graphLabel: "Intrusion Response Game"
graphDescription: "Hammar & Stadler (2024, IEEE TNSM). Mở rộng optimal stopping thành trò chơi khi kẻ tấn công cũng thích nghi. Học bằng self-play trong mô phỏng, tham số lấy từ hệ thống emulate, rồi kiểm tra lại trên chính hệ thống đó."
draft: false
---
