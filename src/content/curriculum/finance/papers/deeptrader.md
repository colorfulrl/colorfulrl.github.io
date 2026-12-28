---
title: "DeepTrader: A Deep Reinforcement Learning Approach for Risk-Return Balanced Portfolio Management with Market Conditions Embedding"
authors: ["Zhicheng Wang", "Bi-Wei Huang", "Shikui Tu", "Kun Zhang", "Lei Xu"]
year: 2021
venue: "AAAI Conference on Artificial Intelligence 2021"
arxiv: "https://doi.org/10.1609/aaai.v35i1.16144"
abstract: "Most existing reinforcement learning (RL)-based portfolio management models do not take into account the market conditions, which limits their performance in risk-return balancing. In this paper, we propose DeepTrader, a deep RL method to optimize the investment policy. In particular, to tackle the risk-return balancing problem, our model embeds macro market conditions as an indicator to dynamically adjust the proportion between long and short funds, to lower the risk of market fluctuations, with the negative maximum drawdown as the reward function. Additionally, the model involves a unit to evaluate individual assets, which learns dynamic patterns from historical data with the price rising rate as the reward function. Both temporal and spatial dependencies between assets are captured hierarchically by a specific type of graph structure. Particularly, we find that the estimated causal structure best captures the interrelationships between assets, compared to industry classification and correlation. The two units are complementary and integrated to generate a suitable portfolio which fits the market trend well and strikes a balance between return and risk effectively. Experiments on three well-known stock indexes demonstrate the superiority of DeepTrader in terms of risk-gain criteria."
graphLabel: "DeepTrader"
graphDescription: "Wang et al. (2021). Quản lý danh mục có xét trạng thái thị trường để cân bằng lợi nhuận và rủi ro."
draft: false
---
