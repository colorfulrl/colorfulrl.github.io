---
title: "QTCP: Adaptive Congestion Control with Reinforcement Learning"
authors: ["Wei Li", "Fan Zhou", "K. Chowdhury", "W. Meleis"]
year: 2019
venue: "IEEE Transactions on Network Science and Engineering 2019"
arxiv: "https://doi.org/10.1109/TNSE.2018.2835758"
abstract: "Next generation network access technologies and Internet applications have increased the challenge of providing satisfactory quality of experience for users with traditional congestion control protocols. Efforts on optimizing the performance of TCP by modifying the core congestion control method depending on specific network architectures or apps do not generalize well under a wide range of network scenarios. This limitation arises from the rule-based design principle, where the performance is linked to a pre-decided mapping between the observed state of the network to the corresponding actions. Therefore, these protocols are unable to adapt their behavior in new environments or learn from experience for better performance. We address this problem by integrating a reinforcement-based Q-learning framework with TCP design in our approach called QTCP. QTCP enables senders to gradually learn the optimal congestion control policy in an on-line manner. QTCP does not need hard-coded rules, and can therefore generalize to a variety of different networking scenarios. Moreover, we develop a generalized Kanerva coding function approximation algorithm, which reduces the computation complexity of value functions and the searchable size of the state space. We show that QTCP outperforms the traditional rule-based TCP by providing 59.5 percent higher throughput while maintaining low transmission latency."
graphLabel: "QTCP"
graphDescription: "Li et al. (2019). Q-learning điều chỉnh cửa sổ tắc nghẽn TCP thay cho luật cố định."
draft: false
---
