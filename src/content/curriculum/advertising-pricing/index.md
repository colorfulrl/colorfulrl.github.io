---
domain: "Advertising, Pricing & Auctions"
description: "Mỗi lần bạn mở một trang web là một phiên đấu giá diễn ra trong vài mili giây. Lĩnh vực này gồm đặt giá quảng cáo tự động với ngân sách giới hạn, định giá động, bán ghế máy bay, và thiết kế cơ chế đấu giá."
descriptionEn: "Every time you open a web page, an auction runs in milliseconds. This area covers automated ad bidding under a budget, dynamic pricing, airline seat sales, and the design of auctions themselves."
order: 8.2
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng"
    labelEn: "Foundations"
    items:
      - ref: dqn
      - ref: linucb
      - ref: maddpg
        after: [dqn]
      - ref: decision-transformer
        after: [dqn]

  - id: s1-bidding
    label: "Đặt Giá Quảng Cáo Thời Gian Thực"
    labelEn: "Real-Time Bidding"
    items:
      - ref: rtb-rl
        after: [dqn]
      - ref: budget-bidding
        after: [rtb-rl, dqn]
      - ref: marl-bidding
        after: [rtb-rl, maddpg]
      - ref: sorl-bidding
        after: [budget-bidding]
      - ref: dear-ads
        after: [dqn]

  - id: s2-generative-bidding
    label: "Đặt Giá Bằng Mô Hình Sinh"
    labelEn: "Generative Bidding"
    items:
      - ref: diffbid
        after: [budget-bidding]
      - ref: gas-bidding
        after: [decision-transformer, diffbid]
      - ref: gave-bidding
        after: [decision-transformer]
      - ref: expert-diffusion-bidding
        after: [diffbid]
      - ref: bid-response-modeling
        after: [gas-bidding]

  - id: s3-bidding-benchmarks
    label: "Benchmark Đấu Giá"
    labelEn: "Bidding Benchmarks"
    items:
      - ref: auctionnet
        after: [budget-bidding]
      - ref: bat-benchmark
        after: [auctionnet]

  - id: s4-pricing
    label: "Định Giá & Doanh Thu"
    labelEn: "Pricing & Revenue"
    items:
      - ref: dynamic-pricing-ecommerce
        after: [dqn]
      - ref: airline-revenue
        after: [dqn]
      - ref: irl-marketing

  - id: s5-mechanism
    label: "Thiết Kế Cơ Chế Đấu Giá"
    labelEn: "Designing the Auction"
    items:
      - ref: regretnet
      - ref: mechanism-design-ecommerce
        after: [dqn, regretnet]
      - ref: sequential-auctions
        after: [regretnet]
      - ref: ai-economist
        after: [ppo]
      - ref: ppo
        after: [dqn]
---
