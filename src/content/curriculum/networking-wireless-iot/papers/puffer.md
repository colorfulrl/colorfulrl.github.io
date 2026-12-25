---
title: "Learning in situ: a randomized experiment in video streaming"
authors: ["Francis Y. Yan", "Hudson Ayers", "Chenzhi Zhu", "Sadjad Fouladi", "James Hong", "Keyi Zhang", "Philip Levis", "Keith Winstein"]
year: 2020
venue: "NSDI 2020"
arxiv: "https://arxiv.org/abs/1906.01113"
abstract: "We describe the results of a randomized controlled trial of video-streaming algorithms for bitrate selection and network prediction. Over the last eight months, we have streamed 14.2 years of video to 56,000 users across the Internet. Sessions are randomized in blinded fashion among algorithms, and client telemetry is recorded for analysis. We found that in this real-world setting, it is difficult for sophisticated or machine-learned control schemes to outperform a \"simple\" scheme (buffer-based control), notwithstanding good performance in network emulators or simulators. We performed a statistical analysis and found that the variability and heavy-tailed nature of network and algorithm behavior create hurdles for robust learned algorithms in this area. We developed an ABR algorithm that robustly outperforms other schemes in practice, by combining classical control with a learned network predictor, trained with supervised learning in situ on data from the real deployment environment. To support further investigation, we are publishing an archive of traces and results each day, and will open our ongoing study to the community. We welcome other researchers to use this platform to develop and validate new algorithms for bitrate selection, network prediction, and congestion control."
graphLabel: "Puffer / Fugu"
graphDescription: "Yan et al. (2020, NSDI). Thí nghiệm ngẫu nhiên trên người xem thật cho thấy thuật toán học khó bền vững ngoài đời. Cách thắng là điều khiển cổ điển cộng bộ dự đoán học tại chỗ. Bài học về sim-to-real cho Pensieve."
draft: false
---
