---
title: "Spectrum Sharing in Vehicular Networks Based on Multi-Agent Reinforcement Learning"
authors: ["Le Liang", "Hao Ye", "Geoffrey Ye Li"]
year: 2019
venue: "IEEE JSAC 2019"
arxiv: "https://arxiv.org/abs/1905.02910"
abstract: "This paper investigates the spectrum sharing problem in vehicular networks based on multi-agent reinforcement learning, where multiple vehicle-to-vehicle (V2V) links reuse the frequency spectrum preoccupied by vehicle-to-infrastructure (V2I) links. Fast channel variations in high mobility vehicular environments preclude the possibility of collecting accurate instantaneous channel state information at the base station for centralized resource management. In response, we model the resource sharing as a multi-agent reinforcement learning problem, which is then solved using a fingerprint-based deep Q-network method that is amenable to a distributed implementation. The V2V links, each acting as an agent, collectively interact with the communication environment, receive distinctive observations yet a common reward, and learn to improve spectrum and power allocation through updating Q-networks using the gained experiences. We demonstrate that with a proper reward design and training mechanism, the multiple V2V agents successfully learn to cooperate in a distributed way to simultaneously improve the sum capacity of V2I links and payload delivery rate of V2V links."
graphLabel: "Vehicular Spectrum MARL"
graphDescription: "Liang et al. (2019, JSAC). Nhiều liên kết V2V dùng chung phổ với V2I. Các agent nhận reward chung và học hợp tác phân tán nhờ kỹ thuật fingerprint cho experience replay."
draft: false
---
