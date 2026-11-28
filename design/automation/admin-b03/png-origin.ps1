$ErrorActionPreference = 'Stop'
$skillScript = 'C:/Users/Nana Kwadwo/.agents/skills/impeccable/scripts/impeccable.cmd'
$newDirs = @('design/exports/admin-B03-v0.1','.impeccable/review/admin-b03')
$count = 0
foreach ($taskDir in $newDirs) {
  foreach ($pngFile in (Get-ChildItem -LiteralPath $taskDir -File -Filter '*.png')) {
    & $skillScript embed-prompt $pngFile.FullName --prompt 'Origin: Actual export of the editable DumpIt Super Admin B03 A12-A17 FigCraft prototype. Reuses owner-approved B01/B02 interface components and original approved catalogue artwork. Synthetic fixtures; no image generation. Authoring and inspection in the installed FigCraft0.18.1 attached on port7979.' | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "Origin metadata failed for $($pngFile.Name)" }
    $count++
  }
}
Write-Output "Recorded origin in $count new B03 PNG files."
& $skillScript embed-prompt --scan @newDirs
