---
domain: "Finance / Trading"
description: "Lộ trình RL cho tài chính: trading, thực thi lệnh, quản lý danh mục, market making — nơi RỦI RO (phân phối return) quan trọng ngang lợi nhuận, và backtest dễ lừa người."
descriptionEn: "An RL-for-finance path: trading, execution, portfolio management, market making — where RISK (return distribution) matters as much as profit, and backtests deceive."
order: 6
draft: false
stages:
  - id: prerequisites
    label: "Nền tảng (Core-RL)"
    labelEn: "Prerequisites (Core-RL)"
    items:
      - ref: dqn
      - ref: ppo
      - ref: c51
      - ref: rl-finance-survey
        after: [dqn, ppo]
      - ref: drl-trading-review
        after: [dqn, ppo]
      - ref: rl-quant-trading-survey
        after: [rl-finance-survey]
  - id: trading-execution
    label: "Trading & Thực thi lệnh"
    labelEn: "Trading & Execution"
    items:
      - ref: deep-rl-trading
        after: [dqn]
      - ref: rl-optimal-execution
        after: [ppo]
      - ref: ddpg-stock-trading
        after: [deep-rl-trading]
      - ref: ddqn-execution
        after: [dqn, rl-optimal-execution]
      - ref: jax-lob
        after: [rl-optimal-execution, ppo]
      - ref: abides-gym
        after: [rl-optimal-execution]
      - ref: trading-as-game
        after: [deep-rl-trading]
      - ref: tdqn-trading
        after: [deep-rl-trading]
      - ref: finagent
        after: [deep-rl-trading]
  - id: portfolio-marketmaking
    label: "Danh mục & Market Making"
    labelEn: "Portfolio & Market Making"
    items:
      - ref: rl-portfolio
        after: [ppo]
      - ref: rl-market-making
        after: [deep-rl-trading]
      - ref: finrl
        after: [deep-rl-trading]
      - ref: robust-market-making
        after: [rl-market-making]
      - ref: finrl-meta
        after: [finrl]
      - ref: qlib
        after: [rl-portfolio]
      - ref: alphagen
        after: [ppo]
      - ref: bond-market-making
        after: [rl-market-making]
      - ref: trademaster
        after: [finrl-meta]
      - ref: deeptrader
        after: [rl-portfolio]
      - ref: dynamic-assets-portfolio
        after: [rl-portfolio]
      - ref: deeppocket
        after: [rl-portfolio]
      - ref: dql-crypto-portfolio
        after: [rl-portfolio]
  - id: risk-pitfalls
    label: "Rủi ro & Cạm bẫy"
    labelEn: "Risk & Pitfalls"
    items:
      - ref: deep-hedging
        after: [c51]
      - ref: backtest-overfitting
        after: [deep-rl-trading]
      - ref: qlbs
        after: [dqn]
      - ref: deep-hedging-rl
        after: [deep-hedging, qlbs]
      - ref: crypto-overfitting
        after: [backtest-overfitting]
      - ref: risk-averse-hedging
        after: [deep-hedging]
      - ref: robust-risk-aware-rl
        after: [robust-market-making]
---

Tài chính hấp dẫn RL vì là bài toán ra quyết định tuần tự dưới bất định — nhưng
khác biệt cốt lõi với game/robot: **rủi ro** (đuôi phân phối return) quan trọng
ngang kỳ vọng, và **thị trường phi dừng** (non-stationary) giết nhiều chiến lược
đẹp trên giấy.

- **Nền tảng**: value/policy (**DQN, PPO**) + **distributional RL (C51)** — mô hình
  hóa cả phân phối return, không chỉ trung bình, là nền tự nhiên cho ra quyết định
  có ý thức về rủi ro.
- **Trading & Thực thi**: chiến lược mua/bán (**Deep RL for Trading**) và **optimal
  execution** (chia lệnh lớn để giảm market impact — bài toán RL kinh điển từ 2006).
- **Danh mục & Market Making**: phân bổ đa tài sản (**RL Portfolio**), tạo lập thị
  trường (**RL Market Making**), và thư viện chuẩn **FinRL**.
- **Rủi ro & Cạm bẫy**: phòng hộ rủi ro học sâu (**Deep Hedging**) và — quan trọng
  nhất cho người mới — **backtest overfitting**: với đủ thử nghiệm, BẤT KỲ chiến
  lược nào cũng trông đẹp trên dữ liệu lịch sử. Đọc tầng này trước khi tin bất kỳ
  kết quả trading nào.

**Mở rộng (12/2026)**: bắt đầu từ **survey** của Hambly; **QLBS** nối Black-Scholes với Q-learning; **Crypto DRL Overfitting** áp dụng kiểm định backtest overfitting cho chính agent DRL.

**Mở rộng thêm**: có thêm simulator thị trường (**ABIDES-Gym**, **JAX-LOB**), sinh alpha bằng RL (**AlphaGen**) và nhánh hedging có tính đến rủi ro.

> **Prerequisite**: DQN, PPO, C51 (distributional) từ [Core-RL graph](/research).
