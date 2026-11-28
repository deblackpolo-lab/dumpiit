import fs from 'node:fs';
let file='apps/admin/src/pages/Bookings.tsx',text=fs.readFileSync(file,'utf8');
text=text.replace('<Link id={`open-${b.id}`}','<Link aria-label={`Open ${b.customer} booking`} id={`open-${b.id}`}');fs.writeFileSync(file,text);
file='apps/admin/src/pages/Dashboard.tsx';text=fs.readFileSync(file,'utf8').replace('<Link className="button quiet" to={`/bookings/${b.id}`}','<Link aria-label={`Open ${b.customer}`} className="button quiet" to={`/bookings/${b.id}`}');fs.writeFileSync(file,text);
file='apps/admin/src/test/App.test.tsx';text=fs.readFileSync(file,'utf8').replace(', fireEvent','').replaceAll('fireEvent.cancel(dialog);',"await user.click(within(dialog).getByRole('button',{name:'Close dialog'}));");fs.writeFileSync(file,text);
