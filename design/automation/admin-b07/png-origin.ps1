$ErrorActionPreference = 'Stop'
$skillScript = 'C:/Users/Nana Kwadwo/.agents/skills/impeccable/scripts/impeccable.cmd'
$newDirs = @('design/exports/admin-B07-v0.1','.impeccable/review/admin-b07')
$count = 0
foreach ($taskDir in $newDirs) {
  foreach ($pngFile in (Get-ChildItem -LiteralPath $taskDir -File -Filter '*.png')) {
    & $skillScript embed-prompt $pngFile.FullName --prompt 'Origin: Actual export of editable DumpIt Super Admin B07 A34-A39 native FigCraft prototype, including size studies, financial states and overview composed from the six actual main exports. Reuses owner-approved B01-B06 monochrome components. Synthetic financial records only; no live money or integrations. No image generation. Drawn, inspected and played in installed FigCraft 0.18.1 attached on port 7979.' | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "Origin metadata failed for $($pngFile.Name)" }
    $count++
  }
}
Write-Output "Recorded origin in $count new B07 PNGs."
& $skillScript embed-prompt --scan @newDirs
