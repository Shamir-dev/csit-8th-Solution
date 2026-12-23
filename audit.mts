import { papers } from "./data/papers.js";
let T=0,A=0; const bad:string[]=[];
for (const [k,p] of Object.entries<any>(papers)) {
  let n=0,t=0,a=0;
  for (const s of p.sections) for (const q of s.questions) { n++; t++; if(!q.answer) continue; a++;
    const w=q.answer.split(/\s+/).length; const diff=/differentiate|distinguish|compare|difference/i.test(q.text);
    const min = s.marks===10 ? (diff?200:400) : (diff?130:200);
    if (w<min) bad.push(`${k} Q${n} ${w}w < ${min}`); }
  T+=t;A+=a; console.log(k.padEnd(28), `${a}/${t}`);
}
console.log("TOTAL",A,"/",T); console.log("BELOW MINIMUM:",bad.length?bad.join("; "):"none");
