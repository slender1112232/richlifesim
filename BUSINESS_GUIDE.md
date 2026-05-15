# Business Empire: Cẩm Nang Quản Trị
## Rich Life Simulator - Hệ Thống Kinh Doanh Thực Tế

Tài liệu này mô tả hệ thống **Kinh doanh (Business)** sau rebalance thực tế. Game vẫn trả tiền theo giây để người chơi thấy dòng tiền ngay, nhưng số liệu đã được hạ khỏi hướng fantasy: vốn khởi điểm chỉ `$500`, business đầu tiên là micro shop, ROI chậm hơn, và chain không còn tạo các con số vô lý.

---

## 1. Các chỉ số tài chính cốt lõi

| Chỉ số | Ý nghĩa |
| :--- | :--- |
| **Gross Income** | Tổng thu nhập business tạo ra mỗi giây trước khi xét thuế hiển thị. |
| **Business Tax** | Thuế được tính theo bracket dựa trên tổng profit business hiện tại. Tax được trừ khỏi cash tick và khỏi ROI earnings. |
| **Capitalization** | Tổng vốn hóa của business, gồm chi phí mở ban đầu và chi phí đã bỏ ra để nâng cấp. |
| **Earnings All Time** | Tổng doanh thu vận hành sau thuế mà business đã tạo ra từ lúc được mở. |
| **Break-even** | Business được xem là hoàn vốn khi `Earnings All Time >= Capitalization`. |
| **Liquidation** | Khi bán business, bạn nhận lại **70% capitalization**. |
| **Archive** | Level 10 business có thể được archive để đưa vào inventory làm nguyên liệu merge. Business đã archive không còn tạo income. |
| **Net Worth** | Tài sản ròng tính cash, portfolio và **70% liquidation value** của active businesses, trừ debt. |

---

## 2. Business base income

Người chơi bắt đầu với `$500`, nên Local Shop được hạ xuống `$400` để có thể mở business nhỏ ngay từ đầu.

| Business | Opening Cost | Base Income |
| :--- | :--- | :--- |
| Shop / Local Shop | `$400` | `$10/s` |
| Taxi company | `$2,500` | `$25/s` |
| Shipping company | `$15K` | `$90/s` |
| Factory | `$80K` | `$250/s` |
| Construction Company | `$200K` | `$600/s` |
| Car dealership | `$500K` | `$1,200/s` |
| IT company | `$1M` | `$2,500/s` |
| Bank | `$20M` | `$10K/s` |
| Small chain of shops | `$50K` + merge materials | `$800/s` |
| Large chain of shops | `$5M` + merge materials | `$50K/s` |

---

## 3. Tier và merge path

| Tier | Business | Điều kiện mở | Income Level 1 | Income Level 10 |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Shop / Local Shop | Trả `$400` tiền mở | `$10/s` | `$220/s` |
| 2 | Small chain of shops | 3 Local Shop Level 10 đã archive + `$50K` | `$800/s` | `$14.4K/s` |
| 3 | Large chain of shops | 3 Small Chain Level 10 đã archive + `$5M` | `$50K/s` | `$750K/s` |

### Merge thực tế

Khi merge 3 Local Shop Level 10:

- 1 Local Shop Level 10 tạo `$220/s`.
- 3 Local Shop Level 10 tạo tổng cộng `$660/s`.
- 1 Small Chain Level 1 tạo `$800/s`.
- Small Chain Level 1 mạnh hơn khoảng **1.21x** so với tổng 3 Local Shop đã dùng làm nguyên liệu.

Khi merge 3 Small Chain Level 10:

- 1 Small Chain Level 10 tạo `$14.4K/s`.
- 3 Small Chain Level 10 tạo tổng cộng `$43.2K/s`.
- 1 Large Chain Level 1 tạo `$50K/s`.
- Large Chain Level 1 mạnh hơn khoảng **1.16x** so với tổng 3 Small Chain đã dùng làm nguyên liệu.

---

## 4. Local Shop upgrade stages

| Cấp | Danh hiệu | Income Mult | Cost Mult | Income | Upgrade Cost |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Street Stall | 1.0x | - | `$10/s` | - |
| 2 | Corner Shop | 1.4x | 1.0x | `$14/s` | `$400` |
| 3 | Community Mart | 2.0x | 2.5x | `$20/s` | `$1,000` |
| 4 | Standard Mini Mart | 3.0x | 6.0x | `$30/s` | `$2,400` |
| 5 | Premium Boutique | 4.5x | 14.0x | `$45/s` | `$5,600` |
| 6 | Superette | 6.5x | 32.0x | `$65/s` | `$12.8K` |
| 7 | Flagship Store | 9.0x | 75.0x | `$90/s` | `$30K` |
| 8 | Regional Hub | 12.0x | 170.0x | `$120/s` | `$68K` |
| 9 | Metropolitan Mart | 16.0x | 380.0x | `$160/s` | `$152K` |
| 10 | Empire Hypermarket | 22.0x | 850.0x | `$220/s` | `$340K` |

Curve mới cố tình làm upgrade cấp cao đắt hơn tốc độ tăng income. Bạn vẫn có tiền theo giây, nhưng để scale lớn cần vốn đáng kể và thời gian hoàn vốn rõ ràng.

---

## 5. Chain upgrade scale

| Chain | Level 1 | Level 10 | Ghi chú |
| :--- | :--- | :--- | :--- |
| Small Chain | `$800/s` | `$14.4K/s` | Tăng trưởng mạnh nhưng vẫn trong phạm vi doanh nghiệp vừa/lớn. |
| Large Chain | `$50K/s` | `$750K/s` | Rất mạnh, nhưng không còn tạo thu nhập 15-20 chữ số mỗi giây. |

---

## 6. Tax brackets

Tax formula không đổi:

| Profit business | Tax rate |
| :--- | :--- |
| `<= $0/s` | `0%` |
| `< $5,000/s` | `5%` |
| `< $50,000/s` | `15%` |
| `>= $50,000/s` | `30%` |

Tax được trừ khỏi cash tăng theo giây. ROI trong Management cũng dùng earnings sau thuế để khớp với tiền thật người chơi nhận được.

---

## 7. Management ROI

Màn hình **Management** có card **Break-even** để cho biết business đã hoàn vốn vận hành chưa:

- **Profitable:** `earningsAllTime` sau thuế đã lớn hơn hoặc bằng `capitalization`.
- **Not yet:** business vẫn cần thêm doanh thu để bù đủ vốn mở shop và vốn nâng cấp.
- **Profit / To break even:** hiển thị số tiền đã lời hoặc còn thiếu để hoàn vốn.
- **Earned / Invested:** so sánh doanh thu tích lũy với tổng vốn đã bỏ vào business.
- **ETA:** ước tính thời gian còn lại để hoàn vốn theo revenue/second sau thuế hiện tại. Khi đã hoàn vốn, card hiển thị `Paid back`.

Nâng cấp business làm `capitalization` tăng thêm, nên một shop đã hoàn vốn có thể quay lại trạng thái **Not yet** nếu chi phí nâng cấp mới lớn hơn phần profit tích lũy.

---

## 8. Ghi chú quan trọng

- UI rút gọn số lớn theo K/M/B/T để tránh chuỗi tiền quá dài.
- Bán business trả lại **70% capitalization**.
- Upgrade cost được tính từ opening cost nhân với `costMult` của cấp tiếp theo.
- `incomePerHour` trong code hiện đang được UI/game loop dùng như income mỗi giây.
- ROI trong Management là hoàn vốn vận hành sau thuế, không tính tiền bán lại 70%.
