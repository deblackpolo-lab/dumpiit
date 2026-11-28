Add-Type -AssemblyName System.IO.Compression.FileSystem
$b01Archive=[IO.Compression.ZipFile]::OpenRead((Join-Path $PWD 'design/DumpIt-Admin-B01-A01-06-v0.1.figcraft'))
try {$b01Reader=[IO.StreamReader]::new($b01Archive.GetEntry('document.json').Open());try {[IO.File]::WriteAllText((Join-Path $PWD 'design/automation/admin-b01/saved.json'),$b01Reader.ReadToEnd())}finally{$b01Reader.Dispose()}}finally{$b01Archive.Dispose()}
