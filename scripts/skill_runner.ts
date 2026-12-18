import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "227",
  "slug": "fin-annual-budgeting-variance",
  "title": "Lập Ngân sách hoạt động năm và phân tích chênh lệch (Budget Variance)",
  "description": "Thiết lập quy trình lập ngân sách hoạt động hằng năm (Annual Operating Budget) từ mục tiêu chiến lược đến từng phòng ban, đồng thời triển khai cơ chế theo dõi và phân tích chênh lệch Thực tế so với Ngân sách (Actual vs Budget).",
  "category": "Tài chính Doanh nghiệp, Dòng tiền & Gọi vốn",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Mục tiêu chiến lược năm tới",
      "detail": "Tăng trưởng doanh thu mục tiêu, biên EBITDA kỳ vọng, kế hoạch mở rộng sản phẩm hoặc chi nhánh."
    },
    {
      "field": "Dữ liệu lịch sử 12-24 tháng",
      "detail": "Doanh thu, giá vốn, chi phí bán hàng, chi phí quản lý theo tháng và theo từng trung tâm chi phí."
    },
    {
      "field": "Kế hoạch nhân sự (Headcount Plan)",
      "detail": "Số lượng nhân sự hiện tại, lộ trình tuyển mới, tăng lương định kỳ, thưởng KPI và tỷ lệ trích bảo hiểm."
    },
    {
      "field": "Giả định vĩ mô & Đầu vào",
      "detail": "Biến động giá nguyên vật liệu, tỷ giá ngoại tệ, lạm phát chi phí thuê mặt bằng, lãi suất vay dự kiến."
    },
    {
      "field": "Ngân sách phòng ban đề xuất",
      "detail": "Đề xuất chi phí marketing, R&D, IT, vận hành từ các trưởng bộ phận kèm mục tiêu đầu ra tương ứng."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Ban hành khung định hướng Top-Down và giả định chung",
      "actions": [
        "Tổng hợp mục tiêu tăng trưởng doanh thu, lợi nhuận gộp và trần chi phí từ Ban Giám đốc làm khung tham chiếu (Budget Guidelines).",
        "Thống nhất bộ giả định tài chính dùng chung cho toàn công ty: tỷ giá, mức tăng lương bình quân, đơn giá nguyên liệu, chi phí vốn."
      ]
    },
    {
      "stepTitle": "Xây dựng ngân sách doanh thu và giá vốn theo động lực (Driver-based)",
      "actions": [
        "Phân rã doanh thu theo sản phẩm, kênh bán hàng và yếu tố mùa vụ (sản lượng x đơn giá bình quân - chiết khấu).",
        "Tính giá vốn hàng bán (COGS) dựa trên định mức tiêu hao nguyên vật liệu, nhân công trực tiếp và biến động giá đầu vào."
      ]
    },
    {
      "stepTitle": "Tổng hợp ngân sách chi phí OpEx và CapEx từ các bộ phận (Bottom-Up)",
      "actions": [
        "Thu thập đề xuất chi phí bán hàng, marketing, hành chính nhân sự và đầu tư tài sản cố định từ từng trưởng phòng ban.",
        "Tổ chức phiên phản biện ngân sách (Budget Review) để cắt giảm các khoản chi chưa gắn với chỉ tiêu đầu ra (ROI/KPI)."
      ]
    },
    {
      "stepTitle": "Hợp nhất báo cáo ngân sách năm và chốt đường cơ sở (Baseline)",
      "actions": [
        "Ghép nối ngân sách P&L, bảng cân đối dự kiến và dòng tiền 12 tháng để kiểm tra tính cân đối nguồn vốn.",
        "Trình Hội đồng quản trị hoặc Ban Giám đốc phê duyệt phiên bản chính thức (Locked Budget Baseline)."
      ]
    },
    {
      "stepTitle": "Theo dõi hàng tháng và phân tích chênh lệch (Variance Analysis)",
      "actions": [
        "So sánh số Thực tế (Actual) với Ngân sách (Budget) theo cả tháng hiện tại và lũy kế từ đầu năm (YTD).",
        "Phân tách chênh lệch thành Ảnh hưởng Giá/Chi phí đơn vị (Price/Rate Variance) và Ảnh hưởng Sản lượng (Volume Variance) kèm giải trình."
      ]
    }
  ],
  "rules": [
    "Chênh lệch ngân sách (Variance) = Thực tế (Actual) - Ngân sách (Budget); quy ước Favorable (Tốt) nếu Doanh thu cao hơn hoặc Chi phí thấp hơn kế hoạch.",
    "Chênh lệch sản lượng (Volume Variance) = (Sản lượng thực tế - Sản lượng kế hoạch) x Đơn giá/Biên lợi nhuận kế hoạch.",
    "Chênh lệch giá bán (Price Variance) = (Đơn giá thực tế - Đơn giá kế hoạch) x Sản lượng thực tế."
  ],
  "pitfalls": [
    "Chia đều ngân sách năm cho 12 tháng (chia 12) mà bỏ qua tính mùa vụ của ngành bán lẻ, du lịch, xây dựng hoặc B2B.",
    "Tình trạng phòng ban 'thổi phồng' dự toán chi phí để an toàn hoặc cố tiêu cho hết ngân sách cuối năm (Use-it-or-lose-it).",
    "Chỉ báo cáo chênh lệch phần trăm mà không phân tách rõ nguyên nhân do giá đầu vào tăng hay do sử dụng lãng phí."
  ],
  "checklist": [
    "Bộ Ngân sách hoạt động 12 tháng (Annual Budget Master File) chi tiết theo tháng và theo phòng ban.",
    "Bảng tổng hợp giả định tài chính và kế hoạch nhân sự (Headcount & Payroll Budget).",
    "Mẫu Báo cáo phân tích chênh lệch tháng/quý (Monthly Variance Report) có cột MTD, YTD và Forecast cuối năm.",
    "Biên bản phê duyệt ngân sách năm và ngưỡng cảnh báo vượt chi cần xin phê duyệt bổ sung."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
