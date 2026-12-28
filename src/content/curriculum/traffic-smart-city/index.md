---
domain: "Traffic Management / Smart City"
description: "Lộ trình RL cho giao thông đô thị: bài toán multi-agent điển hình. Từ survey + simulator (CityFlow), qua điều khiển đèn một giao lộ tới phối hợp toàn mạng (IntelliLight → PressLight → CoLight → MPLight), tới điều phối đội xe ride-hailing."
descriptionEn: "An RL-for-urban-traffic path: a canonical multi-agent problem. From a survey + simulator (CityFlow), through single-intersection to network-level signal control (IntelliLight → PressLight → CoLight → MPLight), to ride-hailing fleet dispatch."
order: 13
draft: false
stages:
  - id: survey
    label: "Survey & Môi trường"
    labelEn: "Survey & Environment"
    items:
      - ref: dqn
      - ref: ppo
      - ref: wei-survey
        after: [dqn]
      - ref: cityflow
        after: [dqn]
      - ref: drl-its-survey
        after: [wei-survey]
      - ref: yau-tsc-survey
        after: [wei-survey]
      - ref: tsc-systematic-review
        after: [wei-survey]
  - id: single-intersection
    label: "Đèn một Giao lộ"
    labelEn: "Single-Intersection Signal"
    items:
      - ref: intellilight
        after: [dqn]
      - ref: frap
        after: [intellilight]
      - ref: attendlight
        after: [frap]
      - ref: metalight
        after: [frap]
      - ref: light-cycle-drl
        after: [intellilight]
      - ref: pg-value-traffic
        after: [intellilight]
  - id: coordinated
    label: "Phối hợp Đa Giao lộ"
    labelEn: "Coordinated Multi-Intersection"
    items:
      - ref: presslight
        after: [intellilight]
      - ref: colight
        after: [presslight]
      - ref: mplight
        after: [colight]
      - ref: ma2c-traffic
        after: [ppo]
      - ref: libsignal
        after: [mplight, cityflow]
      - ref: llmlight
        after: [colight]
      - ref: coslight
        after: [colight]
      - ref: la-light
        after: [llmlight]
      - ref: cooperative-grid-signal
        after: [ma2c-traffic]
  - id: fleet
    label: "Điều phối Đội xe (Ride-hailing)"
    labelEn: "Fleet Dispatch (Ride-hailing)"
    items:
      - ref: fleet-management
        after: [ppo]
      - ref: ridesharing-survey
        after: [dqn]
      - ref: mean-field-dispatch
        after: [fleet-management]
      - ref: bike-repositioning
        after: [mean-field-dispatch]
      - ref: didi-dispatching
        after: [fleet-management]
      - ref: coride
        after: [fleet-management]
      - ref: kl-order-dispatching
        after: [mean-field-dispatch]
  - id: mixed-autonomy
    label: "Giao thông Hỗn hợp (người + xe tự lái)"
    labelEn: "Mixed Autonomy (humans + AVs)"
    items:
      - ref: flow-mixed-autonomy
        after: [ppo]
      - ref: stop-and-go-waves
        after: [flow-mixed-autonomy]
      - ref: onramp-merging-marl
        after: [flow-mixed-autonomy]
      - ref: circles-megavandertest
        after: [stop-and-go-waves]
---

Điều khiển đèn giao thông là bài toán **multi-agent** điển hình: mỗi giao lộ là một
agent, phối hợp để giảm tắc nghẽn toàn mạng. RL vượt rule-based cố định vì thích
nghi theo lưu lượng thực. Vì không thử-sai trên đường thật, mảng này dựa nặng vào
**simulator** — **CityFlow** (nhanh hơn SUMO ~20×) là nền.

Lineage signal control rõ ràng (nhóm Wei/Zheng, Penn State):

- **IntelliLight** (Wei 2018): DRL cho MỘT giao lộ, học từ dữ liệu thật, mở màn dòng.
- **PressLight** (Wei 2019): nhúng lý thuyết **max-pressure** vào reward → phối hợp
  đa giao lộ có cơ sở giao thông học.
- **CoLight** (Wei 2019): **graph attention** cho phối hợp network-level (hàng trăm
  đèn) — agent học chú ý tới giao lộ lân cận nào.
- **MPLight** (Chen 2020): scalable tới hàng nghìn đèn (thử nghiệm Manhattan).

Ngoài đèn tín hiệu: **điều phối đội xe** ride-hailing (**Fleet Management**, Lin 2018)
— phân bổ xe theo cung-cầu bằng multi-agent RL.

**Mở rộng (12/2026)**: thêm tầng **Giao thông Hỗn hợp**: chỉ cần một tỉ lệ nhỏ xe tự lái là cải thiện được cả dòng xe (**Flow**, **Stop-and-Go Waves**). **LibSignal** giúp so sánh công bằng các thuật toán đèn tín hiệu.

**Mở rộng thêm**: **AttendLight** và **MetaLight** hướng tới một policy cho mọi giao lộ; **CIRCLES** đưa ý tưởng dập sóng dừng-chạy ra cao tốc thật với 100 xe.

> **Prerequisite**: DQN, PPO từ [Core-RL graph](/research); khái niệm multi-agent
> (QMIX) hữu ích cho phần phối hợp. *4 paper đã verified; IntelliLight/PressLight/
> MPLight mô tả từ kiến thức (paper KDD/AAAI, không trên arXiv).*
