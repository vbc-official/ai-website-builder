import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-website-builder",
  "title": "AI Website Builder - Build websites from product and layout descriptions | Tạo website từ mô tả về sản phẩm và bố cục",
  "description": "Build websites from product and layout descriptions. Tạo website từ mô tả về sản phẩm và bố cục. Target: Business Owners / Chủ doanh nghiệp.",
  "prompts": [
    "Yêu cầu tạo mới website doanh nghiệp, landing page bán hàng, trang giới thiệu sản phẩm/dịch vụ từ mô tả ý tưởng hoặc bố cục mong muốn",
    "Cần wireframe tối ưu chuyển đổi (Hero, Social Proof, Value Props, Pricing, FAQ, CTA) trước khi lập trình",
    "Muốn mã nguồn HTML/Tailwind CSS sạch, responsive mobile-first, sẵn sàng chạy thử hoặc tích hợp vào dự án"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
