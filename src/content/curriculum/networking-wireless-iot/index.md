---
domain: "Networking, Wireless & IoT"
description: "Lộ trình RL cho mạng/hệ thống: điều khiển trực tuyến dưới bất định. Từ survey, qua congestion control, adaptive streaming & resource scheduling (Pensieve, DeepRM), tới cấp phát tài nguyên không dây và biên IoT."
descriptionEn: "An RL-for-networking/systems path: online control under uncertainty. From a survey, through congestion control, adaptive streaming & resource scheduling (Pensieve, DeepRM), to wireless resource allocation and IoT edge."
order: 10
draft: false
stages:
  - id: survey
    label: "Survey & Nền tảng"
    labelEn: "Survey & Foundations"
    items:
      - ref: dqn
      - ref: ppo
      - ref: a3c
      - ref: luong-survey
        after: [dqn]
      - ref: learned-routing
        after: [luong-survey]
      - ref: experience-driven-networking
        after: [ppo]
      - ref: ns3-gym
        after: [dqn]
  - id: congestion
    label: "Điều khiển Nghẽn (Transport)"
    labelEn: "Congestion Control (Transport)"
    items:
      - ref: aurora-congestion
        after: [ppo]
      - ref: mvfst-rl
        after: [aurora-congestion]
      - ref: orca-congestion
        after: [aurora-congestion]
      - ref: datacenter-cc
        after: [aurora-congestion]
      - ref: qtcp
        after: [aurora-congestion]
  - id: systems
    label: "Streaming & Lập lịch Tài nguyên"
    labelEn: "Streaming & Resource Scheduling"
    items:
      - ref: pensieve
        after: [a3c]
      - ref: deeprm
        after: [a3c]
      - ref: decima
        after: [deeprm]
      - ref: puffer
        after: [pensieve]
      - ref: genet
        after: [pensieve, aurora-congestion]
  - id: wireless
    label: "Cấp phát Tài nguyên Không dây"
    labelEn: "Wireless Resource Allocation"
    items:
      - ref: wireless-resource-allocation
        after: [dqn]
      - ref: dynamic-multichannel
        after: [dqn]
      - ref: multiuser-spectrum
        after: [dynamic-multichannel]
      - ref: power-allocation-marl
        after: [dqn]
      - ref: v2v-resource
        after: [dqn]
      - ref: vehicular-spectrum-marl
        after: [v2v-resource, multiuser-spectrum]
      - ref: ris-drl
        after: [ppo]
      - ref: uav-interference
        after: [dqn]
      - ref: network-slicing-drl
        after: [dqn]
      - ref: uav-data-collection
        after: [uav-interference]
  - id: edge-iot
    label: "Biên & IoT Offloading"
    labelEn: "Edge & IoT Offloading"
    items:
      - ref: edge-offloading
        after: [ppo]
      - ref: droo-offloading
        after: [dqn]
      - ref: vec-offloading
        after: [dqn]
      - ref: drl-caching
        after: [dqn]
      - ref: in-edge-ai
        after: [droo-offloading]
      - ref: eh-iot-offloading
        after: [edge-offloading]
      - ref: vehicle-edge-offloading
        after: [vec-offloading]
      - ref: meta-rl-offloading
        after: [edge-offloading]
      - ref: mec-task-offloading
        after: [edge-offloading]
      - ref: lyapunov-drl-offloading
        after: [droo-offloading]
      - ref: marl-uav-mec
        after: [edge-offloading]
      - ref: uav-trajectory-mec
        after: [edge-offloading]
      - ref: uav-mec-marl-offloading
        after: [edge-offloading]
---

Mạng và hệ thống là bài toán **điều khiển trực tuyến dưới bất định**: lưu lượng và
điều kiện mạng thay đổi liên tục, mô hình giải tích khó — RL học policy bắt được
mẫu phức tạp từ dữ liệu. Nhóm MIT (Mao, Alizadeh) khởi xướng phần lớn dòng
"systems + RL".

Năm nhánh:

- **Congestion Control**: điều tiết tốc độ gửi để dùng hết băng thông mà không gây
  nghẽn — **Aurora** (Jay 2019) đóng khung thành RL, nêu thách thức thật: fairness,
  safety, generalization.
- **Adaptive Streaming (ABR)**: **Pensieve** (Mao 2017) dùng A3C chọn bitrate video
  theo throughput/buffer quá khứ, học từ mô phỏng, vượt heuristic thủ công.
- **Lập lịch Tài nguyên**: **DeepRM** (Mao 2016) đóng gói job lên cụm tài nguyên đa
  chiều như bài toán RL (reward = -slowdown). Mốc systems-RL đầu tiên.
- **Cấp phát Không dây**: phổ/công suất/băng thông, dynamic channel access.
- **Biên & IoT**: offloading tính toán từ thiết bị IoT lên edge/cloud, điều phối UAV.

**Mở rộng (12/2026)**: **Decima** kế tục DeepRM, **Puffer** kiểm chứng Pensieve trên người dùng thật; nhánh không dây và biên nay có paper cụ thể (**Multichannel DQN**, **Power Allocation**, **DROO**). Hai mục "paper đại diện" vẫn giữ nguyên chờ Khoa chọn.

**Mở rộng thêm**: **Orca** kết hợp cổ điển với RL, **Genet** đưa curriculum vào mạng, và nhánh không dây thêm **V2V**, **RIS**, **UAV**. Muốn tự thử thì bắt đầu với **ns3-gym**.

> **Prerequisite**: DQN, PPO, A3C từ [Core-RL graph](/research). *Aurora + Luong
> survey đã verified; Pensieve/DeepRM mô tả từ kiến thức (không trên arXiv); 2 nhánh
> wireless/edge đang stub — metadata chờ Khoa cung cấp survey.*
