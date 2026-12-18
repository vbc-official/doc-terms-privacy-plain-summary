---
name: doc-terms-privacy-plain-summary
description: >-
  Use when: Adding a human-readable 'Privacy at a Glance' summary alongside formal Privacy Policy or Terms of Service. Drafts plain-language privacy summaries, layered data usage disclosures, and consent copy that explain what data is collected, why, how long it is kept, and user rights - clearly noting legal review is required. Produces: Plain-language Privacy Summary with 4-column Data Matrix, AI/Telemetry clarity, and User Rights instructions. | Kích hoạt khi cần: Soạn tóm tắt quyền riêng tư và công bố sử dụng dữ liệu dễ hiểu - Soạn thảo bản tóm tắt quyền riêng tư nhiều lớp và nội dung xin đồng ý dữ liệu giải thích rõ dữ liệu thu thập, mục đích, thời gian lưu trữ và quyền người dùng kèm lưu ý rà soát pháp lý..
---

# Drafting Plain-Language Privacy Summaries and Data Usage Disclosures (Soạn tóm tắt quyền riêng tư và công bố sử dụng dữ liệu dễ hiểu)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-terms-privacy-plain-summary`
> **VI Summary:** Soạn thảo bản tóm tắt quyền riêng tư nhiều lớp và nội dung xin đồng ý dữ liệu giải thích rõ dữ liệu thu thập, mục đích, thời gian lưu trữ và quyền người dùng kèm lưu ý rà soát pháp lý.

## 1. When to Use / Khi nào kích hoạt
- Adding a human-readable 'Privacy at a Glance' summary alongside formal Privacy Policy or Terms of Service.
- Writing just-in-time data collection disclosures, cookie banners, or AI data-training opt-out explanations.
- Translating dense legal privacy clauses into transparent, trust-building user documentation.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Radical transparency: users should understand what data you collect, why, who sees it, and how to delete it in under 2 minutes.
- Layered disclosure: pair a scannable plain-language summary table with direct links to the binding legal clauses.
- Not legal advice: always align strictly with actual engineering data flows and flag the draft for qualified legal counsel sign-off.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Data Collected & Sources** | Exact categories of personal, telemetry, or content data collected and whether optional or required. |
| **Processing Purposes & AI Usage** | Why each data category is used (service delivery, billing, analytics, AI model training) and legal basis if known. |
| **Third Parties & Retention** | Subprocessors/partners receiving data and exact retention or deletion timelines. |
| **User Controls & Jurisdiction** | How users export, correct, or delete data, and applicable frameworks (GDPR, CCPA, etc.). |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Zero Dark Patterns: Consent and opt-out copy must give equal visual weight to 'Accept' and 'Decline/Manage'.
- Specificity Rule: Never write 'trusted partners' without naming categories or linking to the live subprocessor list.
- Counsel Gate: Every privacy/terms draft must include an explicit disclaimer that it requires qualified legal review before publication.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Making broad 'we never collect X' promises that contradict actual analytics SDKs or error loggers.
- [!] Burying deletion instructions or requiring 5 support emails for simple opt-outs.
- [!] Using vague 'may collect' and 'may share' language for every category instead of stating actual practices.

### Verification Checklist
- [ ] Plain-language Privacy Summary with 4-column Data Matrix, AI/Telemetry clarity, and User Rights instructions.
- [ ] Binding-policy cross-reference note included.
- [ ] Zero contradictions with supplied data-flow facts.
- [ ] Explicit Engineering + Legal Counsel review gate attached.
