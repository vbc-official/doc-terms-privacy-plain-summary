#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
