#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
