Add-Type -AssemblyName System.IO.Compression.FileSystem
$b02ReadArchive=[IO.Compression.ZipFile]::OpenRead((Join-Path $PWD 'design/DumpIt-Admin-B02-A07-11-v0.1.figcraft'))
try {$b02ReadStream=[IO.StreamReader]::new($b02ReadArchive.GetEntry('document.json').Open());try {[IO.File]::WriteAllText((Join-Path $PWD 'design/automation/admin-b02/saved.json'),$b02ReadStream.ReadToEnd())}finally{$b02ReadStream.Dispose()}}finally{$b02ReadArchive.Dispose()}
