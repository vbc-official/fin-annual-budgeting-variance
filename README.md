# Lập Ngân sách hoạt động năm và phân tích chênh lệch (Budget Variance)

> **Nhóm chuyên môn:** Tài chính Doanh nghiệp, Dòng tiền & Gọi vốn | **Kho độc lập:** `vbc-official/fin-annual-budgeting-variance` | **Giấy phép:** MIT

Thiết lập quy trình lập ngân sách hoạt động hằng năm (Annual Operating Budget) từ mục tiêu chiến lược đến từng phòng ban, đồng thời triển khai cơ chế theo dõi và phân tích chênh lệch Thực tế so với Ngân sách (Actual vs Budget).

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Lập Ngân sách hoạt động năm và phân tích chênh lệch (Budget Variance)** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 5 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp bước vào quý IV và cần xây dựng kế hoạch ngân sách doanh thu, chi phí, lợi nhuận cho năm tài chính tiếp theo.
- Ban giám đốc cần kiểm soát bội chi phòng ban và đo lường hiệu quả thực thi kế hoạch hằng tháng hoặc hằng quý.
- Cần tách bạch nguyên nhân chênh lệch lợi nhuận do sản lượng, giá bán hay biến động định mức chi phí.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `fin-annual-budgeting-variance` để thực hiện: Lập Ngân sách hoạt động năm và phân tích chênh lệch (Budget Variance)."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Lập Ngân sách hoạt động năm và phân tích chênh lệch (Budget Variance)."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Lập Ngân sách hoạt động năm và phân tích chênh lệch (Budget Variance)."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Thông tư 200/2014/TT-BTC và Thông tư 133/2016/TT-BTC về hệ thống tài khoản doanh thu, giá vốn và chi phí quản lý, bán hàng.
- Chuẩn mực quản trị tài chính FP&A (Financial Planning & Analysis) về Top-Down Target Setting và Bottom-Up Budgeting.
- Luật Thuế TNDN và các quy định về chi phí được trừ để đồng bộ định mức ngân sách với kế hoạch thuế hợp pháp.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Mục tiêu chiến lược năm tới** | Tăng trưởng doanh thu mục tiêu, biên EBITDA kỳ vọng, kế hoạch mở rộng sản phẩm hoặc chi nhánh. |
| **Dữ liệu lịch sử 12-24 tháng** | Doanh thu, giá vốn, chi phí bán hàng, chi phí quản lý theo tháng và theo từng trung tâm chi phí. |
| **Kế hoạch nhân sự (Headcount Plan)** | Số lượng nhân sự hiện tại, lộ trình tuyển mới, tăng lương định kỳ, thưởng KPI và tỷ lệ trích bảo hiểm. |
| **Giả định vĩ mô & Đầu vào** | Biến động giá nguyên vật liệu, tỷ giá ngoại tệ, lạm phát chi phí thuê mặt bằng, lãi suất vay dự kiến. |
| **Ngân sách phòng ban đề xuất** | Đề xuất chi phí marketing, R&D, IT, vận hành từ các trưởng bộ phận kèm mục tiêu đầu ra tương ứng. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Mục tiêu chiến lược năm tới": "<Tăng trưởng doanh thu mục tiêu, biên EBITDA kỳ v>",
  "Dữ liệu lịch sử 12-24 tháng": "<Doanh thu, giá vốn, chi phí bán hàng, chi phí qu>",
  "Kế hoạch nhân sự (Headcount Plan)": "<Số lượng nhân sự hiện tại, lộ trình tuyển mới, t>",
  "Giả định vĩ mô & Đầu vào": "<Biến động giá nguyên vật liệu, tỷ giá ngoại tệ, >",
  "Ngân sách phòng ban đề xuất": "<Đề xuất chi phí marketing, R&D, IT, vận hành từ >"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Ban hành khung định hướng Top-Down và giả định chung
  - Tổng hợp mục tiêu tăng trưởng doanh thu, lợi nhuận gộp và trần chi phí từ Ban Giám đốc làm khung tham chiếu (Budget Guidelines).
  - Thống nhất bộ giả định tài chính dùng chung cho toàn công ty: tỷ giá, mức tăng lương bình quân, đơn giá nguyên liệu, chi phí vốn.

### Bước 2: Xây dựng ngân sách doanh thu và giá vốn theo động lực (Driver-based)
  - Phân rã doanh thu theo sản phẩm, kênh bán hàng và yếu tố mùa vụ (sản lượng x đơn giá bình quân - chiết khấu).
  - Tính giá vốn hàng bán (COGS) dựa trên định mức tiêu hao nguyên vật liệu, nhân công trực tiếp và biến động giá đầu vào.

### Bước 3: Tổng hợp ngân sách chi phí OpEx và CapEx từ các bộ phận (Bottom-Up)
  - Thu thập đề xuất chi phí bán hàng, marketing, hành chính nhân sự và đầu tư tài sản cố định từ từng trưởng phòng ban.
  - Tổ chức phiên phản biện ngân sách (Budget Review) để cắt giảm các khoản chi chưa gắn với chỉ tiêu đầu ra (ROI/KPI).

### Bước 4: Hợp nhất báo cáo ngân sách năm và chốt đường cơ sở (Baseline)
  - Ghép nối ngân sách P&L, bảng cân đối dự kiến và dòng tiền 12 tháng để kiểm tra tính cân đối nguồn vốn.
  - Trình Hội đồng quản trị hoặc Ban Giám đốc phê duyệt phiên bản chính thức (Locked Budget Baseline).

### Bước 5: Theo dõi hàng tháng và phân tích chênh lệch (Variance Analysis)
  - So sánh số Thực tế (Actual) với Ngân sách (Budget) theo cả tháng hiện tại và lũy kế từ đầu năm (YTD).
  - Phân tách chênh lệch thành Ảnh hưởng Giá/Chi phí đơn vị (Price/Rate Variance) và Ảnh hưởng Sản lượng (Volume Variance) kèm giải trình.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Chênh lệch ngân sách (Variance) = Thực tế (Actual) - Ngân sách (Budget); quy ước Favorable (Tốt) nếu Doanh thu cao hơn hoặc Chi phí thấp hơn kế hoạch.
- Chênh lệch sản lượng (Volume Variance) = (Sản lượng thực tế - Sản lượng kế hoạch) x Đơn giá/Biên lợi nhuận kế hoạch.
- Chênh lệch giá bán (Price Variance) = (Đơn giá thực tế - Đơn giá kế hoạch) x Sản lượng thực tế.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Chia đều ngân sách năm cho 12 tháng (chia 12) mà bỏ qua tính mùa vụ của ngành bán lẻ, du lịch, xây dựng hoặc B2B.
- [!] Tình trạng phòng ban 'thổi phồng' dự toán chi phí để an toàn hoặc cố tiêu cho hết ngân sách cuối năm (Use-it-or-lose-it).
- [!] Chỉ báo cáo chênh lệch phần trăm mà không phân tách rõ nguyên nhân do giá đầu vào tăng hay do sử dụng lãng phí.

### Checklist đầu ra bắt buộc
- [ ] Bộ Ngân sách hoạt động 12 tháng (Annual Budget Master File) chi tiết theo tháng và theo phòng ban.
- [ ] Bảng tổng hợp giả định tài chính và kế hoạch nhân sự (Headcount & Payroll Budget).
- [ ] Mẫu Báo cáo phân tích chênh lệch tháng/quý (Monthly Variance Report) có cột MTD, YTD và Forecast cuối năm.
- [ ] Biên bản phê duyệt ngân sách năm và ngưỡng cảnh báo vượt chi cần xin phê duyệt bổ sung.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/fin-annual-budgeting-variance.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\fin-annual-budgeting-variance` (Windows) hoặc `~/.gemini/config/plugins/fin-annual-budgeting-variance` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/fin-annual-budgeting-variance/` vào `.agents/skills/fin-annual-budgeting-variance` hoặc `.claude/skills/fin-annual-budgeting-variance`.

### Cấu trúc tệp trong Repository
```text
fin-annual-budgeting-variance/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/fin-annual-budgeting-variance/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
