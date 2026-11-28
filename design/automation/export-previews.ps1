$ErrorActionPreference = 'Stop'
$dumpitDesignRoot = Split-Path -Parent $PSScriptRoot
$dumpitCli = 'C:\Users\Nana Kwadwo\AppData\Local\Programs\ArtCraft\FigCraft\figcraft-cli.exe'
$dumpitDocument = Join-Path $dumpitDesignRoot 'DumpIt-representative-v0.1.figcraft'
$dumpitExports = Join-Path $dumpitDesignRoot 'exports'
$dumpitFrames = [ordered]@{
    'customer-home' = 2
    'driver-task' = 66
    'admin-bookings' = 97
    'admin-assignment-saved' = 243
    'customer-booking-entry' = 175
    'admin-assignment' = 194
    'foundations' = 209
}
foreach ($dumpitFrame in $dumpitFrames.GetEnumerator()) {
    & $dumpitCli export $dumpitDocument --node $dumpitFrame.Value --scale 2 --out (Join-Path $dumpitExports ($dumpitFrame.Key + '.png'))
    if ($LASTEXITCODE -ne 0) { throw ('Export failed: ' + $dumpitFrame.Key) }
}
& $dumpitCli export $dumpitDocument --node 18 --format svg --out (Join-Path $dumpitDesignRoot 'assets/collection-worker.svg')
if ($LASTEXITCODE -ne 0) { throw 'Illustration export failed.' }
