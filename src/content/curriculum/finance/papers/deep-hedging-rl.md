---
title: "Deep Hedging of Derivatives Using Reinforcement Learning"
authors: ["Jay Cao", "Jacky Chen", "John Hull", "Zissis Poulos"]
year: 2021
venue: "Journal of Financial Data Science 2021"
arxiv: "https://arxiv.org/abs/2103.16409"
abstract: "This paper shows how reinforcement learning can be used to derive optimal hedging strategies for derivatives when there are transaction costs. The paper illustrates the approach by showing the difference between using delta hedging and optimal hedging for a short position in a call option when the objective is to minimize a function equal to the mean hedging cost plus a constant times the standard deviation of the hedging cost. Two situations are considered. In the first, the asset price follows a geometric Brownian motion. In the second, the asset price follows a stochastic volatility process. The paper extends the basic reinforcement learning approach in a number of ways. First, it uses two different Q-functions so that both the expected value of the cost and the expected value of the square of the cost are tracked for different state/action combinations. This approach increases the range of objective functions that can be used. Second, it uses a learning algorithm that allows for continuous state and action space. Third, it compares the accounting P&L approach (where the hedged position is valued at each step) and the cash flow approach (where cash inflows and outflows are used). We find that a hybrid approach involving the use of an accounting P&L approach that incorporates a relatively simple valuation model works well. The valuation model does not have to correspond to the process assumed for the underlying asset price."
graphLabel: "Derivatives Hedging RL"
graphDescription: "Cao et al. (2021). Hedge phái sinh khi có chi phí giao dịch. Theo dõi cả kỳ vọng chi phí lẫn kỳ vọng bình phương chi phí để tối ưu được nhiều mục tiêu rủi ro hơn; chỉ cần mô hình định giá khá đơn giản."
draft: false
---
