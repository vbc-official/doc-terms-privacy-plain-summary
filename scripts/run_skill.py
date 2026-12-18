#!/usr/bin/env python3
"""Python runner and input validator for doc-terms-privacy-plain-summary."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "421",
  "slug": "doc-terms-privacy-plain-summary",
  "title": "Drafting Plain-Language Privacy Summaries and Data Usage Disclosures",
  "description": "Drafts plain-language privacy summaries, layered data usage disclosures, and consent copy that explain what data is collected, why, how long it is kept, and user rights - clearly noting legal review is required.",
  "category": "Technical & Business Writing",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Data Collected & Sources",
      "detail": "Exact categories of personal, telemetry, or content data collected and whether optional or required."
    },
    {
      "field": "Processing Purposes & AI Usage",
      "detail": "Why each data category is used (service delivery, billing, analytics, AI model training) and legal basis if known."
    },
    {
      "field": "Third Parties & Retention",
      "detail": "Subprocessors/partners receiving data and exact retention or deletion timelines."
    },
    {
      "field": "User Controls & Jurisdiction",
      "detail": "How users export, correct, or delete data, and applicable frameworks (GDPR, CCPA, etc.)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Build the 'At-a-Glance' Data Matrix",
      "actions": [
        "Create a clean 4-column table: `Data Category`, `Why We Collect It`, `Shared With`, and `Retention Period`.",
        "Explicitly state what you do NOT do (e.g., 'We never sell personal data' or 'We do not train models on private workspace files' - only if verified true)."
      ]
    },
    {
      "stepTitle": "Write Plain-Language Purpose & AI Disclosures",
      "actions": [
        "Explain each data use in concrete, everyday terms rather than vague catch-alls ('to improve our services').",
        "If AI features process user inputs, state clearly whether inputs are sent to third-party LLM providers, retention windows, and opt-out controls."
      ]
    },
    {
      "stepTitle": "Detail User Rights and Self-Serve Controls",
      "actions": [
        "Provide exact, clickable paths or email addresses for access, export, correction, opt-out, and account deletion requests.",
        "State the expected response SLA (e.g., 'within 30 days')."
      ]
    },
    {
      "stepTitle": "Pair with Legal Binding Notice",
      "actions": [
        "Include a clear note at the top: 'This summary helps you understand our practices quickly; the full [Privacy Policy] remains the binding legal document.'",
        "Ensure zero contradiction between the plain summary and the underlying legal text."
      ]
    },
    {
      "stepTitle": "Flag for Legal and Engineering Verification",
      "actions": [
        "Attach a verification checklist for Engineering confirming actual telemetry, subprocessors, and retention schedules match the table.",
        "Flag the completed draft for qualified Legal Counsel sign-off before publication."
      ]
    }
  ],
  "rules": [
    "Zero Dark Patterns: Consent and opt-out copy must give equal visual weight to 'Accept' and 'Decline/Manage'.",
    "Specificity Rule: Never write 'trusted partners' without naming categories or linking to the live subprocessor list.",
    "Counsel Gate: Every privacy/terms draft must include an explicit disclaimer that it requires qualified legal review before publication."
  ],
  "pitfalls": [
    "Making broad 'we never collect X' promises that contradict actual analytics SDKs or error loggers.",
    "Burying deletion instructions or requiring 5 support emails for simple opt-outs.",
    "Using vague 'may collect' and 'may share' language for every category instead of stating actual practices."
  ],
  "checklist": [
    "Plain-language Privacy Summary with 4-column Data Matrix, AI/Telemetry clarity, and User Rights instructions.",
    "Binding-policy cross-reference note included.",
    "Zero contradictions with supplied data-flow facts.",
    "Explicit Engineering + Legal Counsel review gate attached."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def export_markdown_report(payload: Dict[str, Any], out_path: Path) -> None:
    """Write a complete Markdown audit and checklist report to disk."""
    validation = validate_payload(payload)
    sections = [
        render_runbook(payload),
        "",
        "## Readiness Assessment",
        f"- Ready: {validation['ready']}",
        f"- Readiness Score: {validation['readinessPercent']}%",
        f"- Missing Fields: {', '.join(validation['missingFields']) or 'None'}",
        "",
        "## Key Rules & Guardrails",
    ]
    for rule in SKILL_SPEC["rules"]:
        sections.append(f"- {rule}")
    sections.append("")
    sections.append("## Common Pitfalls")
    for pitfall in SKILL_SPEC["pitfalls"]:
        sections.append(f"- {pitfall}")
    out_path.write_text("\n".join(sections) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
