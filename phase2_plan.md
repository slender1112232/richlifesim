# Phase 2 Implementation Plan - 5 Tab MVP

Tài liệu này chi tiết lộ trình triển khai Phase 2 cho **Rich Life Simulator**, chuyển đổi từ giao diện prototype sang một cấu trúc gameplay thực thụ với 5 mảng quản lý chính.

## 1. Mục tiêu
- Tái cấu trúc thanh điều hướng (Bottom Navigation) từ 4 tab sang 5 tab.
- Xây dựng chức năng tối thiểu (MVP) cho từng tab để người chơi có thể tương tác với các hệ thống chính.
- Duy trì nền tảng thời gian thực (Realtime Foundation) đã xây dựng ở Phase 1.
- Kết nối dữ liệu từ các tab vào hệ thống quyết toán hàng tháng (Monthly Settlement).

---

## 2. Phạm vi triển khai 5 Tab MVP

### A. Earnings (Thu nhập chủ động)
- **Main Jobs**: Danh sách 3 công việc chính ổn định (ví dụ: Delivery, Junior Dev, Sales).
- **Freelance Job Board**: Danh sách 5 hợp đồng ngắn hạn.
- **Active Contracts**: Khu vực theo dõi các hợp đồng đang thực hiện.
- **Interaction**: Nút "Apply" cho việc chính và "Accept" cho hợp đồng freelance.

### B. Investing (Đầu tư)
- **Asset Classes**: Gửi tiết kiệm/Quỹ chỉ số (Savings/Index fund), Cổ phiếu (Stocks), Tiền điện tử (Crypto).
- **Real Estate**: Cho phép mua tối đa 1 bất động sản cho thuê (Rental Property).
- **Interaction**: Mua/Bán tài sản theo giá thị trường hiện tại.

### C. Items (Tiêu dùng & Lối sống)
- **Housing**: Lựa chọn nơi ở (Nhà bố mẹ, Phòng thuê, Căn hộ).
- **Tools**: Mua sắm công cụ hỗ trợ công việc (Laptop, Điện thoại).
- **Insurance**: Các gói bảo hiểm cơ bản.
- **Lifestyle**: Chi phí ăn uống và giải trí.
- **Interaction**: "Buy" hoặc "Upgrade" vật phẩm.

### D. Business (Kinh doanh)
- **Startup Ideas**: 1-2 loại hình kinh doanh đơn giản (ví dụ: Freelance Agency, Cửa hàng online).
- **Management**: Theo dõi doanh thu, chi phí vận hành (Burn rate) và lợi nhuận.
- **Interaction**: "Start Business" và theo dõi tăng trưởng.

### E. Profile (Hồ sơ & Tiến trình)
- **Stats & Skills**: Hiển thị chi tiết các chỉ số nhân vật và cấp độ kỹ năng.
- **Retirement Progress**: Thanh tiến trình hướng tới tự do tài chính.
- **Ending Projection**: Dự báo kết cục cuộc đời dựa trên tình trạng hiện tại.

---

## 3. Cập nhật Hệ thống Dữ liệu (State Management)

Cần bổ sung vào `gameState` các cấu trúc dữ liệu sau:
- `jobs`: Thông tin công việc hiện tại và danh sách công việc sẵn có.
- `contracts`: Danh sách các hợp đồng freelance đang chạy.
- `portfolio`: Danh sách tài sản đầu tư và số lượng sở hữu.
- `inventory`: Các vật phẩm và bất động sản đang sở hữu.
- `businesses`: Trạng thái các doanh nghiệp đang vận hành.
- **Giá trị tính toán (Derived Values)**: 
    - `Net Worth`: Tổng tài sản - Tổng nợ.
    - `Passive Income`: Thu nhập từ đầu tư và kinh doanh.
    - `Total Monthly Expenses`: Tổng chi phí từ lifestyle, nhà ở và bảo trì.

---

## 4. Kế hoạch UI/UX
- **Navigation**: Thay thế 4 icon cũ bằng 5 icon mới: `Earnings`, `Investing`, `Items`, `Business`, `Profile`.
- **Layout**: Mỗi tab sẽ có một "Primary Card" ở trên cùng để tóm tắt trạng thái của mảng đó (ví dụ: Tab Investing sẽ hiện tổng giá trị danh mục).
- **Feedback**: Sử dụng các Badge (chấm đỏ) trên icon điều hướng khi có sự kiện quan trọng (ví dụ: Có hợp đồng mới, thị trường sập).

---

## 5. Kế hoạch Kiểm thử (Test Plan)
- **Giao diện**: Đảm bảo 5 tab render đúng nội dung và chuyển đổi mượt mà.
- **Vòng lặp**: Kiểm tra realtime loop vẫn chạy ổn định khi chuyển tab.
- **Tương tác**: Mỗi tab phải thực hiện được ít nhất một hành động (Mua, Bán, Nhận việc).
- **Quyết toán**: Monthly Settlement phải lấy đúng dữ liệu thực tế:
    - Thu nhập = Lương việc chính + Thù lao freelance + Passive Income.
    - Chi phí = Chi phí sống + Tiền thuê nhà + Lãi vay.

---

## 6. Giả định & Giới hạn
- Phase 2 tập trung vào **chiều rộng** (đủ 5 tab) hơn là **chiều sâu** (logic phức tạp).
- Chưa triển khai hệ thống cân bằng (Balance) chuyên sâu.
- Các chỉ số kỹ năng (Skills) chỉ tăng ở mức cơ bản, chưa ảnh hưởng mạnh đến gameplay.
