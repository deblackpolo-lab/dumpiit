import fs from 'node:fs';const p='design/automation/admin-b07/build.mjs';let t=fs.readFileSync(p,'utf8');
t=t.replaceAll("{page:ref(pages.main),name:","{name:").replaceAll("{page:ref(pages.review),name:","{name:");
t=t.replace("[...stage(1),a('b7Dirty',false),...feedback('Refund request retained · Approval and returned money remain pending'),close()]","[when('b7RfStage < 3',[...stage(1),a('b7Dirty',false),...feedback('Refund request retained · Approval and returned money remain pending')],[...feedback('Existing refund outcome retained · No duplicate request')]),close()]");
t=t.replace("b7MatchStage == 1 && b7ReconcileWrite && b7Load != 5","b7MatchStage == 1 && b7ReconcileWrite && b7Load != 5 && b7CandidateAmount == 1950 && b7CandidateRef == \"PS-PAYOUT-DEMO-02\" && b7CandidateAccount == \"Business MoMo B · ••4107\" && b7MatchReason != \"\" && b7MatchConfirmed");
t=t.replace("B(q.root,'Review split allocation',q.w,","B(q.root,'Confirm split allocation',q.w,");
t=t.replace("['Read-only financial review',37,","['Correction permission · Separate study',38,{b7Correction:true,b7Auto:11}],['Partial split / amount difference',38,{b7SplitStudy:true,b7Matched1:false,b7SplitB:5800,b7Auto:10}],['Read-only financial review',37,");
fs.writeFileSync(p,t);console.log('Checked command shapes and confirmation invariants.');
