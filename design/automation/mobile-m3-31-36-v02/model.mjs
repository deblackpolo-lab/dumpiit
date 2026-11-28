import {fixture as prior,notices} from '../mobile-m3-31-36/model.mjs';
export {notices};
export const proposed=['Fri 5 Mar 2027','Fri 12 Mar 2027','Fri 19 Mar 2027','Fri 26 Mar 2027'];
export function fixture(o={}){
 const p={...o,Read7:o.Read7??true};const f=prior(p),ready=o.RenewReady??([2,3,4,5,6,7].includes(f.RenewState)),reviewed=o.DatesReviewed??ready;
 Object.assign(f,{RenewReady:ready,DatesReviewed:reviewed,HasProposedDates:ready,AwaitingDates:!ready,ShowRenewFeedback:!!f.RenewFeedback,HasPaymentReference:f.RenewState>=2,CanMarkRead:f.UnreadCount>0});
 f.PlanFrequency='Friday collections';
 f.RenewInfo=f.RenewState===4?'Next package paid · 4 dates confirmed':f.RenewState===3?'Renewal payment awaiting confirmation':'Next package dates unconfirmed';
 f.RenewStatus=!ready?'Dates not confirmed':f.RenewState===0?(reviewed?'Ready to pay':'Ready to review'):f.RenewStatus;
 f.RenewAction=!ready?'Review dates':f.RenewState===0&&!reviewed?'Review dates & total':f.RenewState===0?'Continue to payment':f.RenewAction;
 f.NextPackage=ready?(f.RenewState===4?'Paid · 4 collections':'4 proposed collections'):'4 collections\nDates awaiting confirmation';
 f.RenewFeedback=f.RenewState===4?'Payment confirmed · Four reviewed dates retained.':!ready?'':f.RenewFeedback;
 f.ShowRenewFeedback=!!f.RenewFeedback;
 for(let i=1;i<=4;i++)f['RenewDate'+i]=proposed[i-1];
 if(o.NotifyFilter===2){f.UnreadCount=0;f.InboxSummary='0 unread';f.CanMarkRead=false;}
 if(f.BinStage===6){f.OriginalStatus='At Home · Returned';f.BinCount='3 associated bins';}
 if(f.BinMode===1){f.ShowTemporary=false;f.TemporaryCurrent=false;f.BinCount='1 assigned bin';}
 if(f.BinMode===7)f.BinCount='Assignment awaiting delivery';
 return f;
}
