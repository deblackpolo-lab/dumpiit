Add-Type -AssemblyName System.IO.Compression.FileSystem
$b01v02Archive=[IO.Compression.ZipFile]::OpenRead((Join-Path $PWD 'design/DumpIt-Admin-B01-A01-06-v0.2.figcraft'))
try {$b01v02Reader=[IO.StreamReader]::new($b01v02Archive.GetEntry('document.json').Open());try {[IO.File]::WriteAllText((Join-Path $PWD 'design/automation/admin-b01-v02/saved.json'),$b01v02Reader.ReadToEnd())}finally{$b01v02Reader.Dispose()}}finally{$b01v02Archive.Dispose()}
