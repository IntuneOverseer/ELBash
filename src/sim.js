const fs=require('fs'),GEN=require('./gen.js'),F=require('./facts.js');
const rd=f=>{let l=1;const o=[];for(const s of fs.readFileSync(f,'utf8').split('\n')){if(s[0]==='#'){l=+s[1];continue}const p=s.split('|');if(p.length===7)o.push({l,p})}return o};
const h=rd('questions.txt'),e=rd('questions_en.txt');
const Q=h.map((x,i)=>({id:'h'+i,l:x.l,k:'f',fam:'hand',pt:x.p.slice(1),en:e[i].p.slice(1)})).concat(GEN.build(F));
console.log('total',Q.length);
for(const l of [1,2,3]){
  const last=new Map(),gaps=[];let shown=0,rep=0,repC=0,first=null;
  for(let n=1;n<=100;n++){const ex=GEN.exam(Q,l,n);if(new Set(ex.map(q=>q.id)).size!==ex.length)console.log('DUP dentro',l,n);
    for(const q of ex){shown++;if(last.has(q.id)){rep++;if(q.k==='c')repC++;gaps.push(n-last.get(q.id));if(!first)first=n}last.set(q.id,n)}}
  console.log('nivel',l,'mostradas',shown,'distintas',last.size,'repetidas',rep,'(calculadas',repC+')','1a repeticao no simulado',first,'menor intervalo',gaps.length?Math.min(...gaps):'-');
}
