---
title: "End-to-End Urban Driving by Imitating a Reinforcement Learning Coach"
authors: ["Zhejun Zhang", "Alexander Liniger", "Dengxin Dai", "Fisher Yu", "Luc Van Gool"]
year: 2021
venue: "ICCV 2021"
arxiv: "https://arxiv.org/abs/2108.08265"
abstract: "End-to-end approaches to autonomous driving commonly rely on expert demonstrations. Although humans are good drivers, they are not good coaches for end-to-end algorithms that demand dense on-policy supervision. On the contrary, automated experts that leverage privileged information can efficiently generate large scale on-policy and off-policy demonstrations. However, existing automated experts for urban driving make heavy use of hand-crafted rules and perform suboptimally even on driving simulators, where ground-truth information is available. To address these issues, we train a reinforcement learning expert that maps bird's-eye view images to continuous low-level actions. While setting a new performance upper-bound on CARLA, our expert is also a better coach that provides informative supervision signals for imitation learning agents to learn from. Supervised by our reinforcement learning coach, a baseline end-to-end agent with monocular camera-input achieves expert-level performance. Our end-to-end agent achieves a 78% success rate while generalizing to a new town and new weather on the NoCrash-dense benchmark and state-of-the-art performance on the challenging public routes of the CARLA LeaderBoard."
graphLabel: "Roach"
graphDescription: "Zhang et al. (2021, ICCV). Train một chuyên gia RL trên ảnh bird's-eye view, rồi dùng nó làm huấn luyện viên cho agent chỉ có camera. Chuyên gia RL cho tín hiệu dạy giàu thông tin hơn luật viết tay của CARLA."
draft: false
---
