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
