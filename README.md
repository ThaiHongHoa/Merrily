# Merrily

Ứng dụng gửi thiệp Giáng sinh và Năm mới cho bạn bè trên Arc Testnet. Người gửi có thể kèm quà USDC để bạn bè nhận về ví, và người nhận (hoặc bất kỳ ai) có thể boa lại USDC cho người gửi.

Built with [Arc Studio](https://studio.arc.io)

## Tính năng

- 12 mẫu thiệp có hình minh họa: tuyết, cây thông, ông già Noel, tuần lộc, ngôi nhà, gia đình, cà phê, pháo hoa, giao thừa, người tuyết, hộp quà, đêm sao.
- Hai ngôn ngữ (Tiếng Việt và English), đổi bằng nút VI / EN ở đầu trang. Lựa chọn được nhớ cho lần sau.
- Viết lời chúc, kèm quà USDC tùy chọn.
- Liên kết riêng cho từng thiệp để chia sẻ với bạn bè.
- Hộp thư: xem thiệp nhận được và nhận quà chỉ với một lần xác nhận.
- Đã gửi: theo dõi quà đã được nhận chưa và tổng tiền boa nhận được.
- Boa USDC cho người gửi thiệp.
- Quà không ai nhận sau 30 ngày có thể thu hồi về ví người gửi.

## Công nghệ

React, Vite, TypeScript, Tailwind CSS, wagmi, viem, ConnectKit. Hợp đồng Solidity (Foundry) trong `contracts/`.

## Phát triển

Yêu cầu: bun, Foundry (chỉ khi build hoặc test hợp đồng).

```bash
bun install
bun run dev
```

Các lệnh khác: `bun run check` (lint và typecheck), `bun run contracts:build`, `bun run contracts:test`.

### Biến môi trường

- `VITE_GREETING_CARDS_ADDRESS`: địa chỉ hợp đồng thiệp đã triển khai trên Arc Testnet.
