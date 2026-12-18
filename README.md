# Drafting Plain-Language Privacy Summaries and Data Usage Disclosures (Soạn tóm tắt quyền riêng tư và công bố sử dụng dữ liệu dễ hiểu)

> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-terms-privacy-plain-summary` | **License:** MIT

- **EN:** Drafts plain-language privacy summaries, layered data usage disclosures, and consent copy that explain what data is collected, why, how long it is kept, and user rights - clearly noting legal review is required.
- **VI:** **Soạn tóm tắt quyền riêng tư và công bố sử dụng dữ liệu dễ hiểu** - Soạn thảo bản tóm tắt quyền riêng tư nhiều lớp và nội dung xin đồng ý dữ liệu giải thích rõ dữ liệu thu thập, mục đích, thời gian lưu trữ và quyền người dùng kèm lưu ý rà soát pháp lý.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Drafting Plain-Language Privacy Summaries and Data Usage Disclosures** (**Soạn tóm tắt quyền riêng tư và công bố sử dụng dữ liệu dễ hiểu**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Adding a human-readable 'Privacy at a Glance' summary alongside formal Privacy Policy or Terms of Service.
- Writing just-in-time data collection disclosures, cookie banners, or AI data-training opt-out explanations.
- Translating dense legal privacy clauses into transparent, trust-building user documentation.

**Sample Prompts (EN / VI):**
- *"Use `doc-terms-privacy-plain-summary` to execute Drafting Plain-Language Privacy Summaries and Data Usage Disclosures for my current project."*
- *"Áp dụng skill `doc-terms-privacy-plain-summary` (Soạn tóm tắt quyền riêng tư và công bố sử dụng dữ liệu dễ hiểu) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Drafting Plain-Language Privacy Summaries and Data Usage Disclosures."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Radical transparency: users should understand what data you collect, why, who sees it, and how to delete it in under 2 minutes.
- Layered disclosure: pair a scannable plain-language summary table with direct links to the binding legal clauses.
- Not legal advice: always align strictly with actual engineering data flows and flag the draft for qualified legal counsel sign-off.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Data Collected & Sources** | Exact categories of personal, telemetry, or content data collected and whether optional or required. |
| **Processing Purposes & AI Usage** | Why each data category is used (service delivery, billing, analytics, AI model training) and legal basis if known. |
| **Third Parties & Retention** | Subprocessors/partners receiving data and exact retention or deletion timelines. |
| **User Controls & Jurisdiction** | How users export, correct, or delete data, and applicable frameworks (GDPR, CCPA, etc.). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Data Collected & Sources": "<Exact categories of personal, telemetry, or cont>",
  "Processing Purposes & AI Usage": "<Why each data category is used (service delivery>",
  "Third Parties & Retention": "<Subprocessors/partners receiving data and exact >",
  "User Controls & Jurisdiction": "<How users export, correct, or delete data, and a>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Build the 'At-a-Glance' Data Matrix
  - Create a clean 4-column table: `Data Category`, `Why We Collect It`, `Shared With`, and `Retention Period`.
  - Explicitly state what you do NOT do (e.g., 'We never sell personal data' or 'We do not train models on private workspace files' - only if verified true).

### Step 2: Write Plain-Language Purpose & AI Disclosures
  - Explain each data use in concrete, everyday terms rather than vague catch-alls ('to improve our services').
  - If AI features process user inputs, state clearly whether inputs are sent to third-party LLM providers, retention windows, and opt-out controls.

### Step 3: Detail User Rights and Self-Serve Controls
  - Provide exact, clickable paths or email addresses for access, export, correction, opt-out, and account deletion requests.
  - State the expected response SLA (e.g., 'within 30 days').

### Step 4: Pair with Legal Binding Notice
  - Include a clear note at the top: 'This summary helps you understand our practices quickly; the full [Privacy Policy] remains the binding legal document.'
  - Ensure zero contradiction between the plain summary and the underlying legal text.

### Step 5: Flag for Legal and Engineering Verification
  - Attach a verification checklist for Engineering confirming actual telemetry, subprocessors, and retention schedules match the table.
  - Flag the completed draft for qualified Legal Counsel sign-off before publication.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Zero Dark Patterns: Consent and opt-out copy must give equal visual weight to 'Accept' and 'Decline/Manage'.
- Specificity Rule: Never write 'trusted partners' without naming categories or linking to the live subprocessor list.
- Counsel Gate: Every privacy/terms draft must include an explicit disclaimer that it requires qualified legal review before publication.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Making broad 'we never collect X' promises that contradict actual analytics SDKs or error loggers.
- [!] Burying deletion instructions or requiring 5 support emails for simple opt-outs.
- [!] Using vague 'may collect' and 'may share' language for every category instead of stating actual practices.

### Verification Checklist
- [ ] Plain-language Privacy Summary with 4-column Data Matrix, AI/Telemetry clarity, and User Rights instructions.
- [ ] Binding-policy cross-reference note included.
- [ ] Zero contradictions with supplied data-flow facts.
- [ ] Explicit Engineering + Legal Counsel review gate attached.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/doc-terms-privacy-plain-summary.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\doc-terms-privacy-plain-summary` (Windows) or `~/.gemini/config/plugins/doc-terms-privacy-plain-summary` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/doc-terms-privacy-plain-summary/` into `.agents/skills/doc-terms-privacy-plain-summary` or `.claude/skills/doc-terms-privacy-plain-summary`.

### Repository Layout / Cấu trúc tệp
```text
doc-terms-privacy-plain-summary/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/doc-terms-privacy-plain-summary/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
