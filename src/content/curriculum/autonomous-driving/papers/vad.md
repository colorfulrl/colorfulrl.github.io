---
title: "VAD: Vectorized Scene Representation for Efficient Autonomous Driving"
authors: ["Bo Jiang", "Shaoyu Chen", "Qing Xu", "Bencheng Liao", "Jiajie Chen", "Helong Zhou", "Qian Zhang", "Wenyu Liu", "Chang Huang", "Xinggang Wang"]
year: 2023
venue: "ICCV 2023"
arxiv: "https://arxiv.org/abs/2303.12077"
abstract: "Autonomous driving requires a comprehensive understanding of the surrounding environment for reliable trajectory planning. Previous works rely on dense rasterized scene representation (e.g., agent occupancy and semantic map) to perform planning, which is computationally intensive and misses the instance-level structure information. In this paper, we propose VAD, an end-to-end vectorized paradigm for autonomous driving, which models the driving scene as a fully vectorized representation. The proposed vectorized paradigm has two significant advantages. On one hand, VAD exploits the vectorized agent motion and map elements as explicit instance-level planning constraints which effectively improves planning safety. On the other hand, VAD runs much faster than previous end-to-end planning methods by getting rid of computation-intensive rasterized representation and hand-designed post-processing steps. VAD achieves state-of-the-art end-to-end planning performance on the nuScenes dataset, outperforming the previous best method by a large margin. Our base model, VAD-Base, greatly reduces the average collision rate by 29.0% and runs 2.5x faster. Besides, a lightweight variant, VAD-Tiny, greatly improves the inference speed (up to 9.3x) while achieving comparable planning performance. We believe the excellent performance and the high efficiency of VAD are critical for the real-world deployment of an autonomous driving system. Code and models are available at https://github.com/hustvl/VAD for facilitating future research."
graphLabel: "VAD"
graphDescription: "Jiang et al. (2023, ICCV). Biểu diễn cảnh bằng vector thay cho bản đồ raster dày đặc, dùng làm ràng buộc trực tiếp cho planning. Bản nhỏ VAD-Tiny nhanh hơn tới 9,3 lần mà chất lượng tương đương."
draft: false
---
