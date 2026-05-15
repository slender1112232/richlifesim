# Clicker Strategy Guide: Kiếm Tiền Thủ Công
## Rich Life Simulator - Tap to Earn Thực Tế

Clicker là nguồn tiền chủ động để hỗ trợ vốn nhỏ, không còn là đường tắt làm giàu vô hạn. Sau rebalance thực tế, người chơi bắt đầu với `$1/click`, upgrade đầu tiên giá `$75`, và chi phí tăng nhanh hơn sức mạnh click.

---

## 1. Các chỉ số cơ bản

| Chỉ số | Ý nghĩa |
| :--- | :--- |
| **Tap Value** | Số tiền nhận được cho mỗi lần click. Giá trị khởi đầu là `$1`. |
| **Tap Level** | Cấp hiện tại của clicker. Code hiện tại không đặt giới hạn cứng cho level. |
| **Upgrade Cost** | Chi phí để nâng từ level hiện tại lên level tiếp theo. Giá khởi đầu là `$75`. |
| **Tap Tier** | Danh hiệu hiển thị theo `TIER_NAMES` trong code. Nếu level vượt danh sách này, UI fallback sang `Elite`. |

---

## 2. Scaling logic

- Khi nâng cấp thành công, `tapLevel` tăng thêm `1`.
- `tapValue` được nhân với `CLICKER_VALUE_MULTIPLIER = 1.45`.
- `upgradeCost` được nhân với `CLICKER_COST_MULTIPLIER = 2.0`.
- Cost tăng nhanh hơn value để clicker hữu dụng đầu game nhưng không vượt business dài hạn.
- Nếu trình duyệt hỗ trợ, game gọi `navigator.vibrate` khi click và khi nâng cấp để tạo haptic feedback.

---

## 3. Tier names và giá trị hiện tại

| Level | Tier Name | Tap Value | Upgrade Cost hiển thị ở level đó |
| :--- | :--- | :--- | :--- |
| 1 | Scavenger | `$1` | `$75` |
| 2 | Odd-Jobber | `$1.45` | `$150` |
| 3 | Gig Worker | `$2.10` | `$300` |
| 4 | Freelancer | `$3.04` | `$600` |
| 5 | Professional | `$4.41` | `$1,200` |
| 6 | Specialist | `$6.39` | `$2,400` |
| 7 | Consultant | `$9.27` | `$4,800` |
| 8 | Expert | `$13.44` | `$9,600` |
| 9 | Executive | `$19.49` | `$19.2K` |
| 10 | Director | `$28.26` | `$38.4K` |
| 11 | Partner | `$40.98` | `$76.8K` |
| 12 | Tycoon | `$59.42` | `$154K` |
| 13 | Magnate | `$86.16` | `$307K` |
| 14 | Titan | `$124.93` | `$614K` |
| 15 | Visionary | `$181.15` | `$1.23M` |
| 16 | Global Power | `$262.67` | `$2.46M` |
| 17 | World Leader | `$380.87` | `$4.92M` |
| 18 | Economic Force | `$552.26` | `$9.83M` |
| 19 | History Maker | `$800.78` | `$19.7M` |
| 20 | Legend | `$1,161.13` | `$39.3M` |

`Upgrade Cost` trong bảng là số đang hiển thị khi bạn ở level đó, tức chi phí để nâng lên level kế tiếp.

---

## 4. Chiến thuật sử dụng

### Early game

Với vốn khởi điểm `$500`, clicker giúp bạn kiếm thêm vốn lẻ hoặc bù tiền thiếu cho upgrade. Tuy nhiên Local Shop giá `$400`, nên business mới là nguồn cashflow chính từ rất sớm.

### Mid game

Clicker vẫn có ích nếu bạn còn click thường xuyên, nhưng cost tăng nhanh. Hãy so sánh mỗi lần nâng clicker với việc mở business mới hoặc nâng cấp shop.

### Late game

Clicker trở thành bonus chủ động. Doanh nghiệp, ROI Management và các quyết định nâng cấp/merge mới là trọng tâm để tăng tài sản.

---

## 5. Ghi chú

- Clicker upgrade là vĩnh viễn trong phiên game hiện tại.
- Clicker không dùng business slot và không bị ảnh hưởng bởi archive, sell, hoặc merge business.
- Code hiện tại không có max level clicker; sau khi vượt danh sách tier, UI dùng tên fallback `Elite`.
