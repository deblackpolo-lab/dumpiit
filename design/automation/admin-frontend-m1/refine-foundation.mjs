import fs from 'node:fs';
function edit(file,from,to){let text=fs.readFileSync(file,'utf8');if(!text.includes(from))throw new Error(`Missing text in ${file}`);fs.writeFileSync(file,text.replace(from,to));}
edit('apps/admin/src/pages/Bookings.tsx','const selected=params.get(\'selected\');',"const selected=params.get('selected'); const [scrollLeft,setScrollLeft]=useState(Number(params.get('scroll')||0));");
edit('apps/admin/src/pages/Bookings.tsx','<div ref={table} className="table-scroll"','<div ref={table} onScroll={event=>setScrollLeft(event.currentTarget.scrollLeft)} className="table-scroll"');
edit('apps/admin/src/pages/Bookings.tsx',"String(table.current?.scrollLeft||0)",'String(scrollLeft)');
edit('apps/admin/src/pages/Bookings.tsx',' aria-selected={selected===b.id}','');
edit('apps/admin/src/components/Layout.tsx','<NavLink to="/" end','<NavLink aria-label="Dashboard" to="/" end');
edit('apps/admin/src/components/Layout.tsx','<NavLink key={item} to="/bookings"','<NavLink aria-label="Bookings" key={item} to="/bookings"');
edit('apps/admin/src/data/fixtures.ts',"washing:{binId:'DMP-M01',state:'Original ready for return',originalReturn:'19 Feb · 09:00–12:00',temporary:'TMP-M01 · Retrieval and included rubbish owed'}","washing:{binId:'Bin identity not recorded in this fixture',state:'Washing outcome not recorded',originalReturn:'Not recorded',temporary:'Not recorded'}");
