import fs from 'node:fs';const p='design/automation/admin-b10/build.mjs';let s=fs.readFileSync(p,'utf8');
const edits=[
 ["pair(q.body,'Accepted / rejected','0 / 0',q.w,'poAcceptedText'","pair(q.body,'Accepted','0',q.w,'poAcceptedText'"],
 ["pair(q.body,'Recorded / available','20 / 18',q.w,'availableText'","pair(q.body,'Available containers','18',q.w,'availableText'"],
 ["pair(r.root,'Issued / returned','0 / 0 containers',r.w,'issuedText',true);","pair(r.root,'Confirmed issued containers','0',r.w,'issuedText',true);pair(r.root,'Confirmed returned containers','0',r.w,'returnedText',true);"],
 ["pair(q.body,'Office / depot','20 / 0',q.w,'stockText',true);","pair(q.body,'Office containers','20',q.w,'stockText',true);pair(q.body,'Wash depot containers','0',q.w,'washText',true);"],
 ["const ie=B(iff,","F(iff,'Unit (must match item)',q.w,'containers','issueUnit',null);const ie=B(iff,"],
 ["const pending=note(s.content,'Correction authority'","F(fields.right,'Count unit (required)',fields.w,'containers','countUnit',[A('countUnit','containers')],'canCount');const pending=note(s.content,'Correction authority'"],
 ["E('receiptReviewRejected','rejectedQty'),A('receiptStage',1)","E('receiptReviewRejected','rejectedQty'),E('receiptReviewRef','receiptRef'),A('receiptStage',1)"],
 ["E('acceptedReceiptRef','receiptRef')","E('acceptedReceiptRef','receiptReviewRef')"],
 ["W('!issueBooked',[W('issueFail'","W('!issueBooked && issueReviewQty > 0 && issueReviewQty <= available && issueUnit == \"containers\"',[W('issueFail'"],
 ["W('!countBaselineFresh || countReviewExpected != stock'","W('!countAuthority || !countBaselineFresh || countReviewExpected != stock'"],
 ["A('damageBooked',true),A('damageStage',3)","E('acceptedDamageDescription','damageDescription'),A('damageBooked',true),A('damageStage',3)"],
 ["pair(q.body,'Original recorded quantity','20',q.w,'countExpectedText'","pair(q.body,'Original recorded quantity','20',q.w,'historyExpectedText'"],
 ["pair(q.body,'Physical counted quantity','18',q.w,'countedText'","pair(q.body,'Physical counted quantity','18',q.w,'historyCountedText'"],
 ["pair(q.body,'Reason / status','Enter discrepancy reason',q.w,'countReasonDisplay'","pair(q.body,'Reason / status','Enter discrepancy reason',q.w,'historyReasonText'"],
 ["['activeItem','','','','archivedItem']","['activeItem','showNormal','showReviewItems','showReviewItems','archivedItem']"],
 ["['','','showIssue','showReturn','showTransfer','showCountMovement']","['showBaseMovement','showBaseMovement','showIssue','showReturn','showTransfer','showCountMovement']"],
 ["[A('assetIdx',3),O('Linked asset source')]],[],[])","[A('assetIdx',3),O('Linked asset source')]],['showAssetEquipment','showAssetTool','showAssetNormal','showAssetNormal'],[])"],
 ["[A('query',1),A('queryText','Washing detergent')]","[A('query',1),A('queryText',s.num===54?'PW-001':s.num===55?'INC-TOOL-DEMO-01':'Washing detergent')]"],
 ["B(q,'Needs review',160,[A('filter',1)])","B(q,s.num===52?'Count corrections':s.num===54?'Missing / damaged':'Needs review',160,[A('filter',1)])"],
 ["B(q,'Clear',88,","B(q,'Archived',128,[A('filter',2)],'secondary');B(q,'Clear',88,"]
];
for(const[from,to]of edits){if(!s.includes(from))throw Error('Missing: '+from.slice(0,90));s=s.replace(from,to);}
const start=s.indexOf("pair(q.body,'Opening + accepted receipt'"),end=s.indexOf("pair(q.body,'Recording staff / time'",start);if(start<0||end<0)throw Error('Missing detergent reconciliation');const segment=s.slice(start,end).replaceAll('pair(q.body,','pair(dq,');s=s.slice(0,start)+"const dq=col(q.body,'Detergent quantity reconciliation',q.w,16);Y(dq,'visible','detSource');"+segment+s.slice(end);
fs.writeFileSync(p,s);
