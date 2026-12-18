<#
.SYNOPSIS
PowerShell runner for standalone skill repository fin-annual-budgeting-variance.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/fin-annual-budgeting-variance'
)

$ErrorActionPreference = 'Stop'
$SkillId = '227'
$SkillSlug = 'fin-annual-budgeting-variance'
$RepoUrl = 'https://github.com/vbc-official/fin-annual-budgeting-variance.git'

$RequiredInputs = @(
    @{ Field = 'Mục tiêu chiến lược năm tới'; Detail = 'Tăng trưởng doanh thu mục tiêu, biên EBITDA kỳ vọng, kế hoạch mở rộng sản phẩm hoặc chi nhánh.' },
    @{ Field = 'Dữ liệu lịch sử 12-24 tháng'; Detail = 'Doanh thu, giá vốn, chi phí bán hàng, chi phí quản lý theo tháng và theo từng trung tâm chi phí.' },
    @{ Field = 'Kế hoạch nhân sự (Headcount Plan)'; Detail = 'Số lượng nhân sự hiện tại, lộ trình tuyển mới, tăng lương định kỳ, thưởng KPI và tỷ lệ trích bảo hiểm.' },
    @{ Field = 'Giả định vĩ mô & Đầu vào'; Detail = 'Biến động giá nguyên vật liệu, tỷ giá ngoại tệ, lạm phát chi phí thuê mặt bằng, lãi suất vay dự kiến.' },
    @{ Field = 'Ngân sách phòng ban đề xuất'; Detail = 'Đề xuất chi phí marketing, R&D, IT, vận hành từ các trưởng bộ phận kèm mục tiêu đầu ra tương ứng.' }
)
$Checklist = @(
    'Bộ Ngân sách hoạt động 12 tháng (Annual Budget Master File) chi tiết theo tháng và theo phòng ban.',
    'Bảng tổng hợp giả định tài chính và kế hoạch nhân sự (Headcount & Payroll Budget).',
    'Mẫu Báo cáo phân tích chênh lệch tháng/quý (Monthly Variance Report) có cột MTD, YTD và Forecast cuối năm.',
    'Biên bản phê duyệt ngân sách năm và ngưỡng cảnh báo vượt chi cần xin phê duyệt bổ sung.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Lập Ngân sách hoạt động năm và phân tích chênh lệch (Budget Variance)'
            Category = 'Tài chính Doanh nghiệp, Dòng tiền & Gọi vốn'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
