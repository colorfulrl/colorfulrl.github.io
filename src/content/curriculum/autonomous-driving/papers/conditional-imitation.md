---
title: "End-to-end Driving via Conditional Imitation Learning"
authors: ["Felipe Codevilla", "Matthias Müller", "Antonio López", "Vladlen Koltun", "Alexey Dosovitskiy"]
year: 2018
venue: "ICRA 2018"
arxiv: "https://arxiv.org/abs/1710.02410"
abstract: "Deep networks trained on demonstrations of human driving have learned to follow roads and avoid obstacles. However, driving policies trained via imitation learning cannot be controlled at test time. A vehicle trained end-to-end to imitate an expert cannot be guided to take a specific turn at an upcoming intersection. This limits the utility of such systems. We propose to condition imitation learning on high-level command input. At test time, the learned driving policy functions as a chauffeur that handles sensorimotor coordination but continues to respond to navigational commands. We evaluate different architectures for conditional imitation learning in vision-based driving. We conduct experiments in realistic three-dimensional simulations of urban driving and on a 1/5 scale robotic truck that is trained to drive in a residential area. Both systems drive based on visual input yet remain responsive to high-level navigational commands. The supplementary video can be viewed at https://youtu.be/cFtnflNe5fM"
graphLabel: "Conditional IL"
graphDescription: "Codevilla et al. (2018, ICRA). Policy bắt chước thuần không điều khiển được lúc chạy (rẽ trái hay phải?). Bài này điều kiện hóa policy theo lệnh điều hướng cấp cao, nên xe vừa tự lái vừa nghe lệnh. Thử trên mô phỏng đô thị và xe tải tỉ lệ 1/5."
draft: false
---
