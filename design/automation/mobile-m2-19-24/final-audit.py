import json, zipfile, pathlib, hashlib
root=pathlib.Path(__file__).resolve().parents[3]
d=root/'design/automation/mobile-m2-19-24'
native=root/'design/DumpIt-mobile-M2-19-24-v0.1.figcraft'
with zipfile.ZipFile(native) as z:
    names=z.namelist()
    candidate=next(n for n in names if n.endswith('.json') and ('document' in n or n=='design.json'))
    data=json.loads(z.read(candidate))
(d/'native-inspection.json').write_text(json.dumps(data),encoding='utf-8')
before=json.loads((d/'preservation-before.json').read_text(encoding='utf-8-sig'))
checks=[]
for row in before:
    p=pathlib.Path(row['Path'])
    h=hashlib.sha256(p.read_bytes()).hexdigest().upper() if p.exists() else None
    checks.append({'path':str(p),'unchanged':h==row['Hash'],'sha256':h})
exports=list((root/'design/exports/mobile-M2-19-24-v0.1').rglob('*.png'))
report={'native':str(native),'bytes':native.stat().st_size,'zipJson':candidate,'nodes':len(data.get('nodes',{})),'originalFiles':len(checks),'allOriginalsUnchanged':all(c['unchanged'] for c in checks),'originalChecks':checks,'previewCount':len(exports),'exports':[str(p.relative_to(root)) for p in exports]}
(d/'final-audit.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print(json.dumps({k:v for k,v in report.items() if k not in ('originalChecks','exports')},indent=2))
