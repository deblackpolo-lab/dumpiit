Add-Type -AssemblyName System.IO.Compression.FileSystem
$dumpitArchive=[IO.Compression.ZipFile]::OpenRead((Join-Path $PWD 'design/DumpIt-mobile-M4-43-45-v0.3.figcraft'))
try {
 $dumpitReader=[IO.StreamReader]::new($dumpitArchive.GetEntry('document.json').Open())
 try { [IO.File]::WriteAllText((Join-Path $PWD 'design/automation/customer-remediation-v03/native-current.json'),$dumpitReader.ReadToEnd(),[Text.UTF8Encoding]::new($false)) }
 finally { $dumpitReader.Dispose() }
} finally { $dumpitArchive.Dispose() }
