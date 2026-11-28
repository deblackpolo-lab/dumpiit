$ErrorActionPreference = 'Stop'
$taskSkill = 'C:/Users/Nana Kwadwo/.agents/skills/impeccable/scripts/impeccable.cmd'
$taskDirs = @('design/exports/admin-B10-v0.1','.impeccable/review/admin-b10')
foreach ($taskDir in $taskDirs) {
  foreach ($taskPng in (Get-ChildItem -LiteralPath $taskDir -File -Filter '*.png')) {
    & $taskSkill embed-prompt $taskPng.FullName --prompt 'Origin: Actual native FigCraft export of editable DumpIt Admin B10 A50-A55 or its numbered overview composed from those six actual exports. Approved B01-B09 monochrome components; synthetic stock, receipt, count, equipment and incident records only. Installed FigCraft0.18.1 attached on7979. No image generation, real inventory, financial posting, employee liability, provider or backend effect.' | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "Origin metadata failed: $($taskPng.Name)" }
  }
}
& $taskSkill embed-prompt --scan @taskDirs | Tee-Object -FilePath 'design/automation/admin-b10/provenance-scan.txt'
