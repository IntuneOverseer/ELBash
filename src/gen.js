// Gerador deterministico de perguntas (PT/EN). Mesmo id = mesma pergunta em qualquer execucao.
(function(root){
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>{let a=seed>>>0;const f=()=>{a=a+0x6D2B79F5>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
  f.int=(x,y)=>x+Math.floor(f()*(y-x+1));f.pick=l=>l[Math.floor(f()*l.length)];
  f.shuffle=l=>{const c=[...l];for(let i=c.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[c[i],c[j]]=[c[j],c[i]]}return c};
  f.some=(l,n)=>f.shuffle(l).slice(0,n);return f};
// tres alternativas erradas, unicas e diferentes da certa
function wrongs(R,cands,ans){const s=[...new Set(cands.map(String))].filter(x=>x!==String(ans));return s.length<3?null:R.some(s,3)}

const TOPIC={sys:['Sistema','System'],cmd:['Comandos','Commands'],opt:['Opções','Options'],files:['Arquivos','Files'],net:['Rede','Networking'],proc:['Processos','Processes'],perm:['Permissões','Permissions'],text:['Texto','Text'],shell:['Shell','Shell'],sched:['Agendamento','Scheduling'],disk:['Armazenamento','Storage'],sec:['Segurança','Security'],search:['Busca','Search']};

function build(F){
  const out=[],seen=new Set(),rows=s=>s.split('\n').map(x=>x.split('|'));
  function add(l,t,fam,k,id,R,pt,en,wr,sh){
    // pt/en = [pergunta, certa, explicacao]; wr = [erradasPT, erradasEN]
    if(!wr[0]||!wr[1])return false;
    const key=l+'|'+pt[0]+'|'+pt[1];if(seen.has(key))return false;seen.add(key);
    out.push({id:fam+':'+id,l,t:TOPIC[t],fam,k,pt:[pt[0],String(pt[1]),...wr[0],pt[2]],en:[en[0],String(en[1]),...wr[1],en[2]],sh});return true;
  }
  const same=(R,list,ans)=>{const w=wrongs(R,list,ans);return[w,w]};

  /* ---- fatos ---- */
  const cm=rows(F.F_CMD);
  for(const [L,n,pt,en] of cm){const l=+L,R=rng(hash('cmd'+n)),others=cm.filter(x=>x[0]===L&&x[1]!==n),a=R.some(others,3),b=R.some(others,3),c=R.some(others,4);
    add(l,'cmd','cmd-qual','f',n,R,[`Qual comando ${pt}?`,n,`${n}: ${pt}.`],[`Which command ${en}?`,n,`${n}: ${en}.`],[a.map(x=>x[1]),a.map(x=>x[1])]);
    add(l,'cmd','cmd-faz','f',n,R,[`Para que serve o comando ${n}?`,pt[0].toUpperCase()+pt.slice(1),`${n}: ${pt}.`],[`What is the ${n} command for?`,en[0].toUpperCase()+en.slice(1),`${n}: ${en}.`],[b.map(x=>x[2][0].toUpperCase()+x[2].slice(1)),b.map(x=>x[3][0].toUpperCase()+x[3].slice(1))]);
    add(l,'cmd','cmd-certa','f',n,R,['Qual associação está CORRETA?',`${n}: ${pt}`,`${n}: ${pt}.`],['Which pairing is CORRECT?',`${n}: ${en}`,`${n}: ${en}.`],
      [[0,1,2].map(i=>`${a[i][1]}: ${b[i][2]===a[i][2]?c[3][2]:b[i][2]}`),[0,1,2].map(i=>`${a[i][1]}: ${b[i][2]===a[i][2]?c[3][3]:b[i][3]}`)]);
    const wd=c[3];
    add(l,'cmd','cmd-errada','f',n,R,['Qual associação está ERRADA?',`${n}: ${wd[2]}`,`O certo é ${n}: ${pt}.`],['Which pairing is WRONG?',`${n}: ${wd[3]}`,`It should be ${n}: ${en}.`],
      [c.slice(0,3).map(x=>`${x[1]}: ${x[2]}`),c.slice(0,3).map(x=>`${x[1]}: ${x[3]}`)]);
  }
  const op=rows(F.F_OPT);
  for(const [L,c,o,pt,en] of op){const l=+L,R=rng(hash('opt'+c+o)),others=R.some(op.filter(x=>x[1]===c&&x[2]!==o),3);if(others.length<3)continue;
    add(l,'opt','opt-qual','f',c+o,R,[`No comando ${c}, qual opção serve para ${pt}?`,o,`${c} ${o}: ${pt}.`],[`With ${c}, which option is used to ${en}?`,o,`${c} ${o}: ${en}.`],[others.map(x=>x[2]),others.map(x=>x[2])]);
    add(l,'opt','opt-faz','f',c+o,R,[`O que faz a opção ${o} em ${c}?`,pt[0].toUpperCase()+pt.slice(1),`${c} ${o}: ${pt}.`],[`What does ${o} do in ${c}?`,en[0].toUpperCase()+en.slice(1),`${c} ${o}: ${en}.`],[others.map(x=>x[3][0].toUpperCase()+x[3].slice(1)),others.map(x=>x[4][0].toUpperCase()+x[4].slice(1))]);
  }
  const fl=rows(F.F_FILE);
  for(const [L,p,pt,en] of fl){const l=+L,R=rng(hash('file'+p));
    const o=R.some(fl.filter(x=>x[0]===L&&x[1]!==p&&!x[1].startsWith(p+'/')&&!p.startsWith(x[1]+'/')),3);if(o.length<3)continue;
    add(l,'files','file-onde','f',p,R,[`Onde ficam ${pt}?`,p,`${p}: ${pt}.`],[`Where would you find ${en}?`,p,`${p}: ${en}.`],[o.map(x=>x[1]),o.map(x=>x[1])]);
    add(l,'files','file-que','f',p,R,[`O que se encontra em ${p}?`,pt[0].toUpperCase()+pt.slice(1),`${p}: ${pt}.`],[`What is found in ${p}?`,en[0].toUpperCase()+en.slice(1),`${p}: ${en}.`],[o.map(x=>x[2][0].toUpperCase()+x[2].slice(1)),o.map(x=>x[3][0].toUpperCase()+x[3].slice(1))]);
  }
  const po=rows(F.F_PORT);
  for(const [L,p,s] of po){const l=+L,R=rng(hash('port'+p)),o=R.some(po.filter(x=>x[1]!==p),3);
    add(l,'net','port-num','f',p,R,[`Qual é a porta padrão de ${s}?`,p,`${s} usa a porta ${p}.`],[`What is the default port for ${s}?`,p,`${s} uses port ${p}.`],[o.map(x=>x[1]),o.map(x=>x[1])]);
    add(l,'net','port-serv','f',p,R,[`Qual serviço usa por padrão a porta ${p}?`,s,`${s} usa a porta ${p}.`],[`Which service uses port ${p} by default?`,s,`${s} uses port ${p}.`],[o.map(x=>x[2]),o.map(x=>x[2])]);
  }
  const sg=rows(F.F_SIG);
  for(const [L,s,n,pt,en] of sg){const l=+L,R=rng(hash('sig'+s)),o=R.some(sg.filter(x=>x[1]!==s),3);
    add(l,'proc','sig-num','f',s,R,[`Qual é o número do sinal ${s}?`,n,`${s} = ${n}: ${pt}.`],[`What is the number of signal ${s}?`,n,`${s} = ${n}: ${en}.`],[o.map(x=>x[2]),o.map(x=>x[2])]);
    add(l,'proc','sig-nome','f',s,R,[`Qual sinal serve para ${pt}?`,s,`${s} = ${n}.`],[`Which signal is used to ${en}?`,s,`${s} = ${n}.`],[o.map(x=>x[1]),o.map(x=>x[1])]);
  }

  /* ---- calculadas ---- */
  function fam(l,t,name,target,make){let done=0;for(let i=0;done<target&&i<target*6;i++){const R=rng(hash(name+':'+i)),q=make(R,i);if(q&&add(l,t,name,'c',i,R,q.pt,q.en,q.wr||same(R,q.w,q.pt[1]),q.sh))done++}}
  const oct=n=>n.toString(8).padStart(3,'0'),sym=n=>[6,3,0].map(s=>{const v=n>>s&7;return(v&4?'r':'-')+(v&2?'w':'-')+(v&1?'x':'-')}).join('');
  const nearModes=(R,m)=>[m^1,m^2,m^4,m^8,m^16,m^32,m^64,m^128,m^256,((m&7)<<6)|(m&56)|(m>>6)];
  const users=['ana','bruno','carla','davi','elisa','fabio','gina','hugo','iris','joao','kaio','lara','mario','nina','otto','paula'],
        files=['relatorio','backup','notas','script','config','dados','lista','agenda','projeto','vendas','estoque','acesso','erro','teste','site','banco'],
        words=['erro','ok','aviso','falha','info','debug','timeout','login','logout','start','stop','retry'];
  const fname=R=>R.pick(files)+'_'+R.int(1,99);

  fam(1,'perm','chmod-simb',420,R=>{const m=R.int(0,511),f=fname(R);return{pt:[`Após chmod ${oct(m)} ${f}, qual permissão o ls -l mostra?`,sym(m),`${oct(m)} = ${sym(m)} (r=4, w=2, x=1 para dono, grupo e outros).`],en:[`After chmod ${oct(m)} ${f}, which permissions does ls -l show?`,sym(m),`${oct(m)} = ${sym(m)} (r=4, w=2, x=1 for owner, group and others).`],w:nearModes(R,m).map(sym),sh:[`touch f; chmod ${oct(m)} f; stat -c %A f | cut -c2-`,sym(m)]}});
  fam(1,'perm','chmod-num',420,R=>{const m=R.int(0,511),f=fname(R);return{pt:[`O arquivo ${f} está como -${sym(m)}. Qual é o modo octal?`,oct(m),`${sym(m)} = ${oct(m)}.`],en:[`File ${f} shows -${sym(m)}. What is its octal mode?`,oct(m),`${sym(m)} = ${oct(m)}.`],w:nearModes(R,m).map(oct)}});
  fam(1,'perm','quem-pode',500,R=>{const m=R.int(0,511),o=R.pick(users),u=R.pick(users.filter(x=>x!==o)),who=R.int(0,2),f=fname(R),v=m>>(6-who*3)&7;
    const user=who===0?o:u,inG=who===1;const S=(x,en)=>{const l=en?['read','write','execute']:['ler','gravar','executar'],r=[x&4&&l[0],x&2&&l[1],x&1&&l[2]].filter(Boolean);return r.length?r.join(en?' and ':' e '):(en?'nothing':'nada')};
    const alt=R.some([0,1,2,3,4,5,6,7].filter(x=>x!==v),3);
    return{pt:[`-${sym(m)}  dono: ${o}, grupo: equipe. O usuário ${user} ${who===1?'é membro de equipe (e não é o dono)':who===2?'não é o dono nem está em equipe':'é o dono'}. O que ele pode fazer no conteúdo?`,S(v),`Vale o bloco de ${['dono','grupo','outros'][who]}: ${sym(m).slice(who*3,who*3+3)}.`],
      en:[`-${sym(m)}  owner: ${o}, group: team. User ${user} ${who===1?'belongs to team (and is not the owner)':who===2?'is neither the owner nor in team':'is the owner'}. What can they do with the contents?`,S(v,1),`The ${['owner','group','others'][who]} block applies: ${sym(m).slice(who*3,who*3+3)}.`],wr:[alt.map(x=>S(x)),alt.map(x=>S(x,1))]}});
  fam(1,'shell','caminho',600,R=>{const d=['srv','var','opt','home','dados','app','log','web','www','api','conf','bkp'],cur=R.some(d,R.int(2,4)),up=R.int(1,Math.min(3,cur.length)),down=R.some(d,R.int(1,2));
    const base='/'+cur.join('/'),rel='../'.repeat(up)+down.join('/'),join=k=>'/'+[...cur.slice(0,Math.max(0,cur.length-k)),...down].join('/');
    return{pt:[`Você está em ${base} e digita: cd ${rel}. Onde vai parar (se o destino existir)?`,join(up),`Cada ../ sobe um nível; depois entra em ${down.join('/')}.`],en:[`You are in ${base} and type: cd ${rel}. Where do you end up (if it exists)?`,join(up),`Each ../ goes up one level; then it enters ${down.join('/')}.`],w:[join(up+1),join(up-1),join(0),base+'/'+down.join('/'),'/'+down.join('/')]}});
  fam(1,'text','head-tail',600,R=>{const n=R.int(20,90),h=R.int(5,n-2),t=R.int(2,Math.min(9,h-1)),a=h-t+1,s=(x,y)=>`${x} - ${y}`;
    return{pt:[`O arquivo nums.txt tem os números de 1 a ${n}, um por linha. O que sai em: head -n ${h} nums.txt | tail -n ${t} ? (primeiro - último)`,s(a,h),`head pega de 1 a ${h}; tail fica com as ${t} últimas.`],en:[`nums.txt holds the numbers 1 to ${n}, one per line. What does head -n ${h} nums.txt | tail -n ${t} print? (first - last)`,s(a,h),`head keeps 1 to ${h}; tail keeps the last ${t}.`],w:[s(n-t+1,n),s(1,t),s(a-1,h),s(a,h+1),s(h,h+t-1),s(t,h)],sh:[`seq 1 ${n} > nums.txt; head -n ${h} nums.txt | tail -n ${t} | sed -n '1p;$p' | paste -sd' ' | sed 's/ / - /'`,s(a,h)]}});
  fam(1,'shell','redir',400,R=>{let n=0;const cmds=[],len=R.int(3,6);for(let i=0;i<len;i++){const w=R.pick(words),op=i===0||R()<.3?'>':'>>';n=op==='>'?1:n+1;cmds.push(`echo ${w} ${op} a.txt`)}
    const c=cmds.join('; ');return{pt:[`Quantas linhas a.txt terá depois de: ${c}`,n,`> sobrescreve o arquivo; >> acrescenta.`],en:[`How many lines will a.txt have after: ${c}`,n,`> overwrites the file; >> appends.`],w:[n+1,n+2,Math.max(0,n-1),len,0,len+1],sh:[`${c}; wc -l < a.txt`,n]}});
  fam(1,'files','curinga',500,R=>{const ext=R.pick(['log','txt','conf','bak']),pre=R.pick(['app','web','db','sys']),kind=R.int(0,2);
    const pat=[`${pre}*.${ext}`,`${pre}?.${ext}`,`${pre}[0-9].${ext}`][kind],d=R.int(1,9);
    const ok=[`${pre}-${fname(R)}.${ext}`,`${pre}${R.pick('abxz'.split(''))}.${ext}`,`${pre}${d}.${ext}`][kind];
    const bad=[[`x${pre}.${ext}`,`${pre}.${ext}.old`,`${pre}${d}.${ext}x`,`${ext}.${pre}`],[`${pre}.${ext}`,`${pre}${d}${d}.${ext}`,`${pre}${d}.${ext}.old`,`x${pre}${d}.${ext}`],[`${pre}a.${ext}`,`${pre}.${ext}`,`${pre}${d}${d}.${ext}`,`${pre}${d}.${ext}.old`]][kind];
    return{pt:[`Qual destes nomes casa com o padrão ${pat} ?`,ok,`* = qualquer sequência; ? = um caractere; [0-9] = um dígito.`],en:[`Which of these names matches the pattern ${pat} ?`,ok,`* = any sequence; ? = one character; [0-9] = one digit.`],w:bad,sh:[`case '${ok}' in ${pat}) echo '${ok}';; *) echo nao;; esac`,ok]}});
  fam(1,'text','grep-c',450,R=>{const k=R.pick(words),list=Array.from({length:R.int(5,8)},()=>R()<.45?k:R.pick(words)),n=list.filter(x=>x.includes(k)).length,v=R()<.35,ans=v?list.length-n:n,o=v?'-vc':'-c';
    return{pt:[`log.txt tem estas linhas: ${list.join(', ')}. O que imprime grep ${o} ${k} log.txt ?`,ans,v?`-v inverte: conta as linhas sem "${k}".`:`-c conta as linhas que contêm "${k}".`],en:[`log.txt has these lines: ${list.join(', ')}. What does grep ${o} ${k} log.txt print?`,ans,v?`-v inverts: counts lines without "${k}".`:`-c counts lines containing "${k}".`],w:[ans+1,ans+2,Math.max(0,ans-1),list.length,list.length-ans,ans+3],sh:[`printf '%s\\n' ${list.join(' ')} | grep ${o} ${k} || true`,ans]}});

  fam(2,'perm','umask',420,R=>{const u=(R.pick([0,2,7])<<6)|(R.int(0,7)<<3)|R.int(0,7),dir=R()<.5,base=dir?0o777:0o666,res=base&~u,f=fname(R);
    return{pt:[`Com umask ${oct(u)}, qual o modo de ${dir?'um diretório':'um arquivo comum'} recém-criado (${f})?`,oct(res),`${dir?'Diretórios partem de 777':'Arquivos partem de 666'} e a máscara remove os bits de ${oct(u)}.`],en:[`With umask ${oct(u)}, what mode does a newly created ${dir?'directory':'regular file'} (${f}) get?`,oct(res),`${dir?'Directories start at 777':'Files start at 666'} and the mask clears the bits in ${oct(u)}.`],w:[oct((dir?0o666:0o777)&~u),oct(u),oct(0o777&~res),...nearModes(R,res).map(oct)],sh:[`umask ${oct(u)}; ${dir?'mkdir':'touch'} x${u}${+dir}; stat -c %a x${u}${+dir} | awk '{printf "%03d",$1}'`,oct(res)]}});
  fam(2,'perm','chmod-rel',600,R=>{let m=R.pick([0o644,0o600,0o755,0o700,0o664,0o750,0o640,0o444,0o777,0o660]);const start=m,ops=[];
    for(let i=0;i<R.int(2,3);i++){const who=R.pick(['u','g','o','a','ug','go']),op=R.pick(['+','-','=']),p=R.pick(['r','w','x','rw','rx','wx','rwx']);
      const bits=(p.includes('r')?4:0)|(p.includes('w')?2:0)|(p.includes('x')?1:0);for(const c of who==='a'?'ugo':who){const s={u:6,g:3,o:0}[c];if(op==='+')m|=bits<<s;else if(op==='-')m&=~(bits<<s);else m=(m&~(7<<s))|(bits<<s)}ops.push(who+op+p)}
    const e=ops.join(',');return{pt:[`Um arquivo com modo ${oct(start)} recebe: chmod ${e} arquivo. Qual o modo final?`,oct(m),`Aplique cada item na ordem: ${e}. Resultado: ${sym(m)}.`],en:[`A file with mode ${oct(start)} gets: chmod ${e} file. What is the final mode?`,oct(m),`Apply each item in order: ${e}. Result: ${sym(m)}.`],w:[oct(start),...nearModes(R,m).map(oct)],sh:[`touch r; chmod ${oct(start)} r; chmod ${e} r; stat -c %a r | awk '{printf "%03d",$1}'`,oct(m)]}});
  fam(2,'text','cut',500,R=>{const u=R.pick(users),id=R.int(1000,1999),sh=R.pick(['/bin/bash','/bin/sh','/usr/sbin/nologin','/bin/zsh']),parts=[u,'x',id,id+R.int(1,9),'Conta '+u.toUpperCase(),'/home/'+u,sh],line=parts.join(':'),f=R.pick([1,3,4,6,7]);
    return{pt:[`Dada a linha "${line}", o que imprime cut -d: -f${f} ?`,parts[f-1],`Os campos são contados a partir de 1, separados por ":".`],en:[`Given the line "${line}", what does cut -d: -f${f} print?`,parts[f-1],`Fields are counted from 1, separated by ":".`],w:parts.map(String),sh:[`echo '${line}' | cut -d: -f${f}`,parts[f-1]]}});
  fam(2,'text','sed-s',500,R=>{const a=R.pick(['a','o','e']),b=R.pick(['0','4','3','x','_']),ws=R.some(['banana','roteador','servidor','arquivo','processo','kernel','estrela','rede','conta','porta','pacote','memoria'],2),line=ws.join(' '),g=R()<.5,all=line.split(a).join(b),one=line.replace(a,b);
    if(all===one)return null;const ans=g?all:one;const e=`s/${a}/${b}/${g?'g':''}`;
    return{pt:[`O que imprime: echo "${line}" | sed '${e}' ?`,ans,g?'A flag g troca todas as ocorrências da linha.':'Sem a flag g, só a primeira ocorrência da linha é trocada.'],en:[`What does echo "${line}" | sed '${e}' print?`,ans,g?'The g flag replaces every occurrence.':'Without g only the first occurrence is replaced.'],w:[g?one:all,line,line.split(b).join(a),ws[0].replace(a,b)+' '+ws[1].replace(a,b),line.replace(a,b+a)],sh:[`echo "${line}" | sed '${e}'`,ans]}});
  fam(2,'text','awk-soma',500,R=>{const names=R.some(users,R.int(3,4)),vals=names.map(()=>R.int(3,60)),sum=vals.reduce((a,b)=>a+b),data=names.map((n,i)=>n+' '+vals[i]);
    return{pt:[`dados.txt tem as linhas: ${data.join(' | ')}. O que imprime awk '{s+=$2} END{print s}' dados.txt ?`,sum,`Soma o segundo campo de todas as linhas.`],en:[`dados.txt has the lines: ${data.join(' | ')}. What does awk '{s+=$2} END{print s}' dados.txt print?`,sum,`It adds up the second field of every line.`],w:[sum-vals[0],sum+vals[0],vals.length,Math.max(...vals),vals[vals.length-1],sum+10],sh:[`printf '%s\\n' ${data.map(x=>`'${x}'`).join(' ')} | awk '{s+=$2} END{print s}'`,sum]}});
  fam(2,'text','tail-mais',450,R=>{const n=R.int(10,60),k=R.int(3,n-3),s=(x,y)=>`${x} - ${y}`;
    return{pt:[`seq 1 ${n} | tail -n +${k} imprime de quanto até quanto?`,s(k,n),`+${k} significa "a partir da linha ${k}".`],en:[`seq 1 ${n} | tail -n +${k} prints from which number to which?`,s(k,n),`+${k} means "starting at line ${k}".`],w:[s(n-k+1,n),s(1,k),s(k+1,n),s(1,n-k),s(k-1,n)],sh:[`seq 1 ${n} | tail -n +${k} | sed -n '1p;$p' | paste -sd' ' | sed 's/ / - /'`,s(k,n)]}});
  fam(2,'sched','cron',800,R=>{const t=R.int(0,4),mi=R.pick([0,5,10,15,20,30,45]),h=R.int(0,23),d=R.int(1,28),w=R.int(0,6),n=R.pick([2,3,4,6,8,12]),T=String(h).padStart(2,'0')+':'+String(mi).padStart(2,'0');
    const WP=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'],WE=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const D=(kind,hh,dd,ww,en)=>{const tm=String(hh).padStart(2,'0')+':'+String(mi).padStart(2,'0');return en?[`Every day at ${tm}`,`Every ${WE[ww]} at ${tm}`,`On day ${dd} of each month at ${tm}`,`Every ${n} hours, at minute ${mi}`,`Monday to Friday at ${tm}`][kind]:[`Todo dia às ${tm}`,`Toda semana, ${WP[ww]}, às ${tm}`,`No dia ${dd} de cada mês às ${tm}`,`A cada ${n} horas, no minuto ${mi}`,`De segunda a sexta às ${tm}`][kind]};
    const expr=[`${mi} ${h} * * *`,`${mi} ${h} * * ${w}`,`${mi} ${h} ${d} * *`,`${mi} */${n} * * *`,`${mi} ${h} * * 1-5`][t];
    const alts=[[(t+1)%5,h,d,w],[(t+2)%5,h,d,w],[t===3?0:t,(h+12)%24,d%28+1,(w+1)%7],[(t+4)%5,h,d,w]];
    const ans=D(t,h,d,w),ws=R.some(alts,4).map(a=>[D(...a),D(...a,1)]).filter((x,i,l)=>x[0]!==ans&&l.findIndex(y=>y[0]===x[0])===i).slice(0,3);if(ws.length<3)return null;
    return{pt:[`Na crontab, quando roda: ${expr} comando ?`,ans,`Ordem: minuto, hora, dia do mês, mês, dia da semana.`],en:[`In a crontab, when does this run: ${expr} command ?`,D(t,h,d,w,1),`Order: minute, hour, day of month, month, day of week.`],wr:[ws.map(x=>x[0]),ws.map(x=>x[1])]}});
  fam(2,'text','regex',500,R=>{const a=R.pick('abcde'.split('')),b=R.pick('xyz'.split('')),d=R.int(0,9),w=R.pick(['net','log','sys','app','web']),k=R.int(0,3);
    const rx=[`^${a}.*[0-9]$`,`^[0-9]+${w}$`,`^${w}(${a}|${b})$`,`^${a}{2,3}${b}$`][k];
    const ok=[a+w+d,`${d}${d}${w}`,w+b,a+a+b][k],bad=[[b+a+d,a+w,d+a+w,a+d+b,'q'+w+d],[w+d,`${d}${w}${d}`,`x${d}${w}`,`${d}${w}s`],[w+a+b,w,a+w,w+'q',w+a+a],[a+b,a+a+a+a+b,b+a+a,a+a,a+a+b+b]][k];
    return{pt:[`Qual texto casa com a expressão regular estendida ${rx} ?`,ok,`Confira âncoras ^ e $, classes [ ] e quantificadores.`],en:[`Which string matches the extended regular expression ${rx} ?`,ok,`Check the ^ and $ anchors, classes [ ] and quantifiers.`],w:bad,sh:[`printf '%s\\n' ${ok} ${bad.join(' ')} | grep -E '${rx}'`,ok]}});

  const ip=n=>[24,16,8,0].map(s=>n>>>s&255).join('.'),mask=p=>ip(p?(0xffffffff<<(32-p))>>>0:0);
  const host=R=>{const b=R.pick([[10,R.int(0,255)],[172,R.int(16,31)],[192,168]]);return((b[0]<<24)|(b[1]<<16)|(R.int(0,255)<<8)|R.int(1,254))>>>0};
  const net=(h,p)=>(h&((0xffffffff<<(32-p))>>>0))>>>0,bc=(h,p)=>(net(h,p)|(0xffffffff>>>p))>>>0;
  fam(3,'net','cidr-rede',700,R=>{const h=host(R),p=R.int(20,29),n=net(h,p),size=2**(32-p);return{pt:[`Qual é o endereço de rede de ${ip(h)}/${p} ?`,ip(n),`Máscara ${mask(p)}; blocos de ${size} endereços.`],en:[`What is the network address of ${ip(h)}/${p} ?`,ip(n),`Mask ${mask(p)}; blocks of ${size} addresses.`],w:[ip((n+size)>>>0),ip((n-size)>>>0),ip(net(h,p+1)),ip(net(h,p-1)),ip(h),ip(net(h,24)),ip((n+1)>>>0)]}});
  fam(3,'net','cidr-bc',600,R=>{const h=host(R),p=R.int(20,29),b=bc(h,p),size=2**(32-p);return{pt:[`Qual é o endereço de broadcast de ${ip(h)}/${p} ?`,ip(b),`É o último endereço do bloco: rede ${ip(net(h,p))}, tamanho ${size}.`],en:[`What is the broadcast address of ${ip(h)}/${p} ?`,ip(b),`It is the last address of the block: network ${ip(net(h,p))}, size ${size}.`],w:[ip((b+size)>>>0),ip((b-size)>>>0),ip((b-1)>>>0),ip(bc(h,p-1)),ip(bc(h,p+1)),ip(net(h,p))]}});
  fam(3,'net','mesma-rede',500,R=>{const p=R.int(22,28),h=host(R),n=net(h,p),size=2**(32-p),inside=(n+R.int(1,size-2))>>>0;if(inside===h)return null;
    const out1=[(n+size+R.int(1,size-2))>>>0,(n-R.int(1,size-2))>>>0,(n+2*size+R.int(1,size-2))>>>0,(n+3*size+1)>>>0];
    return{pt:[`Qual endereço está na MESMA sub-rede que ${ip(h)}/${p} ?`,ip(inside),`A sub-rede vai de ${ip(n)} até ${ip(bc(h,p))}.`],en:[`Which address is in the SAME subnet as ${ip(h)}/${p} ?`,ip(inside),`The subnet spans ${ip(n)} to ${ip(bc(h,p))}.`],w:out1.map(ip)}});
  fam(3,'net','rota',500,R=>{const h=host(R),gws=R.some([1,2,3,4,5,6,7,8,9],4).map(x=>'10.255.0.'+x),ps=[8,16,24],best=R.int(0,2);
    const routes=ps.slice(0,best+1).map((p,i)=>`${ip(net(h,p))}/${p} via ${gws[i]}`);for(let i=best+1;i<3;i++)routes.push(`${ip((net(h,ps[i])+2**(32-ps[i]))>>>0)}/${ps[i]} via ${gws[i]}`);routes.push(`default via ${gws[3]}`);
    const t=R.shuffle(routes).join(' ; ');return{pt:[`Tabela: ${t}. Por qual gateway sai um pacote para ${ip(h)} ?`,gws[best],`Vence a rota que casa com o prefixo mais longo (/${ps[best]}).`],en:[`Table: ${t}. Which gateway carries a packet to ${ip(h)} ?`,gws[best],`The longest matching prefix wins (/${ps[best]}).`],w:gws}});
  fam(3,'disk','raid',300,R=>{const lv=R.pick([0,1,5,6,10]),tb=R.pick([1,2,4,6,8,10,12,16,18]),n=lv===1?2:lv===10?R.pick([4,6,8,10,12]):R.int(lv===6?4:3,12),cap=lv===0?n*tb:lv===1?tb:lv===5?(n-1)*tb:lv===6?(n-2)*tb:n/2*tb;
    return{pt:[`${n} discos de ${tb} TB em RAID ${lv}: qual a capacidade útil?`,cap+' TB',{0:'RAID 0 soma tudo.',1:'RAID 1 espelha: vale um disco.',5:'RAID 5 perde um disco em paridade.',6:'RAID 6 perde dois discos em paridade.',10:'RAID 10 perde metade no espelho.'}[lv]],en:[`${n} disks of ${tb} TB in RAID ${lv}: what is the usable capacity?`,cap+' TB',{0:'RAID 0 adds everything.',1:'RAID 1 mirrors: one disk.',5:'RAID 5 spends one disk on parity.',6:'RAID 6 spends two disks on parity.',10:'RAID 10 loses half to mirroring.'}[lv]],w:[n*tb,(n-1)*tb,(n-2)*tb,n/2*tb,tb,(n+1)*tb].map(x=>x+' TB').filter(x=>!x.startsWith('0 ')&&!x.startsWith('-'))}});
  fam(3,'disk','lvm',500,R=>{const pv=Array.from({length:R.int(2,3)},()=>R.pick([50,100,200,250,500])),lv=[R.int(1,6)*10,R.int(1,5)*5],vg=pv.reduce((a,b)=>a+b),free=vg-lv[0]-lv[1];if(free<0)return null;
    return{pt:[`Um VG foi criado com PVs de ${pv.join(' G, ')} G e tem LVs de ${lv.join(' G e ')} G. Quanto resta livre (ignorando metadados)?`,free+' G',`${vg} G no VG menos ${lv[0]+lv[1]} G alocados.`],en:[`A VG was built from PVs of ${pv.join(' G, ')} G and has LVs of ${lv.join(' G and ')} G. How much is free (ignoring metadata)?`,free+' G',`${vg} G in the VG minus ${lv[0]+lv[1]} G allocated.`],w:[vg,free+lv[0],free+lv[1],vg-lv[0],Math.abs(free-10),free+20].map(x=>x+' G')}});
  fam(3,'disk','dd',300,R=>{const bs=R.pick([1,2,4,8,16]),c=R.pick([128,256,512,1024,2048,4096])*R.int(1,5),mb=bs*c,u=x=>x+' MiB';
    return{pt:[`Qual o tamanho do arquivo criado por: dd if=/dev/zero of=teste.img bs=${bs}M count=${c} ?`,u(mb),`${bs} MiB × ${c} blocos.`],en:[`What size is the file created by: dd if=/dev/zero of=teste.img bs=${bs}M count=${c} ?`,u(mb),`${bs} MiB × ${c} blocks.`],w:[u(c),u(mb*2),u(mb/2),u(bs+c),u(mb+1024)]}});
  fam(3,'sec','iptables',600,R=>{const port=R.pick([22,80,443,25,53,3306,8080]),other=R.pick([21,23,110,143,5432].filter(x=>x!==port)),src=`10.${R.int(0,9)}.${R.int(0,9)}.0/24`,inside=src.replace('0/24',R.int(2,250)),outside=`192.168.${R.int(0,200)}.${R.int(2,250)}`;
    const t1=R.pick(['ACCEPT','DROP','REJECT']),t2=R.pick(['ACCEPT','DROP','REJECT'].filter(x=>x!==t1)),pol=R.pick(['ACCEPT','DROP']),from=R.int(0,1)?inside:outside,dp=R.int(0,2)?port:other;
    const res=dp===port?(from===inside?t1:t2):pol,rules=`-P INPUT ${pol} ; -A INPUT -p tcp -s ${src} --dport ${port} -j ${t1} ; -A INPUT -p tcp --dport ${port} -j ${t2}`;
    const names={ACCEPT:['ACCEPT: o pacote é aceito','ACCEPT: the packet is accepted'],DROP:['DROP: descartado sem resposta','DROP: silently discarded'],REJECT:['REJECT: recusado com resposta de erro','REJECT: refused with an error reply']},alt=Object.keys(names).filter(x=>x!==res);
    return{pt:[`Regras: ${rules}. Chega um TCP de ${from} para a porta ${dp}. O que acontece?`,names[res][0],`Vale a primeira regra que casar; se nenhuma casar, a política da chain.`],en:[`Rules: ${rules}. A TCP packet from ${from} arrives for port ${dp}. What happens?`,names[res][1],`The first matching rule wins; otherwise the chain policy applies.`],wr:[[...alt.map(x=>names[x][0]),'Vai para a chain FORWARD'],[...alt.map(x=>names[x][1]),'It goes to the FORWARD chain']]}});
  fam(3,'shell','expansao',800,R=>{const dir=R.some(['var','log','srv','app','home','web','data'],2),base=R.pick(files)+R.int(1,99),e1=R.pick(['tar','log','conf','bak']),e2=R.pick(['gz','old','xz','1']),f=`/${dir.join('/')}/${base}.${e1}.${e2}`,k=R.int(0,3),n=`${base}.${e1}.${e2}`;
    const ex=['${f##*/}','${f%/*}','${f%.*}','${f##*.}'][k],val=[n,'/'+dir.join('/'),f.slice(0,-(e2.length+1)),e2][k];
    return{pt:[`Com f=${f}, o que imprime echo ${ex} ?`,val,`# corta do começo, % corta do fim; dobrado (## / %%) pega o maior trecho.`],en:[`With f=${f}, what does echo ${ex} print?`,val,`# trims from the start, % from the end; doubled (## / %%) takes the longest match.`],w:[n,'/'+dir.join('/'),f.slice(0,-(e2.length+1)),e2,f.split('.')[0],`${e1}.${e2}`,base,f],sh:[`f=${f}; echo ${ex}`,val]}});
  fam(3,'shell','logica',600,R=>{const c=()=>R.pick(['true','false']),w=R.some(words,3),a=c(),b=c(),k=R.int(0,2);
    const line=[`${a} && echo ${w[0]} || echo ${w[1]}`,`${a} || ${b} && echo ${w[0]}; echo ${w[1]}`,`${a} && ${b} || echo ${w[0]}; echo ${w[1]}`][k],t=a==='true',u=b==='true';
    const res=k===0?[t?w[0]:w[1]]:k===1?[...(t||u?[w[0]]:[]),w[1]]:[...(t&&u?[]:[w[0]]),w[1]],s=x=>x.join(' e depois ')||'nada',se=x=>x.join(' then ')||'nothing';
    const all=[[w[0]],[w[1]],[w[0],w[1]],[],[w[1],w[0]]].filter(x=>s(x)!==s(res));const ws=R.some(all,3);
    return{pt:[`O que imprime: ${line}`,s(res),`&& roda se o anterior deu certo; || se falhou; ; roda sempre.`],en:[`What does this print: ${line}`,se(res),`&& runs on success; || on failure; ; always runs.`],wr:[ws.map(s),ws.map(se)],sh:[line,res.join('\n')]}});
  fam(3,'proc','loop',500,R=>{const a=R.int(1,6),b=a+R.int(3,9),st=R.int(2,3),k=R.int(0,1);let val=0,cnt=0;for(let i=a;i<=b;i+=st){val+=i;cnt++}
    const ans=k?cnt:val,body=k?'s=$((s+1))':'s=$((s+i))',line=`s=0; for i in $(seq ${a} ${st} ${b}); do ${body}; done; echo $s`;
    return{pt:[`O que imprime: ${line}`,ans,`seq ${a} ${st} ${b} gera de ${a} em passos de ${st} sem passar de ${b}.`],en:[`What does this print: ${line}`,ans,`seq ${a} ${st} ${b} counts from ${a} in steps of ${st} without passing ${b}.`],w:[ans+1,ans+st,Math.abs(ans-st),b,k?b-a+1:(a+b),ans+2],sh:[line,ans]}});
  return out;
}
// simulado numero n (1..): 35% conceito, 65% calculadas, sem repetir ate esgotar a fila
  const SIZE={1:[40,60],2:[60,90],3:[60,90]},cache={};
  function queues(Q,l){if(cache[l])return cache[l];const R=rng(hash('fila'+l)),bases=new Map(),fams=new Map();
    for(const q of Q){if(q.l!==l)continue;if(q.k==='f'){const b=q.id.slice(q.id.indexOf(':')+1)+'|'+q.id.split(/[-:]/)[0];(bases.get(b)||bases.set(b,[]).get(b)).push(q)}else(fams.get(q.fam)||fams.set(q.fam,[]).get(q.fam)).push(q)}
    const bs=R.shuffle([...bases.values()]),f=[],c=[],max=Math.max(...bs.map(v=>v.length));
    for(let r=0;r<max;r++)bs.forEach((v,i)=>{if(v.length>r)f.push(v[(i+r)%v.length])});
    const cl=R.shuffle([...fams.values()].map(v=>R.shuffle(v)));for(let i=0,more=true;more;i++){more=false;for(const v of cl)if(v[i]){c.push(v[i]);more=true}}
    return cache[l]={f,c}}
  function exam(Q,l,n){const {f,c}=queues(Q,l),size=SIZE[l][0],nf=Math.round(size*.35),nc=size-nf,
    take=(a,k)=>Array.from({length:k},(_,i)=>a[((n-1)*k+i)%a.length]);
    return rng(hash('ordem'+l+':'+n)).shuffle([...take(f,nf),...take(c,nc)])}
  const api={build,rng,hash,exam,SIZE};if(typeof module!=='undefined')module.exports=api;root.GEN=api;
})(typeof window!=='undefined'?window:globalThis);
