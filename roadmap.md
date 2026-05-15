# Roadmap - Rich Life Simulator

## Mục tiêu

Biến prototype hiện tại từ UI demo thành một realtime life/economy sim có thể chơi được. Game chạy theo thời gian thực, người chơi quản lý 5 mảng chính:

- `Earnings`: main job và freelance jobs.
- `Investing`: stocks, real estate, crypto, savings/index fund.
- `Items`: nơi tiêu tiền cho housing, tools, insurance, lifestyle, luxury.
- `Business`: mở và vận hành kinh doanh.
- `Profile`: chỉ số nhân vật, kỹ năng, tiến trình nghỉ hưu, ending projection.

Mỗi run bắt đầu ở tuổi 18 và kết thúc mặc định ở tuổi 45. Người chơi thắng nếu đạt tự do tài chính hoặc tổng kết tốt ở tuổi nghỉ hưu; thua nếu phá sản, burnout, sức khỏe sụp đổ hoặc về hưu nghèo.

## Phase 1 - Nền tảng realtime

Mục tiêu: thay demo bấm nút/random stat bằng game loop thật.

- Tạo state chính: age, day, month, year, cash, debt, income, expenses, health, energy, happiness, reputation, skills.
- Tạo game loop realtime với pause/play/speed.
- Tạo daily tick: energy, health, happiness, stress, skill progress.
- Tạo monthly settlement: lương, chi phí sống, nợ, đầu tư, cashflow.
- Tạo event log để người chơi hiểu chuyện gì vừa xảy ra.
- Tạo crisis warning: cash thấp, debt spiral, burnout, health collapse.

Kết quả cần đạt:

- Game tự chạy mà không cần nút `Next Month`.
- Người chơi thấy tuổi/thời gian/cashflow thay đổi theo tick.
- Có log và cảnh báo cơ bản.

## Phase 2 - 5 tab MVP

Mục tiêu: thay menu hiện tại bằng 5 tab đúng gameplay.

- `Earnings`: 3 main job, 5 freelance gig, active contracts, deadline, reward, stress, success chance.
- `Investing`: savings/index fund, stocks, crypto, 1 rental property.
- `Items`: housing, laptop/phone, insurance, transport, entertainment/luxury.
- `Business`: 1-2 business đơn giản như freelance agency hoặc small online store.
- `Profile`: stats, skills, reputation, retirement progress, ending projection.

Kết quả cần đạt:

- 5 tab đều có nội dung và chức năng tối thiểu.
- Người chơi có thể kiếm tiền, tiêu tiền, đầu tư, mở business và xem tiến trình đời.
- Các tab không chồng chức năng.

## Phase 3 - Earnings sâu hơn

Mục tiêu: biến active income thành gameplay chính đầu game.

- Main job có salary, stress, workload, promotion progress, risk mất việc.
- Freelance job board tự refresh theo thời gian.
- Freelance jobs có deadline, reward, risk, energy cost, required skill.
- Active contracts tự chạy realtime.
- Job kết thúc có outcome: thành công, trễ deadline, bad review, unpaid client.
- Reputation ảnh hưởng chất lượng job xuất hiện.

Kết quả cần đạt:

- Người chơi phải cân nhắc giữa job ổn định và freelance rủi ro.
- Nhận quá nhiều job gây burnout/deadline fail.
- Skill và reputation mở job tốt hơn.

## Phase 4 - Items và lifestyle

Mục tiêu: làm chi tiêu trở thành lựa chọn chiến lược, không chỉ shop.

- Housing ảnh hưởng chi phí sống, recovery, happiness, reputation.
- Tools mở hoặc tăng success chance cho job cụ thể.
- Insurance giảm rủi ro medical bill, business loss, property loss.
- Luxury tăng happiness/reputation nhưng dễ phá cashflow.
- Monthly cost hiển thị rõ để người chơi thấy áp lực tài chính.

Kết quả cần đạt:

- Người chơi có thể tự phá sản vì lifestyle quá cao.
- Mua đúng item giúp mở hướng kiếm tiền tốt hơn.
- Items tạo tradeoff rõ giữa hiện tại và tương lai.

## Phase 5 - Investing

Mục tiêu: tạo con đường tài sản và passive income.

- Stocks/index fund có tăng trưởng và biến động.
- Crypto biến động mạnh, rủi ro cao.
- Real estate có mortgage, rent, maintenance, vacancy risk.
- Market events ảnh hưởng giá tài sản.
- Finance skill giúp đọc rủi ro và cơ hội tốt hơn.

Kết quả cần đạt:

- Investing không tăng đều.
- Người chơi có thể giàu nhờ đầu tư nhưng cũng có thể kẹt vì nợ/tài sản mất giá.
- Passive income phục vụ điều kiện nghỉ hưu sớm.

## Phase 6 - Business

Mục tiêu: tạo hướng scale khác với investing.

- Business có startup cost, revenue, burn rate, runway, growth, owner time, failure risk.
- Business tiêu tốn focus và stress.
- Có thể thuê manager để giảm owner time.
- Business trưởng thành có thể tạo semi-passive/passive income.
- Một số business mở từ freelance path, ví dụ freelance agency.

Kết quả cần đạt:

- Business khác rõ investing: phải vận hành, không chỉ mua tài sản.
- Business có upside lớn nhưng rủi ro mất vốn và burnout.
- Người chơi có thể thắng bằng business nhưng không dễ.

## Phase 7 - Retirement và endings

Mục tiêu: làm run có thắng/thua rõ.

- Check nghỉ hưu sớm: passive income >= 120% monthly expenses trong 12 tháng.
- Kết thúc mặc định ở tuổi 45.
- Kết thúc sớm xấu: phá sản nặng, health collapse, burnout collapse, tù dài hạn nếu có crime về sau.
- End screen hiển thị rank, net worth, debt, passive income, health, happiness, reputation, biggest win, biggest mistake.
- Ending titles: Early Retiree, Business Tycoon, Millionaire Operator, Balanced Winner, Rich but Broken, Debt Trap, Burnout Collapse, Broke Retirement.

Kết quả cần đạt:

- Mỗi run có điểm kết rõ.
- Người chơi hiểu vì sao thắng/thua.
- Có động lực chơi lại với chiến lược khác.

## Phase 8 - Polish và cân bằng

Mục tiêu: làm game dễ đọc, có nhịp và không quá tải.

- Cân bằng tốc độ ngày/tháng/năm.
- Cân bằng income, expenses, debt, investment return.
- Giảm số liệu trên top HUD, đưa chi tiết vào Profile hoặc expanded card.
- Thêm badge/cảnh báo cho từng tab.
- Tinh chỉnh event log để đủ thông tin nhưng không spam.
- Kiểm tra mobile layout: không chồng chữ, không quá nhiều card, bottom nav dễ bấm.

Kết quả cần đạt:

- Một run nhanh hoàn thành trong khoảng 20-40 phút ở fast speed.
- Người chơi luôn trả lời được:
  - Tôi đang giàu lên hay sống nhờ nợ?
  - Tôi có thể nghỉ hưu trước 45 không?
  - Cái giá của chiến lược hiện tại là gì?

## Ưu tiên thực hiện gần nhất

1. Rebuild UI thành 5 tab.
2. Tạo state và game loop realtime.
3. Làm `Earnings` với main job + freelance contracts.
4. Làm monthly settlement và event log.
5. Làm `Profile` hiển thị retirement progress.
6. Thêm `Items`, `Investing`, `Business` bản nhẹ.
7. Thêm end screen.

## Không làm trong bản đầu

- Multiplayer.
- Crime system sâu.
- Gia đình/con cái.
- Quá nhiều tài sản luxury.
- Mô phỏng thuế/pháp lý chi tiết.
- AI competitor.
- 3D/canvas phức tạp.

Các phần này chỉ nên thêm sau khi core loop realtime, 5 tab và retirement ending đã chơi vui.
