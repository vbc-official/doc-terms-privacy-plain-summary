<#
.SYNOPSIS
PowerShell runner for standalone skill repository doc-terms-privacy-plain-summary.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/doc-terms-privacy-plain-summary'
)

$ErrorActionPreference = 'Stop'
$SkillId = '421'
$SkillSlug = 'doc-terms-privacy-plain-summary'
$RepoUrl = 'https://github.com/vbc-official/doc-terms-privacy-plain-summary.git'

$RequiredInputs = @(
    @{ Field = 'Data Collected & Sources'; Detail = 'Exact categories of personal, telemetry, or content data collected and whether optional or required.' },
    @{ Field = 'Processing Purposes & AI Usage'; Detail = 'Why each data category is used (service delivery, billing, analytics, AI model training) and legal basis if known.' },
    @{ Field = 'Third Parties & Retention'; Detail = 'Subprocessors/partners receiving data and exact retention or deletion timelines.' },
    @{ Field = 'User Controls & Jurisdiction'; Detail = 'How users export, correct, or delete data, and applicable frameworks (GDPR, CCPA, etc.).' }
)
$Checklist = @(
    'Plain-language Privacy Summary with 4-column Data Matrix, AI/Telemetry clarity, and User Rights instructions.',
    'Binding-policy cross-reference note included.',
    'Zero contradictions with supplied data-flow facts.',
    'Explicit Engineering + Legal Counsel review gate attached.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Drafting Plain-Language Privacy Summaries and Data Usage Disclosures'
            Category = 'Technical & Business Writing'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
