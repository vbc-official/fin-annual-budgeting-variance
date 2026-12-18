#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="227"
SKILL_SLUG="fin-annual-budgeting-variance"
REPO_URL="https://github.com/vbc-official/fin-annual-budgeting-variance.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Mục tiêu chiến lược năm tới" "Tăng trưởng doanh thu mục tiêu, biên EBITDA kỳ vọng, kế hoạch mở rộng sản phẩm hoặc chi nhánh."
  printf '  - %s: %s\n' "Dữ liệu lịch sử 12-24 tháng" "Doanh thu, giá vốn, chi phí bán hàng, chi phí quản lý theo tháng và theo từng trung tâm chi phí."
  printf '  - %s: %s\n' "Kế hoạch nhân sự (Headcount Plan)" "Số lượng nhân sự hiện tại, lộ trình tuyển mới, tăng lương định kỳ, thưởng KPI và tỷ lệ trích bảo hiểm."
  printf '  - %s: %s\n' "Giả định vĩ mô & Đầu vào" "Biến động giá nguyên vật liệu, tỷ giá ngoại tệ, lạm phát chi phí thuê mặt bằng, lãi suất vay dự kiến."
  printf '  - %s: %s\n' "Ngân sách phòng ban đề xuất" "Đề xuất chi phí marketing, R&D, IT, vận hành từ các trưởng bộ phận kèm mục tiêu đầu ra tương ứng."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bộ Ngân sách hoạt động 12 tháng (Annual Budget Master File) chi tiết theo tháng và theo phòng ban."
  printf '%s\n' "2. [ ] Bảng tổng hợp giả định tài chính và kế hoạch nhân sự (Headcount & Payroll Budget)."
  printf '%s\n' "3. [ ] Mẫu Báo cáo phân tích chênh lệch tháng/quý (Monthly Variance Report) có cột MTD, YTD và Forecast cuối năm."
  printf '%s\n' "4. [ ] Biên bản phê duyệt ngân sách năm và ngưỡng cảnh báo vượt chi cần xin phê duyệt bổ sung."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
