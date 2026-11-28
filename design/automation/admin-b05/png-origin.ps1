$ErrorActionPreference = 'Stop'
$skillScript = 'C:/Users/Nana Kwadwo/.agents/skills/impeccable/scripts/impeccable.cmd'
$newDirs = @('design/exports/admin-B05-v0.1','.impeccable/review/admin-b05')
$count = 0
foreach ($taskDir in $newDirs) {
  foreach ($pngFile in (Get-ChildItem -LiteralPath $taskDir -File -Filter '*.png')) {
    & $skillScript embed-prompt $pngFile.FullName --prompt 'Origin: Actual export of editable DumpIt Super Admin B05 A24-A27 native FigCraft prototype, including size studies and an overview composed from those actual exports. Reuses owner-approved B01-B04 monochrome interface components. Synthetic records only. No image generation. Drawn and inspected in installed FigCraft 0.18.1 attached on port 7979.' | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "Origin metadata failed for $($pngFile.Name)" }
    $count++
  }
}
Write-Output "Recorded origin in $count new B05 PNGs."
& $skillScript embed-prompt --scan @newDirs
