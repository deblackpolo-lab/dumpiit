$ErrorActionPreference = 'Stop'
$skillScript = 'C:/Users/Nana Kwadwo/.agents/skills/impeccable/scripts/impeccable.cmd'
$newDirs = @('design/exports/admin-B04-v0.1','.impeccable/review/admin-b04')
$count = 0
foreach ($taskDir in $newDirs) {
  foreach ($pngFile in (Get-ChildItem -LiteralPath $taskDir -File -Filter '*.png')) {
    & $skillScript embed-prompt $pngFile.FullName --prompt 'Origin: Actual export of editable DumpIt Super Admin B04 A18-A23 FigCraft prototype. Reuses owner-approved B01/B02/B03 interface components. Synthetic sample records only. No image generation. Drawn and inspected in installed FigCraft0.18.1 attached on port7979.' | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "Origin metadata failed for $($pngFile.Name)" }
    $count++
  }
}
Write-Output "Recorded origin in $count new B04 PNGs."
& $skillScript embed-prompt --scan @newDirs
