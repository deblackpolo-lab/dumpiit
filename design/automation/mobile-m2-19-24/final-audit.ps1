$ErrorActionPreference = 'Stop'
$dumpitRoot = 'C:\Users\Nana Kwadwo\Documents\DumpiiT'
$dumpitEvidence = Join-Path $dumpitRoot 'design\automation\mobile-m2-19-24'
$dumpitNative = Join-Path $dumpitRoot 'design\DumpIt-mobile-M2-19-24-v0.1.figcraft'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$dumpitZip = [System.IO.Compression.ZipFile]::OpenRead($dumpitNative)
try {
    $dumpitEntry = @($dumpitZip.Entries | Where-Object { $_.Name -like '*.json' })[0]
    $dumpitReader = [System.IO.StreamReader]::new($dumpitEntry.Open())
    try { $dumpitJson = $dumpitReader.ReadToEnd() } finally { $dumpitReader.Dispose() }
    [System.IO.File]::WriteAllText((Join-Path $dumpitEvidence 'native-inspection.json'), $dumpitJson, [System.Text.UTF8Encoding]::new($false))
    $dumpitEntryName = $dumpitEntry.FullName
} finally { $dumpitZip.Dispose() }
$dumpitManifest = Get-Content -LiteralPath (Join-Path $dumpitEvidence 'preservation-before.json') -Raw | ConvertFrom-Json
$dumpitChecks = @($dumpitManifest | ForEach-Object {
    $dumpitActualHash = if (Test-Path -LiteralPath $_.Path) { (Get-FileHash -LiteralPath $_.Path -Algorithm SHA256).Hash } else { $null }
    [ordered]@{ path=$_.Path; unchanged=($dumpitActualHash -eq $_.Hash); sha256=$dumpitActualHash }
})
$dumpitPreviews = @(Get-ChildItem -LiteralPath (Join-Path $dumpitRoot 'design\exports\mobile-M2-19-24-v0.1') -Recurse -File -Filter '*.png')
$dumpitReport = [ordered]@{ native=$dumpitNative; bytes=(Get-Item -LiteralPath $dumpitNative).Length; zipJson=$dumpitEntryName; originalFiles=$dumpitChecks.Count; allOriginalsUnchanged=(@($dumpitChecks | Where-Object { !$_.unchanged }).Count -eq 0); originalChecks=$dumpitChecks; previewCount=$dumpitPreviews.Count; exports=@($dumpitPreviews.FullName) }
$dumpitReport | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath (Join-Path $dumpitEvidence 'final-audit.json') -Encoding utf8
[pscustomobject]@{bytes=$dumpitReport.bytes; zipJson=$dumpitEntryName; originalFiles=$dumpitChecks.Count; allOriginalsUnchanged=$dumpitReport.allOriginalsUnchanged; previewCount=$dumpitPreviews.Count} | ConvertTo-Json
