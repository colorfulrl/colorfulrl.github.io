---
title: "Isaac Gym: High Performance GPU-Based Physics Simulation For Robot Learning"
authors: ["Viktor Makoviychuk", "Lukasz Wawrzyniak", "Yunrong Guo", "Michelle Lu", "Kier Storey", "Miles Macklin", "David Hoeller", "Nikita Rudin", "Arthur Allshire", "Ankur Handa", "Gavriel State"]
year: 2021
venue: "NeurIPS 2021"
arxiv: "https://arxiv.org/abs/2108.10470"
abstract: "Isaac Gym offers a high performance learning platform to train policies for wide variety of robotics tasks directly on GPU. Both physics simulation and the neural network policy training reside on GPU and communicate by directly passing data from physics buffers to PyTorch tensors without ever going through any CPU bottlenecks. This leads to blazing fast training times for complex robotics tasks on a single GPU with 2-3 orders of magnitude improvements compared to conventional RL training that uses a CPU based simulator and GPU for neural networks. We host the results and videos at https://sites.google.com/view/isaacgym-nvidia and isaac gym can be downloaded at https://developer.nvidia.com/isaac-gym."
graphLabel: "Isaac Gym"
graphDescription: "Makoviychuk et al. (2021, NeurIPS D&B). Vật lý và mạng nơ-ron cùng nằm trên GPU, không phải chuyển dữ liệu qua CPU. Nhanh hơn 2-3 bậc độ lớn, mở đường cho làn sóng train robot song song hàng nghìn môi trường."
draft: false
---
