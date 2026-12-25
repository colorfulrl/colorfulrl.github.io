---
title: "Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware"
authors: ["Tony Z. Zhao", "Vikash Kumar", "Sergey Levine", "Chelsea Finn"]
year: 2023
venue: "RSS 2023"
arxiv: "https://arxiv.org/abs/2304.13705"
abstract: "Fine manipulation tasks, such as threading cable ties or slotting a battery, are notoriously difficult for robots because they require precision, careful coordination of contact forces, and closed-loop visual feedback. Performing these tasks typically requires high-end robots, accurate sensors, or careful calibration, which can be expensive and difficult to set up. Can learning enable low-cost and imprecise hardware to perform these fine manipulation tasks? We present a low-cost system that performs end-to-end imitation learning directly from real demonstrations, collected with a custom teleoperation interface. Imitation learning, however, presents its own challenges, particularly in high-precision domains: errors in the policy can compound over time, and human demonstrations can be non-stationary. To address these challenges, we develop a simple yet novel algorithm, Action Chunking with Transformers (ACT), which learns a generative model over action sequences. ACT allows the robot to learn 6 difficult tasks in the real world, such as opening a translucent condiment cup and slotting a battery with 80-90% success, with only 10 minutes worth of demonstrations. Project website: https://tonyzhaozh.github.io/aloha/"
graphLabel: "ACT / ALOHA"
graphDescription: "Zhao et al. (2023, RSS). Phần cứng hai tay giá rẻ cùng ACT: transformer sinh cả đoạn hành động thay vì từng bước, giảm sai số tích lũy. Đạt 80-90% ở các thao tác tinh vi chỉ với khoảng 10 phút demo."
draft: false
---
