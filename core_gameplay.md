# Core Gameplay - Realtime Life Sim

## 1. Tầm nhìn

`Rich Life Simulator` là một realtime life/economy sim ngắn. Game không dùng nút `Next Month`. Thời gian tự chạy, nhân vật tự sống theo các ưu tiên mà người chơi đặt ra, còn người chơi đóng vai người điều phối chiến lược: đổi hướng nghề nghiệp, chọn lối sống, học kỹ năng, đầu tư, vay nợ, mở kinh doanh và xử lý biến cố.

Mỗi run là một vòng đời ngắn, bắt đầu ở tuổi 18 và kết thúc mặc định ở tuổi 45. Khi run kết thúc, game tổng kết tài sản, dòng tiền, sức khỏe, hạnh phúc, uy tín và trao một ending/rank rõ ràng. Mục tiêu là tạo một game có nhịp nhanh, chơi lại được nhiều lần, mỗi lần thử một chiến lược làm giàu khác.

Game không phải idle thuần. Nếu người chơi không can thiệp, nhân vật vẫn sống tiếp, nhưng sẽ dễ mắc kẹt trong lương thấp, nợ, burnout hoặc lối sống tốn kém. Chiến thắng đến từ việc điều chỉnh đúng lúc, không phải chỉ ngồi chờ số tăng.

## 2. Fantasy cốt lõi

Người chơi bắt đầu với ít tiền, kỹ năng thấp và một cuộc sống chưa ổn định. Từ đó, người chơi cố xây một đời sống đủ giàu trước tuổi nghỉ hưu sớm.

Các fantasy chính:

- Từ tay trắng thành người tự do tài chính.
- Từ nhân viên lương thấp thành chuyên gia lương cao.
- Từ freelancer nhỏ thành chủ doanh nghiệp.
- Từ người mạo hiểm nợ và đầu tư thành triệu phú.
- Từ kẻ cày tiền quá mức thành người giàu nhưng kiệt sức.
- Từ người chọn cân bằng thành cuộc đời vừa đủ giàu, khỏe và hạnh phúc.

Fantasy quan trọng nhất: tiền không phải chỉ là điểm số. Tiền phải gắn với thời gian, sức khỏe, rủi ro và chất lượng sống.

## 3. Cấu trúc một run

### Bắt đầu

- Tuổi bắt đầu: 18.
- Tiền mặt ban đầu: thấp.
- Kỹ năng ban đầu: thấp.
- Nghề ban đầu: việc phổ thông hoặc bán thời gian.
- Lối sống ban đầu: sống cùng gia đình hoặc phòng thuê rẻ.
- Mục tiêu mặc định: nghỉ hưu hoặc tổng kết ở tuổi 45.

### Kết thúc mặc định

Run kết thúc khi nhân vật đủ 45 tuổi. Game dừng mô phỏng và mở màn hình tổng kết.

### Kết thúc sớm tích cực

Người chơi có thể nghỉ hưu sớm trước tuổi 45 nếu đạt tự do tài chính:

- Thu nhập thụ động hằng tháng >= 120% chi phí sống hằng tháng.
- Duy trì điều kiện trên trong 12 tháng liên tiếp.
- Tài sản ròng dương.
- Không có nợ xấu quá hạn.

Khi đạt điều kiện, game hỏi người chơi:

- Nghỉ hưu ngay để chốt ending.
- Tiếp tục chơi đến tuổi 45 để cố đạt ending cao hơn.

### Kết thúc sớm tiêu cực

Run có thể kết thúc sớm nếu một trong các trạng thái sau kéo dài quá lâu:

- Phá sản nặng: tiền mặt âm, nợ xấu quá cao, không còn tài sản thanh lý, không trả được chi phí sống trong 6 tháng.
- Sức khỏe sụp đổ: health về 0 và không có tiền hoặc bảo hiểm để phục hồi.
- Tù dài hạn: bị án tù khiến thời gian còn lại trước tuổi 45 gần như mất hết.
- Tâm lý sụp đổ: happiness cực thấp trong thời gian dài, energy thấp, nhân vật không thể duy trì việc làm và chi phí tối thiểu.

## 4. Mô hình thời gian

Game chạy theo thời gian thực với các tick tự động.

### Ngày

Một ngày game tương đương vài giây thật. Ngày là đơn vị cập nhật nhỏ nhất:

- Tiêu hao năng lượng.
- Hồi phục nếu đang nghỉ.
- Tăng tiến độ học/kỹ năng.
- Tăng stress nếu lịch sống quá nặng.
- Cập nhật hiệu quả công việc.

### Tuần

Một tuần dùng để tổng kết ngắn:

- Tiến độ học.
- Hiệu suất làm việc.
- Mức burnout.
- Quan hệ xã hội.
- Cơ hội nhỏ như freelance, overtime, networking, sale tài sản.

### Tháng

Một tháng là mốc tài chính chính:

- Nhận lương.
- Nhận cổ tức, tiền thuê, lợi nhuận kinh doanh.
- Trừ tiền nhà, ăn uống, bảo hiểm, học phí, nợ, bảo trì tài sản.
- Cập nhật giá trị đầu tư.
- Tạo biến cố lớn nhỏ.
- Cập nhật cashflow tháng.

### Năm

Một năm là mốc tiến trình dài:

- Tăng tuổi.
- Đánh giá sự nghiệp.
- Cập nhật thị trường.
- Mở khóa cơ hội lớn.
- Kiểm tra điều kiện nghỉ hưu sớm.
- So sánh tiến độ với mục tiêu tuổi 45.

## 5. Vòng lặp gameplay

Vòng lặp chính không phải là chọn hành động từng lượt, mà là quan sát hệ thống đang chạy và điều chỉnh ưu tiên.

1. Game tự chạy.
2. Người chơi theo dõi tiền, sức khỏe, hạnh phúc, năng lượng, nợ và cơ hội.
3. Người chơi chỉnh priority để thay đổi cách nhân vật sống.
4. Hệ thống tự chuyển priority thành lịch ngày/tuần.
5. Mỗi tháng game tự thanh toán tài chính và tạo hậu quả.
6. Biến cố hoặc cơ hội buộc người chơi ra quyết định lớn.
7. Người chơi tiếp tục tối ưu cho nghỉ hưu sớm hoặc ending tốt hơn.

Một vòng chơi tốt phải tạo các câu hỏi:

- Có nên tăng Earnings priority để trả nợ nhanh dù health đang giảm?
- Có nên giảm lifestyle để đầu tư nhiều hơn?
- Có nên học 2 năm để mở nghề lương cao, chấp nhận nghèo tạm thời?
- Có nên vay mua tài sản khi lãi suất đang thấp?
- Có nên nghỉ một thời gian để tránh burnout?
- Có nên chốt lời đầu tư hay giữ để tăng net worth?

## 6. Điều khiển của người chơi

### Priority cards/sliders

Người chơi không bấm `Work` mỗi lần. Thay vào đó, người chơi đặt ưu tiên. Tổng priority nên có giới hạn, ví dụ 100 điểm hoặc 5 slot, để không thể làm tốt mọi thứ cùng lúc.

Priority chính:

- Earnings: tăng hiệu quả kiếm tiền chủ động từ main job và freelance contracts, tăng stress và giảm energy.
- Study: tăng kỹ năng, giảm thời gian kiếm tiền ngắn hạn.
- Rest: hồi energy/health, giảm stress, giảm tiến độ tiền bạc.
- Social/Networking: tăng happiness, reputation, cơ hội nghề nghiệp và kinh doanh.
- Invest: dành focus để nghiên cứu thị trường, giảm rủi ro đầu tư.
- Business: phát triển công ty, có upside cao nhưng stress lớn.

`Earnings priority` không tự tạo tiền từ click. Nó quyết định nhân vật dành bao nhiêu sức cho ca làm chính, freelance contracts, overtime và các cơ hội active income. Nếu priority này thấp quá lâu, main job dễ giảm hiệu suất; nếu quá cao, freelance và job chính có thể đẩy nhân vật vào burnout.

### Pause, play, speed

UI nên có:

- Pause: dừng thời gian để đọc tình hình và ra quyết định.
- Play: tốc độ mặc định.
- Fast forward: tăng tốc khi người chơi đang chờ kết quả dài hạn.

Game phải tự pause khi có quyết định lớn, ví dụ đổi việc, ký khoản vay, mua nhà, phá sản, bị kiện hoặc đủ điều kiện nghỉ hưu.

### Decision prompts

Decision prompt chỉ xuất hiện khi quyết định có ý nghĩa. Không dùng prompt cho các việc nhỏ lặp lại.

Ví dụ prompt:

- Có lời mời việc mới: lương cao hơn nhưng stress cao hơn.
- Có cơ hội mua căn hộ cho thuê.
- Thị trường giảm mạnh: bán, giữ hay mua thêm?
- Bác sĩ cảnh báo burnout.
- Công ty cần thêm vốn.
- Có thể nghỉ hưu sớm.

Mỗi prompt phải hiển thị:

- Lợi ích.
- Chi phí.
- Rủi ro.
- Tác động dài hạn.

## 7. Tài nguyên và chỉ số

### Cash

Tiền mặt để sống, trả nợ và xử lý khủng hoảng. Cash thấp làm tăng rủi ro vay xấu hoặc bán tài sản không đúng lúc.

### Net worth

Tổng tài sản trừ tổng nợ. Đây là chỉ số xếp hạng chính ở cuối run, nhưng không đủ để thắng nếu sức khỏe/hạnh phúc quá thấp.

### Monthly cashflow

Thu nhập tháng trừ chi phí tháng. Cashflow dương giúp ổn định. Cashflow âm kéo dài sẽ đẩy người chơi vào nợ.

### Passive income

Thu nhập thụ động từ đầu tư, bất động sản, cổ tức, kinh doanh tự vận hành. Đây là chỉ số quan trọng nhất để nghỉ hưu sớm.

### Debt

Nợ là công cụ tăng tốc, nhưng tạo áp lực dòng tiền. Game cần phân biệt nợ tốt và nợ xấu:

- Nợ học tập: mở khóa nghề tốt hơn.
- Nợ mua tài sản: có thể tạo cashflow.
- Nợ kinh doanh: upside cao, rủi ro cao.
- Nợ tiêu dùng: nguy hiểm nếu dùng để duy trì lifestyle.
- Nợ xấu/vay nóng: lãi cao, có thể dẫn đến thua sớm.

### Health

Sức khỏe giảm khi stress cao, nghỉ ít, ăn ở kém, làm quá sức. Health thấp làm giảm hiệu quả mọi priority và tăng chi phí y tế.

### Energy

Energy là tài nguyên ngắn hạn. Energy thấp làm Earnings/Study/Business kém hiệu quả và tăng khả năng mắc sai lầm.

### Happiness

Happiness đại diện cho tinh thần và chất lượng sống. Happiness thấp kéo dài gây giảm productivity, tăng chi tiêu bốc đồng, giảm quan hệ và có thể dẫn tới kết thúc xấu dù giàu.

### Reputation

Reputation mở khóa việc tốt, mentor, nhà đầu tư, khách hàng và cơ hội kinh doanh. Phá sản, lừa đảo, phạm pháp hoặc bỏ cam kết làm giảm reputation.

### Skills

Skills quyết định trần thu nhập:

- Professional: nghề chuyên môn.
- Business: mở và vận hành công ty.
- Finance: đầu tư, đọc thị trường, tránh bẫy.
- Social: networking, đàm phán lương, quan hệ.
- Discipline: giảm hao hụt energy, giảm chi tiêu bốc đồng.

### Focus

Focus là năng lực chú ý của người chơi/nhân vật. Có nhiều tài sản, công ty, khóa học và công việc cùng lúc sẽ tiêu tốn focus. Nếu vượt quá focus cap, hiệu quả giảm và rủi ro sai lầm tăng.

## 8. Earnings: Main Job & Freelance

`Earnings` là nơi quản lý thu nhập chủ động. Tab này gồm hai luồng: main job và freelance jobs.

Main job là nguồn thu nhập ổn định. Freelance là nguồn thu nhập linh hoạt, nhiều biến động hơn, giúp người chơi kiếm thêm tiền, tăng skill và xây reputation. Người chơi có thể giữ main job và nhận freelance cùng lúc, nhưng bị giới hạn bởi energy, focus, stress và deadline.

### Main job

Main job có:

- Lương tháng.
- Stress.
- Thời gian chiếm dụng.
- Yêu cầu skill.
- Trần thăng tiến.
- Xác suất mất việc.
- Promotion path.
- Benefit nếu có, ví dụ bảo hiểm hoặc bonus.

Ví dụ main job:

| Nghề | Lương | Stress | Yêu cầu | Ghi chú |
| --- | ---: | ---: | --- | --- |
| Part-time worker | Thấp | Thấp | Không | Dễ bắt đầu, khó giàu |
| Delivery driver | Thấp-vừa | Trung bình | Energy ổn | Có overtime, hao health |
| Sales associate | Vừa | Trung bình | Social 2 | Có hoa hồng |
| Junior developer | Vừa-cao | Cao | Professional 4 | Mở coding freelance |
| Finance analyst | Cao | Cao | Finance 5 | Mở tín hiệu investing tốt hơn |
| Senior manager | Rất cao | Rất cao | Social 5, Professional 6 | Reputation cao |

Nếu có main job và Earnings priority đủ cao, nhân vật tự đi làm. Nếu Earnings priority thấp quá lâu, hiệu suất giảm, promotion chậm, dễ bị cảnh cáo hoặc mất việc.

### Freelance jobs

Freelance jobs là gig/hợp đồng ngắn hạn. Chúng xuất hiện theo thời gian trong job board và có:

- Reward.
- Duration.
- Deadline.
- Energy cost.
- Stress.
- Required skill.
- Success chance.
- Reputation impact.
- Risk.

Ví dụ freelance job:

| Gig | Reward | Duration | Yêu cầu | Risk |
| --- | ---: | ---: | --- | --- |
| Data entry | Thấp | Ngắn | Không | Tốn thời gian, ít tăng skill |
| Delivery shift | Thấp-vừa | Ngắn | Energy ổn | Injury/health hit |
| Logo design | Vừa | Vừa | Professional 2 | Bad review |
| Tutoring session | Vừa | Ngắn | Social 2 | Reputation loss nếu fail |
| Coding task | Cao | Vừa-dài | Professional 4 | Scope creep |
| Consulting call | Rất cao | Ngắn | Reputation 6 | Client reject |

Freelance giúp tăng cash nhanh hơn main job nhưng không ổn định. Nhận quá nhiều gig cùng lúc sẽ làm trễ deadline, giảm reputation và tăng burnout.

## 9. Học tập

Học tập là cách nâng trần thu nhập. Nó có chi phí cơ hội rõ: tốn tiền, thời gian, energy và focus.

Loại học:

- Short course: nhanh, rẻ, tăng ít skill.
- Certification: vừa, mở khóa nghề cụ thể.
- Degree: đắt, lâu, tăng mạnh reputation và career ceiling.
- Self-study: rẻ nhưng cần Discipline và thời gian dài.

Study priority càng cao thì tiến độ học càng nhanh. Nhưng nếu energy/happiness thấp, học kém hiệu quả hoặc bỏ dở.

## 10. Lifestyle

Lifestyle quyết định chi phí sống, hồi phục và cơ hội xã hội.

Các mức lifestyle:

| Lifestyle | Chi phí | Lợi ích | Rủi ro |
| --- | ---: | --- | --- |
| Family home | Rất thấp | Sống sót dễ | Reputation/social cap thấp |
| Cheap room | Thấp | Tự do hơn | Health/happiness hồi chậm |
| Stable apartment | Vừa | Cân bằng | Cần income ổn |
| Premium condo | Cao | Reputation, happiness, networking | Áp lực cashflow |
| Luxury life | Rất cao | Reputation mạnh | Dễ rơi vào nợ tiêu dùng |

Lifestyle cao không phải luôn tốt. Nếu income chưa đủ, lifestyle cao sẽ làm người chơi thua bằng cashflow âm.

## 11. Đầu tư

Đầu tư dùng tiền dư để tạo net worth và passive income.

Loại đầu tư MVP:

- Savings: an toàn, lợi nhuận thấp.
- Index fund: tăng trưởng ổn, biến động vừa.
- Stocks: biến động cao, cần Finance skill.
- Crypto/speculation: upside lớn, rủi ro mất vốn.
- Rental property: cần vốn/nợ, có tiền thuê, có bảo trì.

Invest priority giúp:

- Nhìn thấy cảnh báo rủi ro tốt hơn.
- Giảm xác suất mua/bán sai thời điểm.
- Tìm cơ hội đầu tư mới.

Đầu tư không được tăng đều. Phải có chu kỳ thị trường, giảm giá, bong bóng, khủng hoảng và cơ hội mua rẻ.

## 12. Kinh doanh

Business là đường làm giàu mạnh nhưng nguy hiểm. Người chơi có thể mở công ty khi có đủ cash, reputation hoặc business skill.

Mỗi business có:

- Startup cost.
- Monthly burn.
- Revenue.
- Growth.
- Stress.
- Focus cost.
- Failure risk.
- Exit value.

Business priority càng cao thì tăng trưởng càng tốt nhưng stress tăng. Nếu bỏ bê business, doanh thu giảm hoặc công ty thất bại.

Các hướng business MVP:

- Freelance agency.
- Small online store.
- App/SaaS startup.
- Real estate service.
- Investment fund nhỏ.

Business có thể tạo passive income nếu đủ trưởng thành và thuê được manager. Trước đó, nó là active income trá hình và tiêu tốn focus lớn.

## 13. Nợ và phá sản

Nợ cần là lựa chọn chiến lược.

Debt ratio nên được tính:

`debt ratio = total debt / max(net worth, 1)`

Rủi ro nợ tăng khi:

- Debt ratio cao.
- Monthly cashflow âm.
- Lãi suất tăng.
- Job không ổn định.
- Health thấp.

Nếu người chơi không trả được nợ:

1. Bị phạt lãi.
2. Credit/reputation giảm.
3. Bị buộc bán tài sản.
4. Bị khóa một số khoản vay.
5. Có thể phá sản.

Phá sản không nhất thiết kết thúc ngay, nhưng nếu phá sản quá muộn hoặc quá nặng, run có thể thua sớm.

## 14. Biến cố

Biến cố phải liên quan đến trạng thái người chơi, không random vô nghĩa.

Biến cố tích cực:

- Được tăng lương.
- Mentor giúp tăng skill.
- Cổ phiếu đang theo dõi giảm giá tốt.
- Business viral.
- Có người giới thiệu job tốt.

Biến cố tiêu cực:

- Layoff.
- Medical bill.
- Market crash.
- Tenant không trả tiền thuê.
- Burnout warning.
- Business lawsuit.
- Interest rate tăng.

Biến cố phải có counterplay. Ví dụ:

- Có bảo hiểm thì medical bill nhẹ hơn.
- Có savings thì layoff không chết ngay.
- Finance skill cao thì thấy market risk sớm hơn.
- Rest priority cao thì giảm burnout.
- Reputation cao thì tìm job mới nhanh hơn.

## 15. Trạng thái khủng hoảng

Game nên có cảnh báo trước khi thua.

### Cash crisis

Cash thấp hơn 1 tháng chi phí sống. Người chơi cần giảm lifestyle, bán tài sản, tăng work hoặc vay.

### Debt spiral

Nợ tăng nhanh hơn khả năng trả. Nếu kéo dài, reputation giảm và có nguy cơ phá sản.

### Burnout

Energy và happiness thấp, Earnings/Study/Business priority quá cao. Burnout làm giảm hiệu quả mọi thứ.

### Health collapse

Health quá thấp. Người chơi cần rest, insurance, treatment hoặc giảm stress.

### Career stall

Nhiều năm không tăng skill hoặc reputation. Income bị kẹt, khó đạt mục tiêu tuổi 45.

## 16. Điều kiện thắng/thua

### Thắng lớn: Early Retiree

Đạt trước tuổi 45:

- Passive income >= 120% monthly expenses.
- Điều kiện duy trì 12 tháng liên tiếp.
- Net worth dương.
- Health >= 50.
- Không có nợ xấu quá hạn.

### Thắng rất tốt: Business Tycoon

Đến tuổi 45 hoặc nghỉ hưu sớm với:

- Net worth rất cao.
- Có ít nhất một business tạo cashflow mạnh.
- Reputation cao.
- Debt được kiểm soát.

### Thắng tốt: Millionaire Operator

Đến tuổi 45 với:

- Net worth cao.
- Monthly cashflow dương.
- Career hoặc business ổn định.
- Health/happiness không sụp đổ.

### Thắng cân bằng: Balanced Winner

Đến tuổi 45 với:

- Net worth đủ nghỉ hưu thoải mái.
- Health cao.
- Happiness cao.
- Reputation tốt.
- Debt thấp.

### Thắng cay đắng: Rich but Broken

Đến tuổi 45 với net worth cao nhưng:

- Health thấp hoặc happiness thấp.
- Quan hệ/reputation tệ.
- Không còn khả năng tận hưởng tài sản.

### Thua: Debt Trap

Run kết thúc hoặc tổng kết xấu nếu:

- Debt quá cao.
- Cashflow âm kéo dài.
- Không thể trả chi phí sống.
- Tài sản bị thanh lý nhưng vẫn không đủ trả nợ.

### Thua: Burnout Collapse

Run kết thúc sớm nếu:

- Health và energy sụp đổ.
- Không làm việc/học/kinh doanh hiệu quả.
- Không đủ tiền chữa trị hoặc nghỉ phục hồi.

### Thua: Broke Retirement

Đến tuổi 45 nhưng:

- Net worth thấp hoặc âm.
- Passive income không đủ sống.
- Debt còn cao.
- Không có career/business đủ mạnh để tiếp tục an toàn.

## 17. Tổng kết cuối run

Màn hình tổng kết phải rõ ràng và có cảm giác phán xét cuộc đời người chơi.

Chỉ số tổng kết:

- Ending title.
- Age ended.
- Net worth.
- Cash.
- Total debt.
- Debt ratio.
- Monthly income.
- Monthly expenses.
- Monthly cashflow.
- Passive income.
- Career title/level.
- Businesses owned.
- Assets owned.
- Health.
- Happiness.
- Reputation.
- Biggest win.
- Biggest mistake.

Rank đề xuất:

- S: Retired Rich.
- A: Financially Free.
- B: Stable Wealth.
- C: Survived.
- D: Struggling.
- F: Failed Run.

Ending nên có đoạn mô tả ngắn, ví dụ:

> Bạn nghỉ hưu ở tuổi 39 với dòng tiền thụ động vượt xa chi phí sống. Bạn không giàu nhất thế giới, nhưng không còn phải bán thời gian để lấy tiền.

Hoặc:

> Bạn đạt tài sản lớn ở tuổi 45, nhưng sức khỏe suy kiệt và hạnh phúc gần bằng 0. Đây là một chiến thắng đắt giá.

## 18. Nhịp chơi và độ dài

Mục tiêu mỗi run:

- Ngắn hơn life sim truyền thống.
- Đủ dài để thấy hậu quả của đầu tư/học tập.
- Đủ nhanh để chơi lại nhiều chiến lược.

Đề xuất nhịp prototype:

- 1 ngày game = 2 giây thật ở tốc độ thường.
- 1 tháng game khoảng 60 giây thật.
- 1 năm game khoảng 12 phút thật.
- Full run 18 đến 45 sẽ quá dài nếu chạy tốc độ thường, nên cần fast forward.
- Ở tốc độ nhanh, một run nên hoàn thành trong 20-40 phút.

Game nên hỗ trợ speed:

- 1x để xử lý giai đoạn căng.
- 3x để chờ tiến trình.
- 10x khi đang ổn định.
- Auto-pause khi có prompt quan trọng.

## 19. UI/UX gameplay đề xuất

UI nên lấy cảm hứng từ các idle/mobile money game ở bố cục, không lấy cơ chế clicker. Cấu trúc hữu ích cần giữ:

- Một money/status card lớn ở trên cùng.
- Một progress card rõ trạng thái hiện tại.
- Nội dung chính theo tab.
- Bottom navigation cố định.

Không dùng `tap to earn`, không dùng `per click`, không dùng ad boost làm lõi gameplay. Người chơi kiếm tiền bằng cách nhận hợp đồng freelance, làm việc theo thời gian, đầu tư, xây business và quản lý rủi ro.

### Mobile layout

Màn hình chính nên chia thành 4 vùng:

1. Top money/status card.
2. Current progress card.
3. Main tab content.
4. Bottom navigation.

Top money/status card hiển thị:

- Cash.
- Net worth.
- Tuổi và ngày/tháng/năm.
- Monthly cashflow.
- Passive income.
- Debt warning nếu nợ nguy hiểm.
- Play/pause/speed.

Current progress card thay thế card `$ per click` trong ảnh tham khảo. Card này đổi nội dung theo tab:

- Trong `Earnings`: main job status, freelance rate, active contract progress, next income upgrade.
- Trong `Investing`: portfolio value, monthly return, market risk.
- Trong `Business`: revenue, burn rate, runway, growth.
- Trong `Items`: lifestyle cost, recovery quality, active bills.
- Trong `Profile`: retirement progress, health/happiness/reputation summary.

### Bottom navigation 5 tab

Bottom menu dùng 5 tab cố định:

| Tab | Câu hỏi chính | Nội dung |
| --- | --- | --- |
| Earnings | Tiền chủ động đến từ đâu? | Main job, freelance job board, active contracts, salary, deadline, active income |
| Investing | Tiền dư đang sinh lời thế nào? | Stocks, index fund, real estate, crypto, savings, market events |
| Items | Mình đang tiêu tiền vào gì? | Housing, transport, tools, insurance, education assets, entertainment, luxury |
| Business | Hệ thống nào có thể tạo scale? | Freelance agency, shop nhỏ, SaaS/startup, hiring, manager, revenue/burn |
| Profile | Đời mình đang khỏe, giỏi, uy tín và gần nghỉ hưu tới đâu? | Stats, skills, health, happiness, reputation, career history, retirement progress |

`Earnings` là tab mặc định đầu game. Đây là nơi người chơi quản lý main job và freelance jobs, nhưng không phải bằng click. Tab này thay thế `Work` hiện tại.

### Tab badges và cảnh báo

Bottom nav phải có badge/cảnh báo để người chơi biết nơi nào cần chú ý:

- `Earnings`: job gần deadline, main job warning, contract thất bại, client chưa trả tiền.
- `Investing`: market crash, tài sản giảm mạnh, cơ hội mua rẻ.
- `Business`: burn rate cao, runway thấp, manager nghỉ, revenue spike.
- `Items`: hóa đơn đến hạn, insurance hết hạn, nhà ở làm giảm health.
- `Profile`: burnout, health thấp, đủ điều kiện nghỉ hưu, skill milestone.

Badge không nên spam. Chỉ báo khi có việc ảnh hưởng tới run.

### Earnings - Main Job & Freelance

`Earnings` là hub active income. Main content không phải vùng bấm kiếm tiền, mà là nơi quản lý main job, freelance job board và active contracts.

Earnings gồm 3 khu vực:

- Main job: việc chính ổn định, trả lương tháng, có stress, promotion và nguy cơ mất việc.
- Freelance job board: các gig/hợp đồng ngắn hạn xuất hiện theo thời gian.
- Active contracts: các freelance job đã nhận và đang chạy realtime.

Người chơi có thể:

- Apply/quit main job.
- Accept/decline freelance job.
- Prioritize contract.
- Rush deadline bằng extra energy.
- Abandon contract với penalty.
- Giảm Earnings priority để hồi phục.

Main job card phải có:

- Salary.
- Workload.
- Stress.
- Skill requirement.
- Promotion progress.
- Layoff/performance risk.
- Benefits nếu có.

Job board hiển thị nhiều gig xuất hiện theo thời gian:

- Delivery shift.
- Data entry.
- Logo design.
- Tutoring session.
- Coding task.
- Sales commission.
- Consulting call.
- Emergency overtime.

Mỗi job card phải có:

- Reward.
- Duration.
- Deadline.
- Energy cost.
- Stress.
- Required skill.
- Success chance.
- Reputation impact.
- Risk.

Risk có thể là:

- Late penalty.
- Bad review.
- Burnout.
- Unpaid client.
- Scope creep.
- Injury/health hit.

Người chơi nhận job bằng quyết định có ý nghĩa. Không cho spam job vô hạn. Số job đang làm bị giới hạn bởi energy, focus, deadline và reputation.

Sau khi nhận, job vào `Active Contracts` và tự chạy theo thời gian. Người chơi có thể:

- Prioritize contract.
- Pause/abandon contract với penalty.
- Spend extra energy để rush deadline.
- Decline job để giữ energy/focus.

Kết quả job phụ thuộc:

- Skill phù hợp.
- Energy hiện tại.
- Earnings priority.
- Reputation.
- Deadline pressure.
- Tool/item hỗ trợ.

Hoàn thành job cho:

- Cash.
- Skill progress.
- Reputation.
- Client relationship.
- Cơ hội job tốt hơn.

Thất bại hoặc trễ deadline gây:

- Giảm reputation.
- Mất thời gian.
- Tăng stress.
- Có thể không được trả đủ tiền.
- Có thể mất access vào job tier cao hơn.

### Earnings progression

Progress card trong `Earnings` mô tả cả job chính và freelance:

- Main job status: ví dụ `Part-time Worker`, `Junior Developer`, `Finance Analyst`.
- Freelance rate: ví dụ `$18/hr`.
- Freelance level: Newcomer, Reliable Worker, Trusted Seller, Specialist, Consultant.
- Next income upgrade: promotion hoặc freelance tier tiếp theo.
- Active contract progress.
- Weekly earnings estimate.

Thu nhập không tăng vì người chơi click nhiều. Thu nhập tăng vì:

- Hoàn thành job đúng hạn.
- Nâng skill.
- Giữ reputation cao.
- Mua tool phù hợp.
- Chọn niche chuyên môn.
- Được promotion ở main job.
- Đổi sang main job tốt hơn.

Ví dụ niche:

- Delivery/logistics: dễ bắt đầu, trần thấp, tốn energy.
- Design/content: cần creativity/social, reputation quan trọng.
- Coding/automation: cần professional skill, trần cao.
- Tutoring/coaching: cần social và knowledge, stress vừa.
- Consulting: mở muộn, trả cao, yêu cầu reputation.

### Investing tab

`Investing` là nơi dùng tiền dư để mua/bán tài sản đầu tư. Tab này không phải nơi mở công ty; nó tập trung vào sở hữu tài sản.

Nội dung chính:

- Portfolio summary.
- Savings.
- Index fund.
- Stocks.
- Real estate.
- Crypto.
- Market event log.

Mỗi asset nên hiển thị:

- Value.
- Monthly return/cashflow.
- Volatility/risk.
- Liquidity.
- Debt liên quan nếu có.

Stocks/index fund cho tăng trưởng tài sản. Real estate có thể tạo rent nhưng có mortgage, maintenance và vacancy risk. Crypto biến động mạnh, có thể tạo bước nhảy tài sản nhưng không được là chiến lược thắng ổn định.

Tab này phải giúp người chơi hiểu: tài sản đang tăng thật, tạo cashflow, hay chỉ đang chịu rủi ro lớn.

### Business tab

`Business` là nơi mở và vận hành kinh doanh. Business khác Investing: Investing là mua tài sản; Business là xây hệ thống tạo doanh thu bằng vốn, nhân sự, sản phẩm, khách hàng và vận hành.

Nội dung chính:

- Business ideas có thể mở.
- Active businesses.
- Startup cost.
- Revenue.
- Burn rate.
- Runway.
- Growth.
- Staff/manager.
- Owner time required.
- Failure risk.

Ví dụ business:

- Freelance agency.
- Shop nhỏ.
- App/SaaS startup.
- Real estate service.
- Investment fund nhỏ.

Tab này phải phân biệt rõ:

- Freelancer: bán thời gian của bản thân.
- Business owner: xây hệ thống dùng vốn, nhân sự, reputation và risk.
- Investor: mua tài sản trong `Investing`, không trực tiếp vận hành business.

### Items tab

`Items` là nơi tiêu tiền. Đây là money sink chính của game: người chơi đổi cashflow lấy tiện nghi, công cụ, bảo vệ rủi ro, cơ hội và chất lượng sống.

Nhóm item:

- Housing: family home, cheap room, apartment, premium condo.
- Transport: bicycle, motorbike, car, rideshare plan.
- Tools: laptop, phone, software, vehicle, home office.
- Insurance: health insurance, business insurance, property insurance.
- Education assets: course bundle, certification exam, books, mentor access.
- Lifestyle: food quality, gym, entertainment.
- Luxury: watch, jewelry, club membership, vacation.

Mỗi item phải có:

- Upfront cost.
- Monthly cost nếu có.
- Benefit.
- Hidden risk hoặc maintenance.

Item tốt không chỉ cộng chỉ số. Nó phải thay đổi tradeoff: laptop tốt tăng coding job success, xe tốt mở delivery/logistics job tốt hơn, insurance giảm rủi ro medical bill, luxury tăng happiness/reputation nhưng dễ phá cashflow.

### Profile tab

`Profile` là màn hình nhìn toàn bộ cuộc đời.

Hiển thị:

- Age.
- Retirement progress.
- Health.
- Energy.
- Happiness.
- Reputation.
- Skills.
- Career/freelance history.
- Biggest current risk.
- Ending projection.

Profile phải trả lời nhanh:

- Nếu nghỉ hưu hôm nay thì sống được không?
- Đang gần ending tốt hay ending xấu?
- Điểm yếu lớn nhất của nhân vật là gì?

### Event log

Event log nên xuất hiện gọn trong mỗi tab hoặc có drawer chung.

Log ngắn theo thời gian:

- Paycheck received.
- Contract completed.
- Client left bad review.
- Rent paid.
- Market dropped.
- Burnout warning.
- Skill increased.
- Job offer received.
- Retirement condition reached.

Log giúp người chơi hiểu nguyên nhân-kết quả.

### Decision modal

Modal cho quyết định lớn. Phải có nút rõ:

- Accept.
- Decline.
- Delay nếu phù hợp.

Mỗi lựa chọn cần hiển thị:

- Cash impact.
- Time/focus impact.
- Health/energy impact.
- Reputation impact.
- Long-term risk.

### End screen

Màn hình tổng kết với rank, ending title, số liệu chính và timeline những khoảnh khắc quan trọng.

## 20. MVP prototype sau tài liệu

Thứ tự làm prototype realtime:

1. Tạo state cơ bản: age, day, month, year, cash, debt, income, expenses, health, energy, happiness, reputation, skills.
2. Tạo game loop realtime với pause/play/speed.
3. Tạo monthly settlement: lương, chi phí, nợ, investment return.
4. Tạo bottom navigation 5 tab: Earnings, Investing, Items, Business, Profile.
5. Tạo `Earnings` với 3 main job, 5 freelance gig, active contracts, deadline, reward, energy cost, stress, success chance.
6. Tạo priority system 6 nhóm.
7. Tạo event log và tab badges/cảnh báo.
8. Tạo `Investing` với stock/index, crypto và 1 rental property.
9. Tạo `Items` với housing, laptop/phone, insurance, luxury/entertainment.
10. Tạo `Business` với 1-2 business đơn giản.
11. Tạo `Profile` với stats, skills, retirement progress và ending projection.
12. Tạo crisis warning.
13. Tạo retirement check và end screen.
14. Cân bằng để một run nhanh có thể thắng/thua rõ.

Prototype đầu tiên chỉ cần thú vị ở các lựa chọn:

- Làm nhiều hay học.
- Sống rẻ hay tăng lifestyle.
- Trả nợ hay đầu tư.
- Nghỉ để hồi phục hay tiếp tục cày.
- Giữ main job ổn định hay nhận thêm gig trả cao nhưng stress/deadline nặng.

## 21. Nguyên tắc cân bằng

- Không có priority nào luôn đúng.
- Earnings cao tạo tiền nhanh từ main job/freelance nhưng gây stress.
- Study cao nghèo ngắn hạn nhưng tăng trần thu nhập.
- Rest cao bảo vệ run nhưng chậm giàu.
- Social cao mở cơ hội nhưng không trả hóa đơn ngay.
- Invest cao giúp dùng tiền tốt hơn nhưng cần cash dư.
- Business cao có upside lớn nhưng dễ phá hỏng health/focus.
- Lifestyle cao phải vừa là phần thưởng vừa là cái bẫy.
- Debt phải vừa là công cụ tăng tốc vừa là nguyên nhân thua.
- Run kết thúc ở tuổi 45 nên mọi quyết định phải có chi phí thời gian rõ.

## 22. Điều quan trọng cần giữ

Game phải luôn trả lời được ba câu:

1. Tôi đang giàu lên hay chỉ đang sống nhờ nợ?
2. Tôi có thể nghỉ hưu trước tuổi 45 không?
3. Cái giá của chiến lược hiện tại là gì?

Nếu người chơi nhìn HUD và không trả lời được ba câu này, UI hoặc gameplay chưa đủ rõ.
