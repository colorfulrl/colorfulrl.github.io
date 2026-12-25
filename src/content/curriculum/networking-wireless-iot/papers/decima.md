---
title: "Learning Scheduling Algorithms for Data Processing Clusters"
authors: ["Hongzi Mao", "Malte Schwarzkopf", "Shaileshh Bojja Venkatakrishnan", "Zili Meng", "Mohammad Alizadeh"]
year: 2019
venue: "SIGCOMM 2019"
arxiv: "https://arxiv.org/abs/1810.01963"
abstract: "Efficiently scheduling data processing jobs on distributed compute clusters requires complex algorithms. Current systems, however, use simple generalized heuristics and ignore workload characteristics, since developing and tuning a scheduling policy for each workload is infeasible. In this paper, we show that modern machine learning techniques can generate highly-efficient policies automatically. Decima uses reinforcement learning (RL) and neural networks to learn workload-specific scheduling algorithms without any human instruction beyond a high-level objective such as minimizing average job completion time. Off-the-shelf RL techniques, however, cannot handle the complexity and scale of the scheduling problem. To build Decima, we had to develop new representations for jobs' dependency graphs, design scalable RL models, and invent RL training methods for dealing with continuous stochastic job arrivals. Our prototype integration with Spark on a 25-node cluster shows that Decima improves the average job completion time over hand-tuned scheduling heuristics by at least 21%, achieving up to 2x improvement during periods of high cluster load."
graphLabel: "Decima"
graphDescription: "Mao et al. (2019, SIGCOMM). Học lập lịch job có đồ thị phụ thuộc cho Spark bằng GNN + RL. Trên cụm 25 node, giảm thời gian hoàn thành trung bình ít nhất 21% so với heuristic tinh chỉnh tay. Bước tiếp theo của DeepRM."
draft: false
---
