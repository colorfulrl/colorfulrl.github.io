---
title: "ORPO: Monolithic Preference Optimization without Reference Model"
authors: ["Jiwoo Hong", "Noah Lee", "James Thorne"]
year: 2024
venue: "EMNLP 2024"
arxiv: "https://arxiv.org/abs/2403.07691"
abstract: "While recent preference alignment algorithms for language models have demonstrated promising results, supervised fine-tuning (SFT) remains imperative for achieving successful convergence. In this paper, we study the crucial role of SFT within the context of preference alignment, emphasizing that a minor penalty for the disfavored generation style is sufficient for preference-aligned SFT. Building on this foundation, we introduce a straightforward and innovative reference model-free monolithic odds ratio preference optimization algorithm, ORPO, eliminating the necessity for an additional preference alignment phase. We demonstrate, both empirically and theoretically, that the odds ratio is a sensible choice for contrasting favored and disfavored styles during SFT across the diverse sizes from 125M to 7B. Specifically, fine-tuning Phi-2 (2.7B), Llama-2 (7B), and Mistral (7B) with ORPO on the UltraFeedback alone surpasses the performance of state-of-the-art language models with more than 7B and 13B parameters: achieving up to 12.20% on AlpacaEval_2.0 (Figure 1), 66.19% on IFEval (instruction-level loose, Table 6), and 7.32 in MT-Bench (Figure 12). We release code and model checkpoints for Mistral-ORPO-α (7B) and Mistral-ORPO-β (7B)."
graphLabel: "ORPO"
graphDescription: "Hong et al. (2024, EMNLP). Gộp SFT và alignment vào một bước bằng cách thêm hạng phạt tỉ số odds. Không cần reference model nên tiết kiệm bộ nhớ và thời gian."
draft: false
---
