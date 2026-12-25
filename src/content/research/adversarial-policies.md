---
title: "Adversarial Policies: Attacking Deep Reinforcement Learning"
authors: ["Adam Gleave", "Michael Dennis", "Cody Wild", "Neel Kant", "Sergey Levine", "Stuart Russell"]
year: 2020
venue: "ICLR 2020"
arxiv: "https://arxiv.org/abs/1905.10615"
abstract: "Deep reinforcement learning (RL) policies are known to be vulnerable to adversarial perturbations to their observations, similar to adversarial examples for classifiers. However, an attacker is not usually able to directly modify another agent's observations. This might lead one to wonder: is it possible to attack an RL agent simply by choosing an adversarial policy acting in a multi-agent environment so as to create natural observations that are adversarial? We demonstrate the existence of adversarial policies in zero-sum games between simulated humanoid robots with proprioceptive observations, against state-of-the-art victims trained via self-play to be robust to opponents. The adversarial policies reliably win against the victims but generate seemingly random and uncoordinated behavior. We find that these policies are more successful in high-dimensional environments, and induce substantially different activations in the victim policy network than when the victim plays against a normal opponent. Videos are available at https://adversarialpolicies.github.io/."
draft: false
graphLabel: "Adversarial Policies"
graphDescription: "Gleave et al. (2020). An opponent can defeat strong self-play agents simply by acting so as to create adversarial observations, without playing well. Reveals that self-play policies can be brittle."
graphEdges:
  - target: robust-rl
    label: motivates
  - target: multi-agent-rl
    label: challenges
  - target: rigorous-evaluation
    label: related to
---
