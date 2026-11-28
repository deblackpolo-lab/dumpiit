import fs from'node:fs';const p='design/automation/admin-b08/build.mjs';let s=fs.readFileSync(p,'utf8');function r(a,b){if(!s.includes(a))throw Error('Missing final preflight '+a.slice(0,80));s=s.replace(a,b);}
r('Object.assign(D,{invoiceWrite:true,','Object.assign(D,{cancelConfirmed:false,cleanDueText:\'300.00\',noPurchaseDueText:\'0.00\',invoiceWrite:true,');
r("i===1?'repairDueText':i===3?'fuelDueText':null","i===1?'repairDueText':i===2?'cleanDueText':i===3?'fuelDueText':'noPurchaseDueText'");
r("[A('formPaymentEvidence',true)],'expenseWrite'","[A('formPaymentEvidence',true),A('accountAvailable',true)],'financeRead'");
r("[A('receiptQty',60)],'receiveWrite'","[W('receiptOrder == 2',[A('receiptQty',40)],[W('receiptCurrentReceived == 0',[A('receiptQty',60)],[A('receiptQty',40)])])],'receiveWrite'");
r("[A('receiptReject',5)],'receiveWrite'","[W('receiptReject == 0',[A('receiptReject',5)],[A('receiptReject',0)])],'receiveWrite'");
r("['receiptInspection && receiptPhysical'","['receiptReject == 0 || receiptReason != \"\"','Explain any rejected units before acceptance.'],['receiptInspection && receiptPhysical'");
r("[W('payTarget <= 1',[A('payAmount',200000)],[A('payAmount',20000)])]","[W('payTarget <= 1',[A('payAmount',200000)],[W('payTarget == 2',[A('payAmount',20000)],[A('payAmount',15000)])])]");
r("'payAccountText',[],'payWrite'","'payAccountText',[A('accountAvailable',true)],'payWrite'");
r("B(q.root,'Cancel remaining order',q.w,[W('orderStage >= 1'","F(q.root,'Cancellation reason (required)',q.w,'','orderReason',[A('orderReason','Supplier cannot fulfil the remaining delivery')],'procWrite');B(q.root,'Confirm retained goods and obligations',q.w,[A('cancelConfirmed',true)],'secondary','procWrite');B(q.root,'Cancel remaining order',q.w,[W('orderStage >= 1 && orderReason != \"\" && cancelConfirmed'");
r("B(q.root,'Deactivate for new purchases'","note(q.root,'Deactivation not accepted','Enter a reason and confirm that existing invoices and history remain.',q.w,'contactError');B(q.root,'Deactivate for new purchases'");
r("B(q.root,'Record outgoing payment',q.w,startPayment","B(q.root,'Review payment reference',q.w,startPayment,'secondary','payWrite','payIdle');B(q.root,'Record outgoing payment',q.w,startPayment");
r("B(q.root,'Open source history',q.w","B(q.root,'Open existing payment source',q.w,[W('payBooked',[A('payStage',2),O('Outgoing payment')])],'secondary','financeRead');B(q.root,'Open source history',q.w");
r("const auto=n=>", "calc.push(W('financeRead',[A('cleanDueText','300.00'),A('noPurchaseDueText','0.00')],[A('cleanDueText','Restricted'),A('noPurchaseDueText','Restricted')]));\nconst auto=n=>");
// Apply status effects before rendering, but keep same-reference guard behaviour intact.
fs.writeFileSync(p,s);console.log('Finalised financial scopes, receipt recovery and permission checks.');
