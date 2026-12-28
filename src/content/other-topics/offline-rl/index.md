---
domain: "Offline RL"
description: "Học chính sách chỉ từ dữ liệu có sẵn, không được thử thêm. Vấn đề cốt lõi là hành động ngoài phân phối: Q đoán quá cao ở nơi dữ liệu không có. Các nhánh: ràng buộc chính sách, bi quan giá trị, mô hình hoá chuỗi, dùng model, và chuyển từ offline sang online."
descriptionEn: "Learning a policy purely from existing data, with no further trial and error. The core problem is out-of-distribution actions, where Q is overestimated because no data exists. Branches: policy constraints, value pessimism, sequence modelling, model-based methods and offline-to-online fine-tuning."
order: 7
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng & Bản đồ"
    labelEn: "Foundations & Map"
    items:
      - ref: sac
      - ref: offline-rl-tutorial
        after: [sac]
      - ref: offline-rl-survey
        after: [offline-rl-tutorial]

  - id: s1-policy-constraint
    label: "Ràng Buộc Chính Sách"
    labelEn: "Policy Constraints"
    items:
      - ref: bcq
        after: [offline-rl-tutorial]
      - ref: bear
        after: [bcq]
      - ref: brac
        after: [bear]
      - ref: awac
        after: [bear]
      - ref: td3bc
        after: [brac]
      - ref: spot
        after: [td3bc]
      - ref: rebrac
        after: [td3bc]

  - id: s2-pessimism
    label: "Bi Quan Giá Trị"
    labelEn: "Value Pessimism"
    items:
      - ref: cql
        after: [offline-rl-tutorial]
      - ref: iql
        after: [cql]
      - ref: edac
        after: [cql]
      - ref: pbrl-offline
        after: [edac]
      - ref: pevi
        after: [cql]
      - ref: abstracted-spi
        after: [pevi]

  - id: s3-sequence
    label: "Offline RL Như Mô Hình Hoá Chuỗi"
    labelEn: "Offline RL as Sequence Modelling"
    items:
      - ref: decision-transformer
        after: [offline-rl-tutorial]
      - ref: trajectory-transformer
        after: [decision-transformer]
      - ref: rvs
        after: [decision-transformer]
      - ref: when-prefer-dt
        after: [decision-transformer, cql]

  - id: s4-model-based
    label: "Dùng Model"
    labelEn: "Model-Based"
    items:
      - ref: mopo
        after: [cql]
      - ref: morel
        after: [mopo]
      - ref: combo
        after: [mopo, cql]

  - id: s5-offline-to-online
    label: "Offline → Online"
    labelEn: "Offline → Online"
    items:
      - ref: cog-offline
        after: [cql]
      - ref: cal-ql
        after: [cql]
      - ref: rlpd
        after: [sac]
      - ref: wsrl
        after: [cal-ql, rlpd]
      - ref: q-chunking
        after: [rlpd]

  - id: s6-benchmarks
    label: "Benchmark, Quy Mô & Kiểm Tra Lại"
    labelEn: "Benchmarks, Scale & Sanity Checks"
    items:
      - ref: d4rl-benchmark
        after: [offline-rl-tutorial]
      - ref: rl-unplugged
        after: [d4rl-benchmark]
      - ref: neorl
        after: [d4rl-benchmark]
      - ref: corl-library
        after: [d4rl-benchmark]
      - ref: ogbench-benchmark
        after: [d4rl-benchmark]
      - ref: offline-rl-bottleneck
        after: [iql]
      - ref: horizon-reduction
        after: [offline-rl-bottleneck]
      - ref: corruption-support-audit
        after: [d4rl-benchmark]
---
