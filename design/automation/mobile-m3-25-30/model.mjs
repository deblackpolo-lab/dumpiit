// Synthetic review fixtures. None of these values approves a commercial policy.
export const inputs={ReceiptState:0,ReceiptPlan:false,ReceiptAmendment:false,ReceiptWithTemporary:false,WashMode:3,AmendMedium:2,AmendCustom:true,AmendAvailable:true,AmendBlockReason:'',AmendAccepted:false,AmendDeclined:false,AmendPaid:false,AmendPaymentCount:0,CatalogueState:0,PlanLocation:1,PlanSmall:0,PlanMedium:1,PlanLarge:0,PlanGeneral:true,PlanGarden:false,PlanBulky:false,PlanWash1:false,PlanWash2:false,PlanWash3:false,PlanWash4:false,PlanTemporary:false,PlanAvailable:true,PlanWeekly:false,PlanSchedule:0,PlanPaid:false,PlanPaymentCount:0,PayPurpose:0,PayState:0,PayOutcome:0,PayAttempt:false,Feedback:''};
export const schedules=[['Fri 4 Dec 2026','Fri 11 Dec 2026','Fri 18 Dec 2026','Fri 25 Dec 2026'],['Fri 1 Jan 2027','Fri 8 Jan 2027','Fri 15 Jan 2027','Fri 22 Jan 2027'],['Fri 15 Jan 2027','Fri 22 Jan 2027','Fri 29 Jan 2027','Fri 5 Feb 2027']];
export const returns=[['Mon 7 Dec · 09:00–12:00','Mon 14 Dec · 09:00–12:00','Mon 21 Dec · 09:00–12:00','Mon 28 Dec · 09:00–12:00'],['Mon 4 Jan · 09:00–12:00','Mon 11 Jan · 09:00–12:00','Mon 18 Jan · 09:00–12:00','Mon 25 Jan · 09:00–12:00'],['Mon 18 Jan · 09:00–12:00','Mon 25 Jan · 09:00–12:00','Mon 1 Feb · 09:00–12:00','Mon 8 Feb · 09:00–12:00']];
export function fixture(overrides={}){
 const f={...inputs,...overrides};const money=v=>'GH₵'+v;
 f.LocationText=f.PlanLocation===2?'Shop · Spintex / Baatsona\nMensah Stores · 22 Baatsona Road':'Home · Spintex / Baatsona\n22 Baatsona Road';
 f.PlanBinCount=f.PlanSmall+f.PlanMedium+f.PlanLarge;f.PlanBins=[f.PlanSmall?`${f.PlanSmall} small`:'',f.PlanMedium?`${f.PlanMedium} medium`:'',f.PlanLarge?`${f.PlanLarge} large`:''].filter(Boolean).join(' · ')||'No bins selected';
 f.PlanPerVisit=12*f.PlanSmall+20*f.PlanMedium+32*f.PlanLarge;f.PlanPackage=4*f.PlanPerVisit;f.PlanGardenFee=f.PlanGarden?40:0;
 f.PlanWashCount=[f.PlanWash1,f.PlanWash2,f.PlanWash3,f.PlanWash4].filter(Boolean).length;
 f.PlanWashFee=f.PlanWashCount*(4*f.PlanSmall+7*f.PlanMedium+10*f.PlanLarge);f.PlanTempFee=f.PlanTemporary?f.PlanWashCount*(5*f.PlanSmall+8*f.PlanMedium+12*f.PlanLarge):0;
 f.PlanTotal=f.PlanPackage+f.PlanGardenFee+f.PlanWashFee+f.PlanTempFee;
 f.PlanValid=f.PlanBinCount>0&&(f.PlanGeneral||f.PlanGarden)&&!f.PlanBulky&&f.PlanAvailable&&!f.PlanWeekly&&f.PlanSchedule===0;
 f.PlanInvalid=!f.PlanValid;
 f.PlanReason=f.PlanWeekly?'Weekly package not published':f.PlanSchedule!==0?'Schedule needs confirmation':!f.PlanAvailable?'Friday is no longer available':f.PlanBulky?'Bulky waste is not eligible for this package':!f.PlanBinCount?'Choose at least one bin':!f.PlanGeneral&&!f.PlanGarden?'Choose waste contents':'';
 f.PlanWaste=[f.PlanGeneral?'General waste':'',f.PlanGarden?'Garden waste':''].filter(Boolean).join(' · ');f.PlanWashSummary=f.PlanWashCount?`Washing on ${f.PlanWashCount} collection${f.PlanWashCount===1?'':'s'}`:'No washing';
 f.PlanTemporarySummary=f.PlanTemporary&&f.PlanWashCount?'Temporary replacements selected':'No temporary replacement';
 f.PlanPackageText=money(f.PlanPackage);f.PlanGardenText=money(f.PlanGardenFee);f.PlanWashText=money(f.PlanWashFee);f.PlanTemporaryText=money(f.PlanTempFee);f.PlanTotalText=money(f.PlanTotal);
 f.HasPlanWashing=f.PlanWashCount>0;f.HasPlanTemporary=f.PlanTemporary&&f.PlanWashCount>0;f.HasGarden=f.PlanGarden;
 for(const k of ['Small','Medium','Large'])f['Plan'+k+'Text']=String(f['Plan'+k]);
 schedules[f.PlanSchedule].forEach((date,i)=>{f['PlanDate'+(i+1)]=date;f['PlanWashDate'+(i+1)]=f['PlanWash'+(i+1)]?'Washing; original return '+returns[f.PlanSchedule][i]:'Collection only';});
 f.AmendOriginalText='GH₵42';f.AmendRevised=20*f.AmendMedium+(f.AmendCustom?15:0)+7;f.AmendDifference=f.AmendRevised-42;f.AmendRevisedText=money(f.AmendRevised);f.AmendDifferenceText=money(Math.abs(f.AmendDifference));
 f.AmendBins=f.AmendMedium+' medium';f.AmendMediumText=String(f.AmendMedium);f.AmendDate=f.AmendCustom?'Tue 24 Nov 2026 · custom':'Fri 27 Nov 2026';f.AmendAdjustmentLabel=f.AmendDifference<0?'Adjustment for review':'Additional payable';f.HasAmendPayment=f.AmendDifference>0;
 f.AmendReason=!f.AmendAvailable?(f.AmendBlockReason||'Collection already completed. This change cannot proceed.'):f.AmendMedium<1?'Keep at least one eligible bin.':f.AmendDifference<0?'Payment adjustment needs review.':'';
 f.AmendValid=f.AmendAvailable&&f.AmendMedium>=1&&f.AmendDifference>=0;f.AmendInvalid=!f.AmendValid;
 f.AmendStatus=f.AmendAccepted?'Change accepted':f.AmendDeclined?'Change cancelled · original unchanged':'Proposed change';f.AmendAction=f.AmendAccepted?'View updated booking':f.AmendValid?'Confirm change':'Request review';
 f.ReceiptReference=f.ReceiptPlan?'PLAN-DEMO-01':'DEMO-0042';f.ReceiptPaymentReference=f.ReceiptPlan?'DEMO-PLAN-PAY-01':f.ReceiptAmendment?'DEMO-AMD-PAY-01':'DEMO-PAY-0042';f.ReceiptCollectionLabel=f.ReceiptPlan?'Four-collection package':f.ReceiptAmendment?'Additional medium collection':'Collection · 1 medium';
 f.ReceiptCollection=f.ReceiptPlan?f.PlanPackage:f.ReceiptAmendment?Math.max(0,f.AmendDifference):20;f.ReceiptCustom=f.ReceiptPlan||f.ReceiptAmendment?0:f.ReceiptState===6?0:15;f.ReceiptWash=f.ReceiptPlan?f.PlanWashFee:f.ReceiptAmendment?0:7;f.ReceiptTemp=f.ReceiptPlan?f.PlanTempFee:f.ReceiptWithTemporary?8:0;f.ReceiptGarden=f.ReceiptPlan?f.PlanGardenFee:0;f.ReceiptCoverage=f.ReceiptState===6?20:0;
 f.ReceiptRequested=f.ReceiptCollection+f.ReceiptCustom+f.ReceiptWash+f.ReceiptTemp+f.ReceiptGarden-f.ReceiptCoverage;
 f.ReceiptCharged=[1,2].includes(f.ReceiptState)?0:f.ReceiptRequested;f.ReceiptRefund=f.ReceiptState===4?7:f.ReceiptState===5?f.ReceiptCharged:0;
 f.ReceiptStatus=['Paid','Payment pending','Payment failed','Refund processing','Partly refunded','Refunded','Paid extras','Receipt unavailable'][f.ReceiptState];f.ReceiptAction=f.ReceiptState===7?'Retry receipt':[1,2].includes(f.ReceiptState)?'Check payment':'Share receipt';
 f.ReceiptDateLabel=[1,2].includes(f.ReceiptState)?'Attempted':'Paid on';f.ReceiptDate='18 Nov 2026 · 10:24';
 f.ShowReceipt=f.ReceiptState!==7;f.ReceiptLoadError=f.ReceiptState===7;f.ShowRefund=[3,4,5].includes(f.ReceiptState);f.ShowCoverage=f.ReceiptCoverage>0;f.ShowReceiptCustom=f.ReceiptCustom>0;f.ShowReceiptWashing=f.ReceiptWash>0;f.ShowReceiptTemporary=f.ReceiptTemp>0;f.ShowReceiptGarden=f.ReceiptGarden>0;
 f.ReceiptRefundText=f.ReceiptState===3?'GH₵7 · Processing':money(f.ReceiptRefund);f.ReceiptNetText=money(f.ReceiptCharged-f.ReceiptRefund);
 for(const k of ['Collection','Custom','Wash','Temp','Garden','Coverage','Charged'])f['Receipt'+k+'Text']=(k==='Coverage'&&f.ReceiptCoverage?'−':'')+money(f['Receipt'+k]);
 f.CatalogueUnavailable=f.CatalogueState===1;f.CatalogueAvailable=f.CatalogueState!==1;f.CatalogueActive=f.CatalogueState===2;
 f.WashReference='DEMO-0042';f.WashCollection=f.WashMode<0?'Scheduled · Tue 24 Nov 2026':'Completed · Tue 24 Nov 2026';f.WashHeadline=f.WashMode<0?'Washing not started':['Washing pending','Bin taken for washing','Waiting to be washed','Washing in progress','Ready for return','Original bin returned','Ready for return','Original bin returned','Return delayed','Return attempt unsuccessful','Original bin returned','Washing in progress','All returns complete'][f.WashMode];
 f.WashCustody=f.WashMode<0?'At pickup location':f.WashMode===0?'At pickup location · handover pending':f.WashMode===1?'With collection team':[5,7,10,12].includes(f.WashMode)?'Back at your location':'At washing location';
 f.WashReturn=f.WashMode===8?'New appointment not confirmed':'Mon 30 Nov · 09:00–12:00';f.WashReturnState=f.WashMode===9?'Access unavailable · original still owed':f.WashMode===8?'Delayed · original still owed':[5,10,12].includes(f.WashMode)?'Returned · Mon 30 Nov':f.WashMode===7?'1 of 2 originals returned':'Return scheduled';
 f.WashMultiple=[6,7].includes(f.WashMode);f.WashSecond=f.WashMode===7?'DMP-M02 · Medium\nWashed · awaiting return':'DMP-M02 · Medium\nWashing in progress';
 f.WashTemporary=[10,11,12].includes(f.WashMode);f.TemporaryDelivered='Delivered · Tue 24 Nov';f.TemporaryRetrieved=f.WashMode===12?'Retrieved · Mon 30 Nov':f.WashMode===10?'Retrieval still outstanding':'Retrieval due with original return';
 f.WashMedia=f.WashMode<0?'Pickup media available until collection completes':'Pickup media removed after collection completion';
 const reached=f.WashMode<0?-1:f.WashMode===0?0:f.WashMode===1?1:f.WashMode===2?2:[3,11].includes(f.WashMode)?3:[4,6,8,9].includes(f.WashMode)?4:5;
 for(let i=0;i<6;i++){f['WashStep'+i]=i<reached?'Completed':i===reached?'Current':'Not started';f['WashCurrent'+i]=i===reached;f['WashDone'+i]=i<reached;}
 f.ShowFeedback=!!f.Feedback;f.PayDue=f.PayPurpose===1?f.AmendDifference:f.PayPurpose===2?f.ReceiptRequested:f.PlanTotal;f.PayDueText=money(f.PayDue);f.PayTitle=['Continue with Paystack','Awaiting confirmation','Payment failed','Payment confirmed','Payment cancelled'][f.PayState];f.PayAction=f.PayState===1?'Check payment':f.PayState===2||f.PayState===4?'Retry payment':f.PayState===3?'View result':'Continue to Paystack';f.PayContext=f.PayPurpose===1?'Booking change · DEMO-0042':f.PayPurpose===2?'Booking payment · DEMO-0042':'Monthly plan · four collections';f.PayInfo=f.PayState===1?'Not confirmed yet':f.PayState===2||f.PayState===4?'Your selections are saved.':'';f.ShowPayInfo=!!f.PayInfo;
 return f;
}
