Add-Type -AssemblyName System.IO.Compression.FileSystem
$m5Archive=[IO.Compression.ZipFile]::OpenRead((Join-Path $PWD 'design/DumpIt-mobile-M5-58-60-v0.1.figcraft'))
try {
 $m5Reader=[IO.StreamReader]::new($m5Archive.GetEntry('document.json').Open())
 try { [IO.File]::WriteAllText((Join-Path $PWD 'design/automation/mobile-m5-58-60/native-current.json'),$m5Reader.ReadToEnd(),[Text.UTF8Encoding]::new($false)) }
 finally { $m5Reader.Dispose() }
} finally { $m5Archive.Dispose() }


