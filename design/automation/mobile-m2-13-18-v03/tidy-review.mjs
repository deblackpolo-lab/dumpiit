import fs from 'node:fs';
for(const file of ['design/M2-13-18-review.md','DESIGN.md','docs/DumpIt-decisions.md']){
 let t=fs.readFileSync(file,'utf8');
 t=t.replace(/\b(Customer|Updated|November|frame|Frame|copies|through|at|normal|Normal|Enlarged|remains|and|all|keep|retained|added|returned|custom|skipped|installed|date|no|document|from|active|skips|enters|outside-phone|quieter|or|Contained|after|lower|enlarged)(?=\d)/g,'$1 ')
 .replace(/,(?=\d)/g,', ').replace(/;(?!\s)(?=\d)/g,'; ')
 .replaceAll('November 2026','November 2026')
 .replaceAll('.148-high','. 148-high').replaceAll('.12-point','. 12-point').replaceAll('.16 keeps','. 16 keeps').replaceAll('.18 retains','. 18 retains').replaceAll('.15 is','. 15 is').replaceAll('.12 still','. 12 still').replaceAll('.79 PNGs','. 79 PNGs')
 .replace(/(?<=\d)(?=(bytes|pages|nodes|embedded)\b)/g,' ')
 .replaceAll('retainedDMP-M01','retained DMP-M01').replaceAll('pigments:#','pigments: #').replaceAll('and11 comparison','and 11 comparison').replaceAll('all36','all 36').replaceAll('All36','All 36')
 .replaceAll('custom 24Nov','custom 24 Nov').replaceAll('Unavailable21Nov','Unavailable 21 Nov').replaceAll('added 7→42','added 7 → 42').replaceAll('added 8→50','added 8 → 50')
 .replaceAll('through 13→14→16→17→18 at 20→20→35→42→42','through 13 → 14 → 16 → 17 → 18 at 20 → 20 → 35 → 42 → 42')
 .replaceAll('loose-load13→14→15','loose-load 13 → 14 → 15').replaceAll('installed 0.18.1','installed FigCraft 0.18.1')
 .replaceAll('C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md;4.0.4','C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md; 4.0.4')
 .replaceAll('a right-aligned content column in the sense of a shared left edge for name, price and stepper','a right-hand content column with a shared left edge for name, price and stepper')
 .replaceAll('atx120','at x120').replaceAll('taller184-high','taller 184-high').replaceAll('The60-high','The 60-high').replaceAll('with12 before','with 12 before').replaceAll('fixed56-high','fixed 56-high').replaceAll('established64-high','established 64-high');
 // Preserve thousands separators in the native statistics after prose spacing.
 t=t.replace('17, 809, 478 bytes','17,809,478 bytes').replace('8, 605 nodes','8,605 nodes');
 fs.writeFileSync(file,t);
}
