$ErrorActionPreference = 'Stop'
$skillScript = 'C:/Users/Nana Kwadwo/.agents/skills/impeccable/scripts/impeccable.cmd'
$newDirs = @('design/exports/admin-B06-v0.1','.impeccable/review/admin-b06')
$count = 0
foreach ($taskDir in $newDirs) {
  foreach ($pngFile in (Get-ChildItem -LiteralPath $taskDir -File -Filter '*.png')) {
    & $skillScript embed-prompt $pngFile.FullName --prompt 'Origin: Actual export of editable DumpIt Super Admin B06 A28-A33 native FigCraft prototype, including size studies and an overview composed from those actual exports. Reuses owner-approved B01-B05 monochrome interface components. Synthetic records only. No image generation. Drawn and inspected in installed FigCraft 0.18.1 attached on port 7979.' | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "Origin metadata failed for $($pngFile.Name)" }
    $count++
  }
}
Write-Output "Recorded origin in $count new B06 PNGs."
& $skillScript embed-prompt --scan @newDirs
