#!/usr/bin/env python3
"""Python CLI runner for ai-website-builder."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    return {field: "" for field in SKILL_SPEC["requiredFields"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    missing: List[str] = []
    present: List[str] = []
    for field in SKILL_SPEC["requiredFields"]:
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    return {"slug": SKILL_SPEC["slug"], "ready": len(missing) == 0, "present": present, "missing": missing}


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    args = parser.parse_args()
    if args.template:
        Path(args.template).write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        return 0
    if args.validate:
        report = validate_payload(json.loads(Path(args.validate).read_text(encoding="utf-8")))
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    print(json.dumps({"slug": SKILL_SPEC["slug"], "title": SKILL_SPEC["title"], "fields": SKILL_SPEC["requiredFields"]}, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
