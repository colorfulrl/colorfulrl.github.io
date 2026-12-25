---
title: "GPUDrive: Data-driven, multi-agent driving simulation at 1 million FPS"
authors: ["Saman Kazemkhani", "Aarav Pandya", "Daphne Cornelisse", "Brennan Shacklett", "Eugene Vinitsky"]
year: 2025
venue: "ICLR 2025"
arxiv: "https://arxiv.org/abs/2408.01584"
abstract: "Multi-agent learning algorithms have been successful at generating superhuman planning in various games but have had limited impact on the design of deployed multi-agent planners. A key bottleneck in applying these techniques to multi-agent planning is that they require billions of steps of experience. To enable the study of multi-agent planning at scale, we present GPUDrive. GPUDrive is a GPU-accelerated, multi-agent simulator built on top of the Madrona Game Engine capable of generating over a million simulation steps per second. Observation, reward, and dynamics functions are written directly in C++, allowing users to define complex, heterogeneous agent behaviors that are lowered to high-performance CUDA. Despite these low-level optimizations, GPUDrive is fully accessible through Python, offering a seamless and efficient workflow for multi-agent, closed-loop simulation. Using GPUDrive, we train reinforcement learning agents on the Waymo Open Motion Dataset, achieving efficient goal-reaching in minutes and scaling to thousands of scenarios in hours. We open-source the code and pre-trained agents at https://github.com/Emerge-Lab/gpudrive."
graphLabel: "GPUDrive"
graphDescription: "Kazemkhani et al. (2025, ICLR). Simulator đa tác tử chạy hơn một triệu bước mỗi giây trên GPU. Train agent RL trên Waymo Open Motion đạt đích hiệu quả trong vài phút, mở rộng ra hàng nghìn kịch bản trong vài giờ."
draft: false
---
