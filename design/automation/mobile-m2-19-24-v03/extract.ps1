param([string]$Snapshot='native-layout.json')
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$dumpitArchive=[System.IO.Compression.ZipFile]::OpenRead((Join-Path $PWD 'design/DumpIt-mobile-M2-19-24-v0.3.figcraft'))
try {
 $dumpitReader=[System.IO.StreamReader]::new($dumpitArchive.GetEntry('document.json').Open())
 try {[System.IO.File]::WriteAllText((Join-Path $PWD ('design/automation/mobile-m2-19-24-v03/'+$Snapshot)),$dumpitReader.ReadToEnd(),[System.Text.UTF8Encoding]::new($false))} finally {$dumpitReader.Dispose()}
} finally {$dumpitArchive.Dispose()}
