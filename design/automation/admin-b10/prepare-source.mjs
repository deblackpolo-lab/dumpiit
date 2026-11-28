import fs from 'node:fs';
const p='design/automation/admin-b10/build.mjs';let s=fs.readFileSync(p,'utf8');
const replacements=[
 ["'issueQtyText'],['Inventory Admin","'issueSignedText'],['Inventory Admin"],
 ["'returnQtyText'],['Inventory Admin","'returnSignedText'],['Inventory Admin"],
 ["pair(q.body,'Reference','OPEN / GRN / ISS / RET / TRF / ADJ source',q.w);pair(q.body,'Item / unit','DET-001 · Washing detergent · containers',q.w);","pair(q.body,'Reference','GRN-DET-HIST-01',q.w,'sourceRefText');pair(q.body,'Item / unit','DET-001 · Washing detergent · containers',q.w,'sourceItemText');pair(q.body,'Quantity / movement','+8 containers',q.w,'sourceQtyText');pair(q.body,'Source → destination','Supplier → Office stores',q.w,'sourceFlowText');pair(q.body,'Actor / time','Inventory Admin',q.w,'sourceActorText');"],
 ["pair(q.body,'Affected item / quantity','TOOL-004 · 1 reusable hand tool',q.w,'selectedAsset')","pair(q.body,'Affected item / quantity','TOOL-004 · 1 reusable hand tool',q.w,'incidentAssetText')"],
 ["pair(q.body,'Last recorded custody','Office stores · Kwesi EMP-DEMO-012',q.w,'selectedCustody')","pair(q.body,'Last recorded custody','Office stores · Kwesi EMP-DEMO-012',q.w,'incidentCustodyText')"],
 ["pair(q.body,'Reported facts','Not located after last handover',q.w,'selectedFacts')","pair(q.body,'Reported facts','Not located after last handover',q.w,'incidentFactsText')"],
 ["pair(q.body,'Investigation / condition','Investigation open',q.w,'selectedCondition')","pair(q.body,'Investigation / condition','Investigation open',q.w,'incidentConditionText')"],
 ["pair(q.body,'Availability','Available',q.w,'assetAvailability')","pair(q.body,'Availability','Available',q.w,'selectedAvailability')"],
 ["A('investigationSaved',true),A('dirty',false)","W('incidentIdx == 0',[E('toolNote','investigationNote')],[E('damageNote','investigationNote')]),A('investigationSaved',true),A('dirty',false)"],
 ["pair(q.body,'Existing specialised record','DMP-M01 · Medium company-owned bin',q.w)","pair(q.body,'Existing specialised record','DMP-M01 · Medium company-owned bin',q.w,'linkedTitle')"],
 ["pair(q.body,'Custody','Office wash depot · Ready for original return',q.w)","pair(q.body,'Custody','Office wash depot · Ready for original return',q.w,'linkedCustody')"]
];
for(const[from,to]of replacements){if(!s.includes(from))throw Error('Missing source boundary: '+from.slice(0,70));s=s.replace(from,to);}fs.writeFileSync(p,s);
