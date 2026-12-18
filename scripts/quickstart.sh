#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="421"
SKILL_SLUG="doc-terms-privacy-plain-summary"
REPO_URL="https://github.com/vbc-official/doc-terms-privacy-plain-summary.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Data Collected & Sources" "Exact categories of personal, telemetry, or content data collected and whether optional or required."
  printf '  - %s: %s\n' "Processing Purposes & AI Usage" "Why each data category is used (service delivery, billing, analytics, AI model training) and legal basis if known."
  printf '  - %s: %s\n' "Third Parties & Retention" "Subprocessors/partners receiving data and exact retention or deletion timelines."
  printf '  - %s: %s\n' "User Controls & Jurisdiction" "How users export, correct, or delete data, and applicable frameworks (GDPR, CCPA, etc.)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Plain-language Privacy Summary with 4-column Data Matrix, AI/Telemetry clarity, and User Rights instructions."
  printf '%s\n' "2. [ ] Binding-policy cross-reference note included."
  printf '%s\n' "3. [ ] Zero contradictions with supplied data-flow facts."
  printf '%s\n' "4. [ ] Explicit Engineering + Legal Counsel review gate attached."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
