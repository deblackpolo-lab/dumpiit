$m6SkillCommand='C:/Users/Nana Kwadwo/.agents/skills/impeccable/scripts/impeccable.cmd'
$m6Plan=Get-Content -LiteralPath 'design/automation/mobile-m5-52-57/export-plan.json' -Raw | ConvertFrom-Json
$m6Embedded=0
foreach($m6Preview in $m6Plan.plans){
 $m6Origin='Source: editable FigCraft document design/DumpIt-mobile-M5-52-57-v0.1.figcraft; layer '+$m6Preview.id+'; fixture '+$m6Preview.key+'; exported with installed FigCraft 0.18.1. Synthetic prototype review. No image generation.'
 $m6Result=& $m6SkillCommand embed-prompt $m6Preview.path --prompt $m6Origin 2>&1
 if($LASTEXITCODE -ne 0){throw ($m6Result -join "`n")}
 $m6Embedded++
}
Write-Output ('Embedded origins: '+$m6Embedded)
& $m6SkillCommand embed-prompt --scan 'design/exports/mobile-M5-52-57-v0.1'
