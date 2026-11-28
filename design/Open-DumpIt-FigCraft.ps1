# Visible attached-mode launcher. Never closes an existing FigCraft process.
$ErrorActionPreference = 'Stop'
$dumpitExe = 'C:\Users\Nana Kwadwo\AppData\Local\Programs\ArtCraft\FigCraft\figcraft.exe'
$dumpitNativeFile = Join-Path $PSScriptRoot 'DumpIt-mobile-M4-37-42-v0.2.figcraft'
$dumpitListeners = @(Get-NetTCPConnection -LocalPort 7979 -State Listen -ErrorAction SilentlyContinue)
if ($dumpitListeners.Count) {
    foreach ($dumpitListener in $dumpitListeners) {
        $dumpitOwner = Get-Process -Id $dumpitListener.OwningProcess -ErrorAction Stop
        if ($dumpitOwner.Path -ne $dumpitExe) { throw 'Port 7979 belongs to another application. No changes made.' }
    }
    Write-Output 'FigCraft is already listening on control port 7979. Reuse its open window.'
    return
}
if (Get-Process -Name figcraft -ErrorAction SilentlyContinue) {
    throw 'FigCraft is open without port 7979. Save your work and close it normally, then run this launcher again.'
}
if (!(Test-Path -LiteralPath $dumpitExe)) { throw 'The verified FigCraft installation is no longer at its recorded path.' }
if (!(Test-Path -LiteralPath $dumpitNativeFile)) { throw 'The native DumpIt design file is missing.' }
Start-Process -FilePath $dumpitExe -ArgumentList '--control','7979',('"' + $dumpitNativeFile + '"') -WindowStyle Normal
