$ErrorActionPreference = 'Stop'
$taskSkill = 'C:/Users/Nana Kwadwo/.agents/skills/impeccable/scripts/impeccable.cmd'
$taskDirs = @('design/exports/admin-B09-v0.1','.impeccable/review/admin-b09')
foreach ($taskDir in $taskDirs) {
  foreach ($taskPng in (Get-ChildItem -LiteralPath $taskDir -File -Filter '*.png')) {
    & $taskSkill embed-prompt $taskPng.FullName --prompt 'Origin: Actual native FigCraft export of editable DumpIt Super Admin B09 A46-A49, or its numbered overview composed from those four actual exports. Uses approved B01-B08 monochrome components, synthetic salary/advance/float/account records only. Installed FigCraft0.18.1 attached on7979. No image generation, frontend, payroll, bank or provider effect.' | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "Origin metadata failed: $($taskPng.Name)" }
  }
}
foreach ($taskPng in (Get-ChildItem -LiteralPath 'design/automation/admin-b09/b08-evidence' -File -Filter '*.png')) {
  & $taskSkill embed-prompt $taskPng.FullName --prompt 'Origin: Actual focused verification export from a working copy of the saved approved DumpIt Admin B08 v0.2 native FigCraft document. Six main renders and their fresh overview composition were compared with existing delivered previews. Source B08 documents and evidence preserved; no image generation or live financial effect.' | Out-Null
  if ($LASTEXITCODE -ne 0) { throw "B08 verification origin failed: $($taskPng.Name)" }
}
& $taskSkill embed-prompt --scan @taskDirs 'design/automation/admin-b09/b08-evidence'
