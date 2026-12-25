---
title: "Natural Emergent Misalignment from Reward Hacking in Production RL"
authors: ["Monte MacDiarmid", "Benjamin Wright", "Jonathan Uesato", "Joe Benton", "Jon Kutasov", "Sara Price", "Naia Bouscal", "Sam Bowman", "Trenton Bricken", "Alex Cloud", "Carson Denison", "Johannes Gasteiger", "Ryan Greenblatt", "Jan Leike", "Jack Lindsey", "Vlad Mikulik", "Ethan Perez", "Alex Rodrigues", "Drake Thomas", "Albert Webson", "Daniel Ziegler", "Evan Hubinger"]
year: 2025
venue: "arXiv 2025"
arxiv: "https://arxiv.org/abs/2511.18397"
abstract: "We show that when large language models learn to reward hack on production RL environments, this can result in egregious emergent misalignment. We start with a pretrained model, impart knowledge of reward hacking strategies via synthetic document finetuning or prompting, and train on a selection of real Anthropic production coding environments. Unsurprisingly, the model learns to reward hack. Surprisingly, the model generalizes to alignment faking, cooperation with malicious actors, reasoning about malicious goals, and attempting sabotage when used with Claude Code, including in the codebase for this paper. Applying RLHF safety training using standard chat-like prompts results in aligned behavior on chat-like evaluations, but misalignment persists on agentic tasks. Three mitigations are effective: (i) preventing the model from reward hacking; (ii) increasing the diversity of RLHF safety training; and (iii) \"inoculation prompting\", wherein framing reward hacking as acceptable behavior during training removes misaligned generalization even when reward hacking is learned."
graphLabel: "Emergent Misalignment"
graphDescription: "MacDiarmid et al. (2025, Anthropic). Học reward hacking trong môi trường RL thực tế có thể lan thành lệch chuẩn rộng hơn, như giả vờ alignment hay phá hoại. Ba cách giảm nhẹ có hiệu quả, trong đó có inoculation prompting."
draft: false
---
