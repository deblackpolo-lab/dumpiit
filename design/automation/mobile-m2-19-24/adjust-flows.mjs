import fs from 'node:fs';const p='design/automation/mobile-m2-19-24/flows.mjs';let s=fs.readFileSync(p,'utf8');
s=s.replaceAll('m3DetailMode == 1 || m3DetailMode >= 4','m3DetailMode == 1 || (m3DetailMode >= 4 && m3DetailMode != 7)');
s=s.replaceAll('m3AttemptExists && m3PayState == 2 && !m3BookingCreated','m3AttemptExists && (m3PayState == 1 || m3PayState == 2) && !m3BookingCreated');
s=s.replace("when('m3DetailMode == 8'", "when('m3DetailMode == 7',[a('BookingState','Payment/service review'),a('DetailCollection','Not confirmed'),a('DetailPaid','Simulated payment needs review')]),when('m3DetailMode == 8'");
s=s.replace("add(r.picker.actions['Add sample photo'],[a('Photo',true),a('MediaBusy',false)","add(r.picker.actions['Add sample photo'],[a('Photo',true),a('MediaBusy',true)");
s=s.replace("add(r.picker.actions['Add sample video'],[a('Video',true),a('MediaBusy',false)","add(r.picker.actions['Add sample video'],[a('Video',true),a('MediaBusy',true)");
s=s.replace("add(r.held.actions['Return to booking'],[nav(s24.root)]);", "add(r.held.actions['Return to booking'],[when('m3PayState == 6 && !m3BookingCreated',[a('DetailMode',7)]),...sync(),nav(s24.root)]);");
fs.writeFileSync(p,s);
