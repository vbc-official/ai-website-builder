# AI Website Builder

> **EN:** Build websites from product and layout descriptions | **VI:** Tạo website từ mô tả về sản phẩm và bố cục
> **Target Users / Đối tượng:** Business Owners / Chủ doanh nghiệp | **Group:** Priority #2 (AI Website Builder) | **Categories:** `Trending, Popular, Development, Business`

Build websites from product and layout descriptions. Tạo website từ mô tả về sản phẩm và bố cục.

---

## When to Use / Khi nào sử dụng

- Yêu cầu **tạo mới website doanh nghiệp, landing page bán hàng, trang giới thiệu sản phẩm/dịch vụ** từ mô tả ý tưởng hoặc bố cục mong muốn.
- Cần **wireframe tối ưu chuyển đổi** (Hero, Social Proof, Value Props, Pricing, FAQ, CTA) trước khi lập trình.
- Muốn **mã nguồn HTML/Tailwind CSS sạch, responsive mobile-first**, sẵn sàng chạy thử hoặc tích hợp vào dự án.
- Cần bổ sung **SEO Meta, OpenGraph, Schema cơ bản** và các điểm chạm chuyển đổi phổ biến tại Việt Nam (Zalo OA, Hotline, Form tư vấn, MST).

## Workflow / Quy trình thực hiện

1. Checklist Tín hiệu Uy tín & Kỹ thuật Bắt buộc

## Inside This Skill / Tài liệu bên trong

- [skills/ai-website-builder/SKILL.md](./skills/ai-website-builder/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-website-builder/references/templates.md](./skills/ai-website-builder/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-website-builder.git
```

### Antigravity (Plugin)
Copy `ai-website-builder/` into your plugins directory / Chép thư mục `ai-website-builder/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-website-builder\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-website-builder/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-website-builder/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-website-builder/SKILL.md` and bilingual templates in `skills/ai-website-builder/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Yêu cầu tạo mới website doanh nghiệp, landing page bán hàng, trang giới thiệu sản phẩm/dịch vụ từ mô tả ý tưởng hoặc bố cục mong muốn"*
- *"Cần wireframe tối ưu chuyển đổi (Hero, Social Proof, Value Props, Pricing, FAQ, CTA) trước khi lập trình"*
- *"Muốn mã nguồn HTML/Tailwind CSS sạch, responsive mobile-first, sẵn sàng chạy thử hoặc tích hợp vào dự án"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
