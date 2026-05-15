# 📋 MINI-MART — System Design Document (V8)

> Tài liệu tham chiếu đầy đủ cho hệ thống quản lý cửa hàng bán lẻ trong game Freeburg.
> Cập nhật: 2026-05-14 (V8 Redesign)

---

## 0. 🎯 BUSINESS-ONLY GAME VISION

> **LƯU Ý HIỆN TẠI:** Mini-Mart được định hướng là gameplay **quản lý kinh doanh thuần túy**. Giai đoạn này chỉ dùng các hệ thống bán lẻ: nhập hàng, định giá, tồn kho, nhân sự, nhà cung cấp, hợp đồng sỉ và mở rộng cửa hàng.

### Bối cảnh gameplay

Người chơi bắt đầu với $10,000 tiết kiệm, thuê một mặt bằng nhỏ và phát triển thành chuỗi Mini-Mart nhiều ngành hàng. Trọng tâm là quản lý bán lẻ: nhập hàng, định giá, phục vụ khách, thuê nhân viên, chọn nhà cung cấp, hoàn thành đơn hàng lớn và mở rộng cửa hàng.

### Các Phase dự kiến

| Phase | Tên | Mô tả | Status |
|-------|-----|-------|--------|
| 1 | **Cửa hàng đầu tiên** | Thuê mặt bằng, bán Beverages/Groceries, học loop nhập-bán | 🔧 Đang làm |
| 2 | **Tối ưu vận hành** | Staff, pricing, delivery time, supplier tiers, bulk order | ❌ Chưa |
| 3 | **Mở rộng kinh doanh** | Store expansion, contracts, demand theo khu vực | ❌ Chưa |
| 4 | **Chuỗi cửa hàng** | Multi-store, shared balance, mỗi store có demand/stock riêng | ❌ Chưa |

### Nguyên tắc thiết kế

1. **Business clarity trước tiên** — Mỗi hệ thống phải giúp người chơi hiểu rõ tiền đến từ đâu và mất ở đâu.
2. **Quyết định có trade-off** — Rẻ hơn nhưng chậm hơn, nhanh hơn nhưng đắt hơn, lời cao hơn nhưng ít khách hơn.
3. **Ưu tiên tính dự đoán được** — Nếu có rủi ro thì phải rõ nguyên nhân và thuộc business loop.
4. **AFK được nhưng không rỗng** — Auto-sell/auto-restock có thể tồn tại, nhưng người chơi nên có mục tiêu ngắn hạn như contract, milestone, supplier unlock.
5. **Map phục vụ business** — Khu vực khác nhau tạo demand khác nhau, giúp map có ý nghĩa gameplay.

---

## 1. Tổng Quan

Người chơi thuê một căn nhà ($1,000) và biến nó thành **Mini-Mart** đa ngành. Gameplay: **nhập hàng → phục vụ khách → tích XP → level up reputation → mở rộng đế chế**.

**File chính:**
- `index.html` — UI Dashboard
- `src/main.js` — Logic game
- `src/style.css` — Styling

---

## 2. Khởi Tạo Ban Đầu

| Thông số | Giá trị |
|----------|---------|
| Main Wallet ban đầu | $10,000 |
| Store Funds ban đầu | $0 |
| Chi phí thuê nhà | $1,000 |
| Ngành mở khóa sẵn | Beverages (🥤) |
| Max inventory/ngành | 50 (Level 1) |
| Max khách/ngành | 10 (Level 1) |
| Max cashiers | 2 (Level 1) |
| Reputation | Level 1, 0 XP |

### 2.1 Money Model: Main Wallet vs Store Funds

Mini-Mart hiện tách tiền thành 2 ví riêng:

| Ví | Vai trò |
|----|--------|
| **Main Wallet** | Tiền cá nhân/người chơi ở ngoài cửa hàng. Dùng để thuê property ban đầu. |
| **Store Funds** | Quỹ vận hành riêng của Mini-Mart. Dùng cho toàn bộ hoạt động kinh doanh sau khi đã thuê cửa hàng. |

Luồng tiền hiện tại:

- Thuê property ban đầu trừ từ **Main Wallet** vì cửa hàng chưa tồn tại trước khi thuê.
- Người chơi có thể **DEPOSIT** tiền từ Main Wallet vào Store Funds bằng input amount.
- Người chơi có thể **WITHDRAW** tiền từ Store Funds về Main Wallet bằng input amount.
- `ORDER`, unlock product, chạy ads, thuê/upgrade staff, trả lương và expand store đều trừ từ **Store Funds**.
- Doanh thu bán hàng thủ công và auto-sell đều cộng vào **Store Funds**.
- Deposit/withdraw chỉ là chuyển tiền nội bộ, không tính vào `revenue`, `cogs`, `wages` hoặc `sessionProfit`.
- Store Funds không âm. Nếu không đủ tiền trả lương, game chỉ trả tối đa phần Store Funds còn lại và ghi nhận wages theo số thực trả.

---

## 3. Sản Phẩm (15 ngành)

| # | ID | Icon | Rep cần | Store cần | Giá Mở Khóa | `orderCost` (10 món) | `sellPrice` base | Unit Cost |
|---|-----|------|---------|-----------|-------------|---------------------|------------------|-----------|
| 1 | beverages | 🥤 | 1 | 1 | Free | $30 | $8 | $3 |
| 2 | snacks | 🍿 | 1 | 1 | $500 | $40 | $10 | $4 |
| 3 | groceries | 🍞 | 2 | 1 | $2,000 | $50 | $12 | $5 |
| 4 | household | 🧹 | 3 | 2 | $5,000 | $80 | $18 | $8 |
| 5 | dairy | 🧀 | 3 | 2 | $6,000 | $90 | $20 | $9 |
| 6 | personal_care | 🧴 | 4 | 2 | $9,000 | $120 | $28 | $12 |
| 7 | frozen_food | 🧊 | 5 | 3 | $15,000 | $180 | $40 | $18 |
| 8 | electronics | 📱 | 5 | 3 | $18,000 | $220 | $50 | $22 |
| 9 | pet_supplies | 🐾 | 6 | 3 | $24,000 | $260 | $60 | $26 |
| 10 | pharmacy | 💊 | 7 | 4 | $40,000 | $420 | $95 | $42 |
| 11 | apparel | 👕 | 7 | 4 | $50,000 | $520 | $120 | $52 |
| 12 | toys | 🧸 | 8 | 4 | $70,000 | $700 | $160 | $70 |
| 13 | jewelry | 💎 | 9 | 4 | $100,000 | $1,000 | $240 | $100 |
| 14 | home_appliances | 🧺 | 9 | 5 | $180,000 | $1,600 | $380 | $160 |
| 15 | luxury | 🏎️ | 10 | 5 | $300,000 | $2,500 | $650 | $250 |

**Giá bán thực = `sellPrice × 2`**

Pricing Strategy đã bị loại bỏ khỏi MVP. Giá bán cố định theo mức Normal cũ để giữ nhịp kinh tế quen thuộc.

---

## 5. Reputation System (XP → Level)

| Level | XP cần | Khách/wave | Demand Bonus | Lợi ích chính |
|-------|--------|------------|--------------|--------------|
| 1 | 0 | 1 | ×1.00 | Kiosk, Beverages, Snacks, Flyers |
| 2 | 120 | 1 | ×1.08 | Groceries |
| 3 | 300 | 2 | ×1.15 | Household, Dairy, Social Ads, Convenience Store |
| 4 | 650 | 2 | ×1.25 | Personal Care, Train Regular |
| 5 | 1,200 | 3 | ×1.35 | Frozen Food, Electronics, Promoter, Mini-Mart |
| 6 | 2,000 | 3 | ×1.50 | Pet Supplies, Radio Spot |
| 7 | 3,200 | 4 | ×1.70 | Pharmacy, Apparel, Manager, Supermarket |
| 8 | 5,000 | 5 | ×1.90 | Toys, Train Expert, Manager Lv2 |
| 9 | 7,500 | 6 | ×2.15 | Jewelry, Home Appliances eligibility |
| 10 | 11,000 | 7 | ×2.50 | Luxury Goods, Mega Mall, Manager Lv3, max reputation |

**Cách tăng XP:**
- Mỗi lần SERVE (thủ công hoặc auto) → +1 XP
- Marketing channels đang active → tăng XP dần theo ngân sách đã burn

**Spawn formula:**
```
baseDelay = 5000ms
effectiveDelay = max(100ms, baseDelay / totalDemandMultiplier)
totalDemandMultiplier = marketingDemandMultiplier × repDemandBonus
```

Reputation bar hiển thị cả `Base Demand`, `Ads Demand`, `Total Demand`, thời gian spawn wave ước tính, và `Ads XP/s` khi có marketing budget đang chạy. UI phải dùng cùng công thức với spawn loop, không chỉ hiển thị riêng demand của reputation level.

Mỗi wave spawn `spawnBatch` khách, chọn ngành theo demand weight trong các ngành đã mở.
*(Ngành nào có Promoter sẽ được nhân thêm tỷ lệ hút khách riêng để thu hút khách từ các ngành khác)*

### 5.1 Reputation Gates

Reputation là điều kiện mở khóa business, không phải tiền tệ tiêu hao. Mọi chi phí vẫn dùng **Store Funds**.
Product unlock cần đồng thời đủ **Reputation**, đủ **Store Level**, và đủ **Store Funds**.

| Hệ thống | Rep requirement | Store requirement |
|----------|-----------------|-------------------|
| Beverages | Rep 1 | Store Lv1 |
| Snacks | Rep 1 | Store Lv1 |
| Groceries | Rep 2 | Store Lv1 |
| Household | Rep 3 | Store Lv2 |
| Dairy | Rep 3 | Store Lv2 |
| Personal Care | Rep 4 | Store Lv2 |
| Frozen Food | Rep 5 | Store Lv3 |
| Electronics | Rep 5 | Store Lv3 |
| Pet Supplies | Rep 6 | Store Lv3 |
| Pharmacy | Rep 7 | Store Lv4 |
| Apparel | Rep 7 | Store Lv4 |
| Toys | Rep 8 | Store Lv4 |
| Jewelry | Rep 9 | Store Lv4 |
| Home Appliances | Rep 9 | Store Lv5 |
| Luxury Goods | Rep 10 | Store Lv5 |
| Flyers | Rep 1 | Store Lv1 |
| Social Ads | Rep 3 | Store Lv2 |
| Radio Spot | Rep 6 | Store Lv3 |
| Hire Cashier | Rep 1 | Store Lv1 |
| Hire Stocker | Rep 3 | Store Lv2 |
| Hire Promoter | Rep 5 | Store Lv3 |
| Hire Manager | Rep 7 | Store Lv4 |
| Manager Lv2 | Rep 8 | Store Lv4 |
| Manager Lv3 | Rep 10 | Store Lv5 |
| Train Regular (Mọi nhân viên) | Rep 4 | Store Lv2 |
| Train Expert (Mọi nhân viên) | Rep 8 | Store Lv4 |

### 5.2 Marketing Channels

Marketing hiện là hệ thống đa kênh dùng **Store Funds**. Người chơi nhập amount để nạp ngân sách vào từng kênh. Ngân sách tự burn theo giây; khi budget còn, kênh đó tăng demand và tạo reputation dần.

| Channel | Mở khóa | Burn Rate | Demand Bonus | Reputation | Vai trò |
|---------|---------|-----------|--------------|------------|--------|
| Flyers | Rep 1 + Store Lv1 | $1/s | +35% | +0.01 XP/s | Rẻ, phù hợp early game |
| Social Ads | Rep 3 + Store Lv2 | $3/s | +90% | +0.036 XP/s | ROI tốt khi đã có Stocker |
| Radio Spot | Rep 6 + Store Lv3 | $8/s | +180% | +0.128 XP/s | Đẩy traffic mạnh ở midgame |

Rules:

- Funding channel trừ tiền ngay từ **Store Funds**.
- Funding được ghi nhận ngay vào `session.marketing`.
- Budget marketing không được rút lại trong V1.
- Reputation tăng theo số tiền thực sự đã burn mỗi giây, không tăng ngay khi nạp.
- Marketing channel cần đủ cả **Reputation** và **Store Level**.
- Demand bonus cộng dồn theo channel active: `1 + sum(activeChannel.demandBonus)`.

---

## 6. Hệ Thống Nhân Sự (Staff Management)

Nhân sự không còn gán cứng vào từng ngành. Số lượng nhân viên tối đa bị giới hạn bởi **Store Level**. Cửa hàng càng lớn, càng có nhiều slot nhân sự (Max 12 slots ở Mega Mall). 

### 6.1 Các Vai Trò (Roles)

| Role | Mở khóa | Chức năng | Chỉ số chính |
|------|---------|-----------|--------------|
| **Cashier** | Rep 1 + Store Lv1 | Phục vụ khách (SERVE) tự động cho **toàn bộ** cửa hàng. | `Serve Speed` (khách/giây) |
| **Stocker** | Rep 3 + Store Lv2 | Tự động đặt hàng (ORDER) khi stock của một ngành ≤ 20%. | `Restock Throughput` (số order tự động mỗi tick) |
| **Promoter** | Rep 5 + Store Lv3 | Đứng tại 1 ngành cụ thể. Nhân demand weight để ngành đó hút khách nhiều hơn. | `Demand Weight` (Multiplier) |
| **Manager** | Rep 7 + Store Lv4 | Quản lý chung (Tối đa 1, không chiếm staff slot thường). Tự động hóa vận hành shop theo level. | `Automation`, `Speed Buff`, `Wage Discount` |

### 6.2 Chi Phí Thuê Mới (Hire Cost)

Chi phí thuê nhân viên tăng dần theo số lượng slot đã lấp đầy (không phân biệt Role):

| Slot # | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|--------|---|---|---|---|---|---|---|---|---|----|----|----|
| Cost | $500 | $1k | $2k | $4k | $8k | $12k | $18k | $25k | $35k | $50k | $75k | $100k |

### 6.3 Đào Tạo & Tiền Lương (Training & Wages)

Mỗi nhân viên (trừ Manager) có thể được nâng cấp (Train) để tăng hiệu suất. Lương được trả mỗi `5s` trong game.

| Level | Rank | Mở khóa | Hiệu suất (Speed/Capacity/Bonus) | Lương/5s | Phí Nâng cấp |
|-------|---------|---------|----------------------------------|----------|--------------|
| 1 | Trainee | Rep 1 + Store Lv1 | 1x base | $15 | — |
| 2 | Regular | Rep 4 + Store Lv2 | 2.5x base | $40 | $2,000 |
| 3 | Expert | Rep 8 + Store Lv4 | 6x base | $100 | $10,000 |

*Lưu ý: Mức lương Expert rất cao ($100/5s = $20/s) để tạo áp lực cân bằng kinh tế.*

### 6.4 Manager Automation

Manager là nhân sự đặc biệt, không chiếm staff slot thường. Manager dùng **Store Funds** để hire/upgrade và tự động vận hành shop core, nhưng không tự unlock product, expand store, deposit hoặc withdraw.

Manager luôn giữ reserve trước khi tự chi tiền:

```
reserve = (storeLevel × 1000) + (totalWage × 3)
```

| Level | Rank | Mở khóa | Cost | Automation |
|-------|------|---------|------|------------|
| 1 | Shift Supervisor | Rep 7 + Store Lv4 | $50,000 | Auto-serve 1/s, auto-order 1/s, +20% staff speed, -10% wages |
| 2 | Operations Manager | Rep 8 + Store Lv4 | $100,000 | Auto-serve 3/s, auto-order 2/s, auto-assign Promoter, auto-fund best ads, +35% staff speed, -15% wages |
| 3 | General Manager | Rep 10 + Store Lv5 | $250,000 | Auto-serve 6/s, auto-order 3/s, auto-train staff, auto-hire staff, maintain ads aggressively, +60% staff speed, -25% wages |

---

## 7. Expand Store (Multi-Level)

| Level | Tên cửa hàng | Cost | Rep cần | maxInventory | maxCustomers | maxStaff |
|-------|--------------|------|---------|--------------|--------------|----------|
| 1 | Kiosk | — | 1 | 50 | 10 | 2 |
| 2 | Convenience Store | $5,000 | 3 | 150 | 30 | 3 |
| 3 | Mini-Mart | $25,000 | 5 | 400 | 80 | 5 |
| 4 | Supermarket | $100,000 | 7 | 1,000 | 200 | 8 |
| 5 | Mega Mall | $500,000 | 10 | 3,000 | 500 | 12 |

Mega Mall là mốc cuối của store progression, nên yêu cầu **Rep 10** thay vì mở cùng lúc với Luxury ở Rep 9.

Product distribution theo store level:

- **Store Lv1 Kiosk:** Beverages, Snacks, Groceries.
- **Store Lv2 Convenience Store:** Household, Dairy, Personal Care.
- **Store Lv3 Mini-Mart:** Frozen Food, Electronics, Pet Supplies.
- **Store Lv4 Supermarket:** Pharmacy, Apparel, Toys, Jewelry.
- **Store Lv5 Mega Mall:** Home Appliances, Luxury Goods.

---

## 8. Economy Loop (1s interval)

```
1. Marketing channels burn budget nếu còn active, tạo reputation theo budget đã burn
2. wageTick++ → mỗi 5 tick: trả lương (tính theo tổng lương tất cả nhân viên)
3. Manager automation: auto-serve, auto-order, auto-assign, auto-fund ads, auto-train/hire tùy level
4. Stocker restock: quét các ngành có stock ≤ 20%, tự động ORDER theo Restock Throughput
5. Cashier sell: tính tổng Serve Speed của mọi Cashier. Lấy tổng Speed đi phục vụ ngẫu nhiên (hoặc ưu tiên ngành đông khách) trên toàn cửa hàng
6. Update UI nếu có thay đổi
```

Money source trong loop:

- Wages trừ từ **Store Funds**, không trừ Main Wallet.
- Funding marketing channels trừ từ **Store Funds** và ghi vào `session.marketing`.
- Manager auto-fund marketing, auto-restock, auto-train và auto-hire đều trừ từ **Store Funds** sau khi giữ reserve.
- Stocker auto-restock trừ `orderCost` từ **Store Funds**.
- Cashier auto-sell cộng doanh thu vào **Store Funds**.
- Nếu Store Funds không đủ để restock, Stocker bỏ qua order đó.
- Nếu Store Funds không đủ trả full wages, chỉ trả phần còn lại và ghi nhận `session.wages` bằng số đã trả thực tế.

---

## 9. Session Profit Tracking

```js
session = { revenue: 0, cogs: 0, wages: 0, marketing: 0 }
sessionProfit = revenue - cogs - wages - marketing
```

Hiển thị real-time trong Financial Ledger / Profit Tracker dưới dạng business dashboard:

- **Funds Snapshot:** Store Funds, Main Wallet, Net Worth, Staff/Manager count.
- **Quick Transfer:** Deposit/Withdraw và shortcut amount. Đây là chuyển tiền nội bộ.
- **Session P&L:** Revenue, COGS, Wages, Marketing, Session Profit.
- **Efficiency:** Profit Margin, Expense Ratio, Revenue per Staff.
- **Operations Runway:** Payroll/5s, Active Ads Burn/s, Manager Reserve, Estimated Runway.

Deposit/withdraw giữa Main Wallet và Store Funds không được tính vào session profit vì đây là transfer nội bộ, không phải doanh thu hoặc chi phí kinh doanh.

Manager Reserve và Active Ads Burn là chỉ số vận hành để người chơi biết shop còn chạy AFK được bao lâu; chúng không phải accounting category mới.

---

## 10. UI Structure

### Tab 1: OPERATIONS
- **Reputation Bar** — Level, XP progress, spawn info
- **Product List** — 15 rows, each shows: icon, name, cost→sell→profit, stock bar, customers, ORDER/SERVE buttons
- **Profit Tracker** — Funds Snapshot, Quick Transfer, Session P&L, Efficiency và Operations Runway
- **Fund Transfer** — Main Wallet, Store Funds, amount input, DEPOSIT, WITHDRAW

### Tab 2: STAFF
- Staff Capacity indicator (vd: `Staff: 3/5 Slots`)
- Add Staff buttons: `Hire Cashier`, `Hire Stocker`, `Hire Promoter`
- Staff List: hiển thị từng nhân viên (icon role, tên/rank, lương, chức năng, nút `Train` và nút `Fire`)
- Manager section (unlock at Rep 7)

### Tab 3: UPGRADES
- Marketing Channels — Flyers, Social Ads, Radio Spot, each with budget, burn rate, demand bonus, rep rate, amount input and FUND button
- Expand Store (multi-level)

---


