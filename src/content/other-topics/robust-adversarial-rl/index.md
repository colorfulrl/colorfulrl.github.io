---
domain: "Robust & Adversarial RL"
description: "Một nhiễu nhỏ mắt thường không thấy cũng đủ làm agent sụp đổ. Chủ đề này gồm hai phía: tấn công (nhiễu quan sát, đối thủ đối nghịch, cửa hậu) và phòng thủ (huấn luyện min-max, tập bất định, bảo đảm có chứng minh)."
descriptionEn: "A perturbation too small to see can be enough to break an agent. This topic covers both sides: attacks (perturbed observations, adversarial opponents, backdoors) and defences (min-max training, uncertainty sets, certified bounds)."
order: 17
draft: false
stages:
  - id: s0-foundations
    label: "Nền tảng"
    labelEn: "Foundations"
    items:
      - ref: ppo
      - ref: rl-model-mismatch

  - id: s1-attacks
    label: "Tấn Công"
    labelEn: "Attacks"
    items:
      - ref: adversarial-attacks-policies
        after: [ppo]
      - ref: adversarial-policies
        after: [adversarial-attacks-policies]
      - ref: adversarial-go
        after: [adversarial-policies]
      - ref: trojdrl
        after: [adversarial-attacks-policies]

  - id: s2-dynamics
    label: "Bền Với Động Lực Học Sai"
    labelEn: "Robust to Wrong Dynamics"
    items:
      - ref: epopt
        after: [rl-model-mismatch]
      - ref: rarl
        after: [epopt]
      - ref: action-robust-rl
        after: [rarl]
      - ref: maxent-robust
        after: [ppo]
      - ref: m2td3
        after: [rarl]

  - id: s3-observations
    label: "Bền Với Quan Sát Bị Nhiễu"
    labelEn: "Robust to Perturbed Observations"
    items:
      - ref: sa-mdp
        after: [adversarial-attacks-policies]
      - ref: atla
        after: [sa-mdp]
      - ref: radial-rl
        after: [sa-mdp]
      - ref: wocar-rl
        after: [atla]

  - id: s4-generalise
    label: "Bền Với Môi Trường Lạ"
    labelEn: "Robust to New Environments"
    items:
      - ref: domain-randomization
        after: [epopt]
      - ref: paired
        after: [rarl]
      - ref: robust-plr
        after: [paired]
---
