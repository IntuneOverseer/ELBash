(()=>{
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const icon=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const KEY='elbash-v1';
let db={cur:'Operador',players:{},theme:'neon',fx:true,lang:'pt'};
try{db=Object.assign(db,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}};
const EN=()=>db.lang==='en';
const L=(pt,en)=>EN()?en:pt, LI=a=>a[EN()?1:0];
const LVS={1:['Iniciante · Linux Essentials','Beginner · Linux Essentials'],2:['Intermediário · LPIC-1','Intermediate · LPIC-1'],3:['Avançado · LPIC-2','Advanced · LPIC-2']};

/* ---------- questoes: escritas + geradas ---------- */
const lines=id=>{let l=1;const o=[];for(const s of $(id).textContent.split('\n')){if(s[0]==='#'){l=+s[1];continue}const p=s.split('|');if(p.length===7)o.push({l,p})}return o};
const hPT=lines('#d-q'),hEN=lines('#d-qe');
const Q=hPT.map((x,i)=>({id:'h'+i,l:x.l,t:[x.p[0],hEN[i].p[0]],k:'f',fam:'hand',pt:x.p.slice(1),en:hEN[i].p.slice(1)})).concat(GEN.build({F_CMD,F_OPT,F_FILE,F_PORT,F_SIG}));
const byId=new Map(Q.map(q=>[q.id,q]));
const view=q=>{const x=EN()?q.en:q.pt;return{q:x[0],o:x.slice(1,5),e:x[5],t:LI(q.t)}};  // o[0] e a certa

/* ---------- jogador, pontos, trofeus ---------- */
const P=()=>{const p=db.players[db.cur]||(db.players[db.cur]={pts:0,ok:{},miss:{},wrong:{},streak:0,best:0,exam:0,tro:{},cmds:0});p.seen=p.seen||{};p.hist=p.hist||{};p.att=p.att||{};return p};
const RANKS=[[0,'Recruta do shell','Shell recruit'],[300,'Usuário','User'],[900,'Operador','Operator'],[2000,'Administrador','Administrator'],[4000,'Root em treinamento','Root in training'],[7000,'Mestre do kernel','Kernel master']];
const TRO=[
 ['boot','power','Primeiro boot','First boot','Ligou o Linux','Booted Linux',p=>p.booted],
 ['cmd','key','Mão na massa','Hands on','Executou 25 comandos','Ran 25 commands',p=>p.cmds>=25],
 ['m1','miss','Primeira missão','First mission','Concluiu 1 missão','Finished 1 mission',p=>Object.keys(p.miss).length>=1],
 ['m10','rocket','Em campo','In the field','Concluiu 10 missões','Finished 10 missions',p=>Object.keys(p.miss).length>=10],
 ['mall','crown','Sysadmin completo','Full sysadmin','Concluiu todas as missões','Finished every mission',p=>Object.keys(p.miss).length>=MISSOES.length],
 ['q25','lib','Estudioso','Studious','25 questões certas','25 correct answers',p=>Object.keys(p.ok).length>=25],
 ['q100','books','Maratonista','Marathoner','100 questões certas','100 correct answers',p=>Object.keys(p.ok).length>=100],
 ['q250','books','Biblioteca viva','Living library','250 questões certas','250 correct answers',p=>Object.keys(p.ok).length>=250],
 ['s10','fire','Sequência','Streak','10 acertos seguidos','10 right in a row',p=>p.best>=10],
 ['ex','cap','Aprovado','Passed','70% ou mais em um simulado','70% or more in a mock exam',p=>p.exam>=70],
];
function toast(h){const t=$('#toast');t.innerHTML=h;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),3200)}
function update(){
  const p=P();
  for(const [id,ic,n,ne,,,f] of TRO) if(!p.tro[id]&&f(p)){p.tro[id]=Date.now();toast(`${icon(ic)} ${L('Troféu desbloqueado','Trophy unlocked')}: <b>${L(n,ne)}</b>`)}
  let i=RANKS.findLastIndex(r=>p.pts>=r[0]);const next=RANKS[i+1];
  $('#pname').textContent=db.cur;$('#plevel').textContent=L(RANKS[i][1],RANKS[i][2]);$('#ppts').textContent=`${p.pts} ${L('pontos','points')}`+(next?` · ${L('próximo em','next at')} ${next[0]}`:'');
  $('#pbar').style.width=(next?100*(p.pts-RANKS[i][0])/(next[0]-RANKS[i][0]):100)+'%';save();
}

/* ---------- Linux (v86) + terminal ---------- */
const THEMES={
 neon:[['Neon (padrão)','Neon (default)'],['Cyberpunk: ciano e magenta','Cyberpunk: cyan and magenta'],{background:'#05050c',foreground:'#e8e9ff',cursor:'#00eaff'}],
 matrix:[['Matriz verde','Green matrix'],['Chuva de código na interface toda','Code rain across the whole interface'],{background:'#00000000',foreground:'#6dff8f',cursor:'#00ff55',blue:'#35c76a',cyan:'#8dffb0',yellow:'#caff70'}],
 anime:[['Anime claro','Light anime'],['Branco, azul e rosa com pétalas','White, blue and pink with petals'],{background:'#ffffff',foreground:'#1f2a4d',cursor:'#d4337f',green:'#0f7a45',brightGreen:'#0f7a45',blue:'#1668c9',brightBlue:'#1668c9',cyan:'#0b7285',brightCyan:'#0b7285',yellow:'#8a5a00',brightYellow:'#8a5a00',white:'#57648c',brightWhite:'#1f2a4d',selectionBackground:'#bcd6f5'}],
 ermo:[['Ermo','Wasteland'],['Aparelho de pulso em fósforo verde','Wrist device in green phosphor'],{background:'#061003',foreground:'#b8ff5c',cursor:'#aaff33',blue:'#8fd14f',cyan:'#d8ffa0',green:'#aaff33'}],
 retro:[['Retrofuturo 85','Retro future 85'],['Pôr do sol, grade e rastros de luz','Sunset, grid and light trails'],{background:'#10061f',foreground:'#fff1e0',cursor:'#ffb13b'}],
 berinjela:[['Berinjela','Aubergine'],['Inspirado no terminal do Ubuntu: roxo berinjela e laranja','Inspired by the Ubuntu terminal: aubergine and orange'],{background:'#300a24',foreground:'#ffffff',cursor:'#ffffff',selectionBackground:'#6b3a5c',black:'#2e3436',red:'#ef5350',green:'#8ae234',yellow:'#fce94f',blue:'#729fcf',magenta:'#ad7fa8',cyan:'#34e2e2',white:'#d3d7cf',brightBlack:'#8a8d88',brightRed:'#ff6e67',brightGreen:'#8ae234',brightYellow:'#fce94f',brightBlue:'#8fb6e0',brightMagenta:'#c9a0c4',brightCyan:'#34e2e2',brightWhite:'#ffffff'},1],
 laranja:[['Laranja claro','Light orange'],['Área de trabalho clara com janela de terminal berinjela','Light desktop with an aubergine terminal window'],{background:'#300a24',foreground:'#ffffff',cursor:'#ffffff',selectionBackground:'#6b3a5c',black:'#2e3436',red:'#ef5350',green:'#8ae234',yellow:'#fce94f',blue:'#729fcf',magenta:'#ad7fa8',cyan:'#34e2e2',white:'#d3d7cf',brightBlack:'#8a8d88',brightRed:'#ff6e67',brightGreen:'#8ae234',brightYellow:'#fce94f',brightBlue:'#8fb6e0',brightMagenta:'#c9a0c4',brightCyan:'#34e2e2',brightWhite:'#ffffff'},1],
};
const FONT0=['ui-monospace,"Cascadia Mono",Consolas,"DejaVu Sans Mono",monospace',15],FONTU=['"Ubuntu Mono",ui-monospace,monospace',17];
function termFont(t){const u=THEMES[t][3],[f,n]=u?FONTU:FONT0;
  const set=()=>{if(db.theme!==t)return;term.options.fontFamily=f;term.options.fontSize=n;refit()};
  u?Promise.all([document.fonts.load('17px "Ubuntu Mono"'),document.fonts.load('bold 17px "Ubuntu Mono"')]).then(set,set):set()}
const term=new Terminal({fontFamily:'ui-monospace,"Cascadia Mono",Consolas,"DejaVu Sans Mono",monospace',fontSize:15,cursorBlink:true,scrollback:3000,allowTransparency:true});
const fit=new FitAddon.FitAddon();term.loadAddon(fit);term.open($('#term'));
let emu=null,ready=false,ctl='',nid=0,waiting={},buf=[],bootState=null;
const bin=id=>{const s=atob($('#'+id).textContent),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
let ASSETS;
const enc=new TextEncoder(), dec=new TextDecoder();
const send=(port,str)=>emu&&emu.serial_send_bytes(port,enc.encode(str));
function guest(cmd){return new Promise(res=>{if(!ready)return res(-1);const id='j'+(++nid);waiting[id]=res;send(1,id+' '+cmd+'\n');setTimeout(()=>{if(waiting[id]){delete waiting[id];res(-1)}},20000)})}
/* ---------- sugestao de comando ---------- */
let out='',pend={},lastSug=null;
function flush(){if(!buf.length)return;const u=new Uint8Array(buf);buf=[];out=(out+dec.decode(u,{stream:true})).slice(-4000);term.write(u)}
setInterval(flush,25);
const clean=s=>s.replace(/[\x00-\x1f\x7f]/g,'').trim();
term.parser.registerOscHandler(777,data=>{
  const [k,...r]=data.split(';');
  if(k==='fix')pend.fix=clean(r.join(';'));
  else if(k==='typo')pend.typo={w:r[0],c:(r[1]||'').split(' ').filter(Boolean)};
  else if(k==='cmd'&&ready){const rc=+r[0],line=clean(r.slice(1).join(';'));
    const txt=out.replace(/\x1b\][^\x07]*\x07/g,'');out='';
    lastSug=pend.typed?suggest(rc,line,txt,pend):null;pend={};drawSug()}
  return true;
});
const SUDO=/^sudo\s+/;
function suggest(rc,line,txt,p){
  if(p.typo)return{msg:['Comando não encontrado. Você quis dizer:','Command not found. Did you mean:'],c:p.typo.c.map(x=>line.replace(p.typo.w,()=>x))};
  if(p.fix)return{msg:p.fix==='ajuda'?['Comando não encontrado. Veja os principais:','Command not found. See the main ones:']:['Tente este comando:','Try this command:'],c:[p.fix]};
  if(!rc||!line)return null;
  const words=line.split(/\s+/),sudo=SUDO.test(line),cmd=words[sudo?1:0]||'',last=words[words.length-1];
  if(/command not found|comando não encontrado/.test(txt))return{msg:['Comando não encontrado.','Command not found.'],c:['ajuda']};
  if(/Permission denied|Operation not permitted|are you root|Only root|must be superuser|you must be root|Permissão negada|Operação não permitida|apenas o (root|superusuário)|necessário ser superusuário|privilégios de superusuário|Somente o superusuário/i.test(txt)){
    if(/^\.\//.test(line))return{msg:['O script não tem permissão de execução:','The script is not executable:'],c:['chmod +x '+words[0],line]};
    const red=line.match(/^(.*?)\s*(>>?)\s*(\S+)$/);
    if(red&&!sudo)return{msg:['O redirecionamento não herda o sudo. Use tee:','Redirection does not inherit sudo. Use tee:'],c:[`${red[1]} | sudo tee ${red[2]==='>>'?'-a ':''}${red[3]}`]};
    if(!sudo&&cmd!=='cd')return{msg:['Permissão negada. Repita como administrador (senha: aluno):','Permission denied. Run it as administrator (password: aluno):'],c:['sudo '+line]};
    return{msg:['Permissão negada. Confira dono e modo:','Permission denied. Check owner and mode:'],c:['ls -ld '+last,'id']}}
  if(/Directory not empty|Diretório não vazio/.test(txt))return{msg:['A pasta não está vazia. Confira antes de apagar tudo:','The folder is not empty. Look before deleting everything:'],c:['ls -la '+last,'rm -r '+last]};
  if(/No such file or directory|Arquivo ou diretório inexistente/i.test(txt)){
    if(cmd==='mkdir')return{msg:['Falta uma pasta no caminho. O -p cria todas:','A folder is missing in the path. -p creates them all:'],c:[line.replace('mkdir','mkdir -p')]};
    return{msg:['Arquivo ou pasta não encontrado. Veja onde está e o que existe:','File or folder not found. Check where you are and what exists:'],c:['ls -la','pwd']}}
  if(/Is a directory|omitting directory|É um diretório|omitindo o diretório/i.test(txt)){
    if(cmd==='cp'||cmd==='rm')return{msg:['É uma pasta. Use -r:','It is a directory. Use -r:'],c:[line.replace(cmd,cmd+' -r')]};
    return{msg:['É uma pasta. Para ver o conteúdo:','It is a directory. To see inside:'],c:['ls -la '+last]}}
  if(/Not a directory|Não é um diretório/i.test(txt))return{msg:['Isso é um arquivo, não uma pasta:','That is a file, not a folder:'],c:['cat '+last,'ls -la']};
  if(/File exists|Arquivo existe/.test(txt))return{msg:['Já existe. Confira:','It already exists. Check:'],c:['ls -la']};
  if(/invalid option|unrecognized option|missing (file )?operand|missing destination|Usage:|usage:|opção inválida|opção não reconhecida|opção desconhecida|a opção .* (inválida|desconhecida)|falta (o )?operando|Uso:/.test(txt))return{msg:['Opção ou argumento incorreto. Consulte o uso:','Wrong option or argument. Check the usage:'],c:[cmd+' --help','man '+cmd]};
  if(/syntax error|erro de sintaxe/.test(txt))return{msg:['Erro de sintaxe: confira aspas, parênteses e espaços.','Syntax error: check quotes, parentheses and spaces.'],c:[]};
  return null;
}
function drawSug(){
  const el=$('#sug'),s=lastSug,was=el.hidden;el.hidden=!s;
  if(s){el.innerHTML=`<div class="row"><span class="lab">${icon('bulb')}${esc(LI(s.msg))}</span>${s.c.map(c=>`<button class="cmd">${esc(c)}</button>`).join('')}</div>${s.c.length?`<small class="mut">${L('Clique para escrever no terminal; depois aperte Enter.','Click to type it into the terminal; then press Enter.')}</small>`:''}`;
    el.querySelectorAll('.cmd').forEach((b,i)=>b.onclick=()=>typeCmd(s.c[i]))}
  if(was!==el.hidden||s)refit();
}
function typeCmd(c){go('term');if(ready)send(0,'\x15'+clean(c));term.focus()}
let fitT;function refit(){clearTimeout(fitT);fitT=setTimeout(()=>{if(!$('#s-term').classList.contains('on'))return;fit.fit();if(ready)guest(`stty -F /dev/ttyS0 rows ${term.rows} cols ${term.cols}`)},80)}
new ResizeObserver(refit).observe($('#termbox'));
term.onData(d=>{if(!ready)return;send(0,d);if(d.includes('\r')){pend.typed=1;const p=P();p.cmds++;update()}});
async function start(){
  ready=false;$('#boot').style.display='flex';bootState=null;drawBoot();term.reset();ctl='';buf=[];out='';pend={};lastSug=null;drawSug();
  try{
    if(!ASSETS)ASSETS={wasm:bin('a-wasm'),bios:bin('a-bios'),vga:bin('a-vga'),kernel:bin('a-kernel'),initrd:bin('a-initrd')};
    const ab=u=>u.slice().buffer;
    emu=new V86({wasm_fn:async imp=>(await WebAssembly.instantiate(ASSETS.wasm,imp)).instance.exports,
      memory_size:256<<20,vga_memory_size:2<<20,bios:{buffer:ab(ASSETS.bios)},vga_bios:{buffer:ab(ASSETS.vga)},
      bzimage:{buffer:ab(ASSETS.kernel)},initrd:{buffer:ab(ASSETS.initrd)},
      cmdline:'console=ttyS0 quiet tsc=reliable mitigations=off random.trust_cpu=on rdinit=/init'+(EN()?' elblang=en':''),
      uart1:true,autostart:true,disable_keyboard:true,disable_mouse:true,disable_speaker:true});
  }catch(e){bootState=e.message;drawBoot();return}
  let seen='';
  emu.add_listener('serial0-output-byte',b=>{buf.push(b);if(!ready&&seen.length<20000){seen+=String.fromCharCode(b);check()}});
  emu.add_listener('serial1-output-byte',b=>{ctl+=String.fromCharCode(b);if(b!==10)return;const m=ctl.match(/@@(\w+):(\d+)/);ctl='';if(!m)return;
    if(m[1]==='READY'){agent=true;check();return}const f=waiting[m[1]];if(f){delete waiting[m[1]];f(+m[2])}});
  let agent=false;
  function check(){if(ready||!agent||!seen.includes('@elbash'))return;ready=true;$('#boot').style.display='none';P().booted=1;guestLang();update();refit();term.focus();if(mission!==null)setupMission(mission)}
}
const guestLang=()=>guest(`echo ${EN()?'en':'pt'} > /tmp/elb-lang; chmod 644 /tmp/elb-lang`);
function drawBoot(){$('#bootmsg').textContent=bootState?L('Não foi possível ligar o Linux: ','Could not boot Linux: ')+bootState:L('Ligando o Linux…','Booting Linux…');$('#bootsub').textContent=L('Leva alguns segundos.','It takes a few seconds.')}
$('#b-reboot').onclick=async()=>{if(emu){await emu.destroy();emu=null}start()};
$('#b-help').onclick=()=>{if(ready){send(0,'\x15ajuda\r');term.focus()}};

/* ---------- missoes ---------- */
let mission=null,mstate=null,usedSol={};
const mtx=i=>EN()?MIS_EN[i]:[MISSOES[i][2],MISSOES[i][3],MISSOES[i][4]];
function setStat(s){mstate=s;const el=$('#mstat');if(!el)return;const i=mission;
  el.innerHTML={prep:L('Preparando…','Preparing…'),ready:L('Pronto. Faça no terminal e clique em Verificar.','Ready. Do it in the terminal and click Check.'),fail:L('Falha ao preparar. Reinicie o Linux.','Setup failed. Restart Linux.'),wait:L('Aguardando o Linux ligar…','Waiting for Linux to boot…'),check:L('Conferindo no Linux…','Checking inside Linux…'),ok:icon('ok')+L(' Correto.',' Correct.'),no:icon('no')+L(' Ainda não. Confira o enunciado e tente de novo.',' Not yet. Read the task again and retry.'),hint:esc(i===null?'':mtx(i)[2]),sol:i===null?'':`<code>${esc(MISSOES[i][5])}</code> ${L('(vale metade dos pontos)','(half points)')}`,'':''}[s||'']}
async function setupMission(i){const m=MISSOES[i];setStat('prep');const r=await guest(`${PREP}; ${m[6]}; ${POS}`);if(mission===i)setStat(r<0?'fail':'ready')}
function drawMission(){
  const bar=$('#mbar');bar.hidden=mission===null;if(mission===null)return;const i=mission,m=MISSOES[i],x=mtx(i);
  bar.innerHTML=`<b>${icon('miss')}${esc(x[0])}</b> <span class="mut">· ${m[1]} ${L('pontos','points')}</span><p>${esc(x[1])}</p><div class="row"><button id="m-ok">${icon("check")}${L('Verificar','Check')}</button><button id="m-hint">${icon("bulb")}${L('Dica','Hint')}</button><button id="m-sol">${icon("eye")}${L('Ver solução','Show solution')}</button><button id="m-x">${icon("no")}${L('Fechar','Close')}</button><span id="mstat" class="mut lab"></span></div>`;
  $('#m-hint').onclick=()=>setStat('hint');$('#m-sol').onclick=()=>{usedSol[i]=1;setStat('sol')};
  $('#m-x').onclick=()=>{mission=null;drawMission();refit()};
  $('#m-ok').onclick=async()=>{if(!ready)return;setStat('check');const r=await guest(m[7]);if(mission!==i)return;
    if(r===0){const p=P();if(!p.miss[i]){const pts=usedSol[i]?m[1]/2:m[1];p.miss[i]=1;p.pts+=pts;toast(`${icon('ok')} ${L('Missão concluída','Mission complete')}: +${pts}`)}setStat('ok');update()}else setStat('no')};
  setStat(mstate);
}
function showMission(i){mission=i;usedSol[i]=0;mstate=ready?'':'wait';drawMission();go('term');if(ready)setupMission(i);term.focus()}
function vMiss(){const p=P();$('#s-miss').innerHTML=`<h1>${L('Missões','Missions')}</h1><p class="mut">${L('Tarefas de trabalho real. A conferência é feita dentro do Linux.','Real work tasks. They are checked inside Linux.')}</p>`+[1,2,3].map(l=>`<h2>${LI(LVS[l])}</h2><div class="grid">`+MISSOES.map((m,i)=>m[0]!==l?'':`<div class="card ${p.miss[i]?'done':''}"><b>${p.miss[i]?icon('ok'):''}${esc(mtx(i)[0])}</b><p>${esc(mtx(i)[1])}</p><div class="row"><button data-m="${i}">${icon("play")}${p.miss[i]?L('Refazer','Redo'):L('Começar','Start')}</button><span class="mut">${m[1]} pts</span></div></div>`).join('')+'</div>').join('');
  $('#s-miss').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>showMission(+b.dataset.m))}

/* ---------- questoes ---------- */
let qf={l:1,t:'',m:'new'},cur=null,qOnlyWrong=false,qAnim=false,qWait=false;
const QN=[30,50,100,200];
const desafio=()=>db.qmode!=='e';  // padrao: desafio (resposta so no final)
function pool(){const p=P();return Q.filter(q=>q.l===qf.l&&(!qf.t||q.t[0]===qf.t)&&(qf.m==='all'||(qf.m==='new'&&!p.seen[q.id])||(qf.m==='wrong'&&p.wrong[q.id])))}
function vQuiz(){
  if(desafio())return vChal();
  const topics=[...new Map(Q.filter(q=>q.l===qf.l).map(q=>[q.t[0],q.t])).values()],p=P(),total=Q.filter(q=>q.l===qf.l).length;
  $('#s-quiz').innerHTML=`<h1>${L('Questões','Questions')}</h1>${modeSw()}<p class="mut">${Q.length.toLocaleString(db.lang)} ${L('questões no sistema','questions in the system')} (${total.toLocaleString(db.lang)} ${L('neste nível','at this level')}). ${L('Você acertou','You got right')} ${Object.keys(p.ok).length}.</p>
  <div class="row"><select id="ql" aria-label="${L('Nível','Level')}">${[1,2,3].map(l=>`<option value="${l}" ${qf.l===l?'selected':''}>${LI(LVS[l])}</option>`).join('')}</select>
  <select id="qt" aria-label="${L('Assunto','Topic')}"><option value="">${L('Todos os assuntos','All topics')}</option>${topics.map(t=>`<option value="${t[0]}" ${qf.t===t[0]?'selected':''}>${LI(t)}</option>`).join('')}</select>
  <select id="qm" aria-label="${L('Filtro','Filter')}"><option value="new">${L('Ainda não vistas','Not seen yet')}</option><option value="all">${L('Todas','All')}</option><option value="wrong">${L('Revisar erradas','Review mistakes')}</option></select><span class="mut" id="qn0"></span></div><div id="qbox" style="margin-top:12px;max-width:760px"></div>`;
  $('#qm').value=qf.m;wireMode();
  $('#ql').onchange=e=>{qf.l=+e.target.value;qf.t='';cur=null;vQuiz()};$('#qt').onchange=e=>{qf.t=e.target.value;cur=null;vQuiz()};$('#qm').onchange=e=>{qf.m=e.target.value;cur=null;vQuiz()};
  cur?drawQ():nextQ();
}
function pickOne(n){
  // metade conceito, metade pratica; dentro da pratica, sorteia primeiro o tipo
  const f=n.filter(q=>q.k==='f'),c=n.filter(q=>q.k==='c');let src=(Math.random()<.5&&f.length)||!c.length?f:c;
  if(src===c){const fams=[...new Set(c.map(q=>q.fam))],fm=fams[Math.random()*fams.length|0];src=c.filter(q=>q.fam===fm)}
  return src[Math.random()*src.length|0];
}
function grade(q,r){const p=P(),id=q.id;p.seen[id]=1;
  if(r===0){if(!p.ok[id]){p.ok[id]=1;p.pts+=10*q.l}delete p.wrong[id];p.streak++;p.best=Math.max(p.best,p.streak)}else{p.wrong[id]=1;p.streak=0}}
function nextQ(){
  const n=pool(),box=$('#qbox');$('#qn0').textContent=`${n.length.toLocaleString(db.lang)} ${L('no filtro','in filter')}`;
  if(!n.length){cur=null;box.innerHTML=`<div class="card">${L('Nada neste filtro. Escolha outro.','Nothing in this filter. Pick another.')}</div>`;return}
  cur={q:pickOne(n),o:shuffle([0,1,2,3]),r:null};drawQ();
}
const mark=(ok,t)=>`<span class="mark">${icon(ok?'ok':'no')}${t}</span>`;
function drawQ(){
  const box=$('#qbox'),v=view(cur.q),done=cur.r!==null;$('#qn0').textContent=`${pool().length.toLocaleString(db.lang)} ${L('no filtro','in filter')}`;
  box.innerHTML=`<div class="card"><span class="mut">${esc(v.t)}</span><p><b>${esc(v.q)}</b></p>${cur.o.map(i=>`<button class="opt ${done&&i===0?'ok':''} ${done&&i===cur.r&&i!==0?'bad':''}" data-i="${i}" ${done?'disabled':''}><span>${esc(v.o[i])}</span>${done&&i===0?mark(1,L('RESPOSTA CERTA','RIGHT ANSWER')):done&&i===cur.r?mark(0,L('VOCÊ ERROU','YOUR PICK: WRONG')):''}</button>`).join('')}<div id="qfb">${done?`<div class="verdict ${cur.r===0?'ok':'bad'} lab" role="status">${cur.r===0?icon('ok')+L('Você acertou.','You got it right.'):icon('no')+L('Você errou. A resposta certa está em verde.','Wrong. The right answer is in green.')}</div><p>${esc(v.e)}</p><button id="qn">${icon("next")}${L('Próxima','Next')}</button>`:''}</div></div>`;
  if(done){$('#qn').onclick=nextQ;$('#qn').focus();return}
  box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
    cur.r=+b.dataset.i;grade(cur.q,cur.r);
    update();drawQ();
  });
}

/* ---------- desafio: responde tudo e ve a nota no final ---------- */
const modeSw=()=>`<div class="seg" role="group" aria-label="${L('Modo','Mode')}">${[['d',L('Desafio','Challenge'),L('resposta só no final','answers at the end')],['e',L('Estudo','Study'),L('resposta na hora','answer right away')]].map(([k,n,d])=>`<button data-mode="${k}" class="${desafio()===(k==='d')?'on':''}" aria-pressed="${desafio()===(k==='d')}"><b>${n}</b><small>${d}</small></button>`).join('')}</div>`;
const wireMode=()=>$('#s-quiz').querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{db.qmode=b.dataset.mode;save();cur=null;vQuiz()});
const rights=c=>c.r.filter(r=>r===0).length;
const num=n=>n.toLocaleString(db.lang);
function startChal(n){
  let rest=pool();const ids=[];
  while(ids.length<n&&rest.length){const q=pickOne(rest);ids.push(q.id);rest=rest.filter(x=>x!==q)}
  if(!ids.length)return;
  P().chal={l:qf.l,t:qf.t,ids,o:ids.map(()=>shuffle([0,1,2,3])),r:[],done:false};qOnlyWrong=false;save();vQuiz();
}
function finishChal(){
  const p=P(),c=p.chal;if(!c||c.done||!c.r.length)return;const before=p.pts;
  c.r.forEach((r,i)=>{const q=byId.get(c.ids[i]);if(q)grade(q,r)});
  c.done=true;c.pts=p.pts-before;qAnim=true;qOnlyWrong=false;update();save();vQuiz();$('#s-quiz').scrollTop=0;
}
function vChal(){
  const c=P().chal,s=$('#s-quiz'),head=`<h1>${L('Questões','Questions')}</h1>${modeSw()}`;
  if(c&&!c.done&&c.r.length>=c.ids.length)return finishChal();
  if(!c){
    const topics=[...new Map(Q.filter(q=>q.l===qf.l).map(q=>[q.t[0],q.t])).values()],have=pool().length,want=db.qn||30,n=Math.min(want,have);
    s.innerHTML=head+`<div class="row"><select id="ql" aria-label="${L('Nível','Level')}">${[1,2,3].map(l=>`<option value="${l}" ${qf.l===l?'selected':''}>${LI(LVS[l])}</option>`).join('')}</select>
  <select id="qt" aria-label="${L('Assunto','Topic')}"><option value="">${L('Todos os assuntos','All topics')}</option>${topics.map(t=>`<option value="${t[0]}" ${qf.t===t[0]?'selected':''}>${LI(t)}</option>`).join('')}</select>
  <select id="qm" aria-label="${L('Filtro','Filter')}"><option value="new">${L('Ainda não vistas','Not seen yet')}</option><option value="all">${L('Todas','All')}</option><option value="wrong">${L('Revisar erradas','Review mistakes')}</option></select><span class="mut" id="qn0">${num(have)} ${L('no filtro','in filter')}</span></div>
  <div class="card setup"><p><b>${L('Quantas perguntas você quer responder?','How many questions do you want?')}</b></p><div class="row">${QN.map(x=>`<button class="qty ${want===x?'on':''}" data-n="${x}" aria-pressed="${want===x}">${x}</button>`).join('')}<label>${L('Outra quantidade','Other amount')} <input type="number" id="qcustom" min="1" max="${have}" value="${QN.includes(want)?'':want}" style="width:96px"></label></div>
  <p class="mut">${have?(want>have?L(`Este filtro tem só ${num(have)}; o desafio terá ${num(have)}.`,`This filter has only ${num(have)}; the challenge will have ${num(have)}.`):L('Responda em sequência. A nota e as respostas aparecem no final.','Answer them in a row. Your score and the answers show up at the end.')):L('Nada neste filtro. Escolha outro.','Nothing in this filter. Pick another.')}</p><button id="qgo" ${have?'':'disabled'}>${icon('play')}${L('Começar','Start')} (<span id="qgon">${num(n)}</span>)</button></div>`;
    $('#qm').value=qf.m;wireMode();
    $('#ql').onchange=e=>{qf.l=+e.target.value;qf.t='';vQuiz()};$('#qt').onchange=e=>{qf.t=e.target.value;vQuiz()};$('#qm').onchange=e=>{qf.m=e.target.value;vQuiz()};
    s.querySelectorAll('.qty').forEach(b=>b.onclick=()=>{db.qn=+b.dataset.n;save();vQuiz()});
    $('#qcustom').oninput=e=>{const v=Math.floor(+e.target.value);if(v>0){db.qn=v;save();$('#qgon').textContent=num(Math.min(v,have));s.querySelectorAll('.qty').forEach(b=>b.classList.toggle('on',+b.dataset.n===v))}};
    $('#qgo').onclick=()=>startChal(db.qn||30);return}
  const total=c.ids.length,done=c.r.length;
  if(!c.done){
    const q=byId.get(c.ids[done]),v=view(q);
    s.innerHTML=head+`<div class="chal"><div><div class="card" id="qbox"><span class="mut">${L('Pergunta','Question')} ${done+1} ${L('de','of')} ${total} · ${esc(v.t)}</span><p><b>${esc(v.q)}</b></p>${c.o[done].map(i=>`<button class="opt" data-i="${i}"><span>${esc(v.o[i])}</span></button>`).join('')}</div>
    <div class="row" style="margin-top:10px"><button id="qend" ${done?'':'disabled'}>${icon('check')}${L('Encerrar e ver nota','Finish and see score')}</button><button id="qdrop">${icon('no')}${L('Descartar desafio','Discard challenge')}</button></div></div>
    <aside class="card score"><span class="mut">${L('Respondidas','Answered')}</span><div class="big">${done}<small> / ${total}</small></div><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><i style="width:${done/total*100}%"></i></div><p class="mut">${L('A nota aparece no final. Pode fechar e continuar depois.','Your score shows at the end. You can close and continue later.')}</p></aside></div>`;
    wireMode();qWait=false;
    s.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(qWait)return;qWait=true;b.classList.add('sel');c.r.push(+b.dataset.i);save();setTimeout(vQuiz,220)});
    $('#qend').onclick=finishChal;
    $('#qdrop').onclick=e=>{const b=e.currentTarget;if(!b.dataset.sure){b.dataset.sure=1;b.innerHTML=icon('no')+L('Clique de novo para descartar','Click again to discard');return}P().chal=null;save();vQuiz()};
    return}
  const ok=rights(c),pc=Math.round(ok/done*100),full=done===total,win=pc>=70,wrong=done-ok;
  const rows=c.r.map((r,n)=>({r,n,q:byId.get(c.ids[n])})).filter(x=>x.q&&(!qOnlyWrong||x.r!==0));
  s.innerHTML=head+`<div class="chal"><div><div class="row"><button id="qnew">${icon('play')}${L('Novo desafio','New challenge')}</button><button id="qwr" aria-pressed="${qOnlyWrong}" ${wrong?'':'disabled'}>${icon('eye')}${qOnlyWrong?L('Mostrar todas','Show all'):L('Só as que errei','Only my mistakes')+` (${wrong})`}</button></div>`
  +rows.map(({r,n,q})=>{const v=view(q),mine=esc(v.o[r]);return`<div class="card rev"><span class="mut">${L('Pergunta','Question')} ${n+1} · ${esc(v.t)}</span><p><b>${esc(v.q)}</b></p>${r===0?`<div class="ans ok"><span>${L('Sua resposta','Your answer')}: ${mine}</span>${mark(1,L('VOCÊ ACERTOU','YOU GOT IT'))}</div>`:`<div class="ans bad"><span>${L('Sua resposta','Your answer')}: ${mine}</span>${mark(0,L('VOCÊ ERROU','YOUR PICK: WRONG'))}</div><div class="ans ok"><span>${esc(v.o[0])}</span>${mark(1,L('RESPOSTA CERTA','RIGHT ANSWER'))}</div>`}${esc(v.e)}</div>`}).join('')+`</div>
  <aside class="card score ${win?'win':'low'}${qAnim?' pop':''}" role="status"><span class="mut">${L('Sua nota','Your score')}</span><div class="ring" style="--p:${pc}"><div class="big" id="qpc">${pc}<small>%</small></div></div><p class="hit"><b>${ok}</b> ${L('certas de','right out of')} <b>${done}</b></p>${full?'':`<p class="mut">${L(`Encerrado antes do fim: ${done} de ${total} respondidas.`,`Finished early: ${done} of ${total} answered.`)}</p>`}<p class="lab">${win?icon('ok')+(full?L('Acima da meta de 70%. Mandou bem!','Above the 70% target. Well done!'):L('Acima da meta nas que respondeu.','Above the target on the ones you answered.')):L('Meta: 70%. Revise os erros e tente de novo.','Target: 70%. Review your mistakes and try again.')}</p><p class="mut">+${num(c.pts)} ${L('pontos no ranking','ranking points')}</p></aside></div>`;
  wireMode();
  $('#qnew').onclick=()=>{P().chal=null;save();vQuiz()};$('#qwr').onclick=()=>{qOnlyWrong=!qOnlyWrong;vQuiz()};
  if(qAnim){qAnim=false;celebrate(pc,win&&full)}
}
function celebrate(pc,party){
  if(!db.fx||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const el=$('#qpc'),t0=performance.now(),step=t=>{const k=Math.min(1,(t-t0)/1200),v=Math.round(pc*(1-Math.pow(1-k,3)));el.innerHTML=`${v}<small>%</small>`;el.parentNode.style.setProperty('--p',v);if(k<1&&el.isConnected)requestAnimationFrame(step)};
  el.innerHTML='0<small>%</small>';el.parentNode.style.setProperty('--p',0);requestAnimationFrame(step);
  if(!party)return;const box=document.createElement('div');box.className='conf';box.setAttribute('aria-hidden','true');
  box.innerHTML=Array.from({length:110},(_,i)=>`<span style="left:${Math.random()*100}%;background:var(${['--a','--b','--ok'][i%3]});animation-delay:${(Math.random()*.9).toFixed(2)}s;animation-duration:${(1.8+Math.random()*1.6).toFixed(2)}s"></span>`).join('');
  document.body.appendChild(box);setTimeout(()=>box.remove(),4600);
}

/* ---------- simulado ---------- */
let ex=null,exT,exRes=null,exNum={},pre=null;
const NEX=300;
const nextNum=l=>{const h=P().hist[l]||{};for(let n=1;n<=NEX;n++)if(h[n]===undefined)return n;return 1};
const att=l=>P().att[l]||(P().att[l]={});  // ultima tentativa de cada simulado
const lock=on=>document.querySelectorAll('nav button').forEach(b=>b.disabled=on&&b.dataset.v!=='exam');
const chips=l=>{const h=P().hist[l]||{},a=att(l),ns=[...new Set([...Object.keys(h),...Object.keys(a)])].map(Number).sort((x,y)=>x-y);
  if(!ns.length)return'';
  return`<p class="mut exh">${L('Seus resultados (clique para ver as respostas)','Your results (click to see the answers)')}</p><div class="exl">`+ns.map(n=>{const t=a[n],name=`${L('Simulado','Exam')} ${n}`;
    if(!t)return`<button class="exc" disabled title="${L('Feito antes desta versão: as respostas não foram salvas','Taken before this version: answers were not saved')}">${name} · ${h[n]}%</button>`;
    if(t.dq)return`<button class="exc fail" data-r="${l}:${n}">${icon('no')}${name} · ${L('desclassificado','disqualified')}</button>`;
    return`<button class="exc ${t.pc>=70?'pass':'fail'}" data-r="${l}:${n}">${icon(t.pc>=70?'ok':'no')}${name} · ${t.pc}%</button>`}).join('')+'</div>'};
function vExam(){
  if(ex)return drawExam();if(exRes)return drawResult();if(pre)return drawPre();const p=P(),s=$('#s-exam');
  s.innerHTML=`<h1>${L('Simulado','Mock exam')}</h1><p class="mut">${L(`São ${NEX} simulados numerados por nível. O mesmo número traz sempre as mesmas questões. Meta de estudo: 70%. Não é a prova oficial da LPI.`,`There are ${NEX} numbered mock exams per level. The same number always brings the same questions. Study target: 70%. This is not the official LPI exam.`)}</p><label class="sw"><input type="checkbox" id="real" role="switch"${db.real?' checked':''}><span><b>${L('Simulado real','Real exam mode')}: ${db.real?L('ligado','on'):L('desligado','off')}</b><br><span class="mut">${L('Ligado: sair da prova gera um aviso e, na segunda vez, desclassifica.','On: leaving the exam gives one warning; the second time disqualifies you.')}</span></span></label><div class="grid">`+[1,2,3].map(l=>{const h=p.hist[l]||{},k=Object.keys(h).length;return`<div class="card"><b>${LI(LVS[l])}</b><p>${GEN.SIZE[l][0]} ${L('questões','questions')} · ${GEN.SIZE[l][1]} ${L('minutos','minutes')}<br><span class="mut">${L('Feitos','Done')}: ${k} / ${NEX}${k?` · ${L('melhor','best')} ${Math.max(...Object.values(h))}%`:''}</span></p><div class="row"><label>${L('Simulado nº','Exam no.')} <input type="number" min="1" max="${NEX}" id="exn${l}" value="${exNum[l]||nextNum(l)}" style="width:80px"></label><button data-e="${l}">${icon("play")}${L('Começar','Start')}</button></div>${chips(l)}</div>`}).join('')+'</div>';
  $('#real').onchange=e=>{db.real=e.target.checked;save();vExam();$('#real').focus()};
  s.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const l=+b.dataset.e,n=Math.min(NEX,Math.max(1,Math.round(+$('#exn'+l).value)||1));exNum[l]=undefined;
    if(db.real){pre={l,n};drawPre()}else startExam(l,n,false)});
  s.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const [l,n]=b.dataset.r.split(':').map(Number);openAtt(l,n)});
}
function drawPre(){
  const {l,n}=pre,[q,m]=GEN.SIZE[l];
  $('#s-exam').innerHTML=`<h1>${L('Simulado','Mock exam')} ${n} · ${LI(LVS[l])}</h1><div class="card" style="max-width:760px"><p><b>${L('Regra da prova real','Real exam rule')}</b></p><p class="warn">${L('Se você sair da prova (trocar de aba ou janela, ou minimizar), recebe um aviso. Na segunda vez, é desclassificado.','If you leave the exam (switch tab or window, or minimize), you get one warning. The second time, you are disqualified.')}</p><p><b>${L('Dicas antes de começar','Tips before you start')}</b></p><ul class="tips">${[
    L('Procure um lugar silencioso e silencie o celular.','Find a quiet place and mute your phone.'),
    L('Concentre-se: leia o enunciado inteiro antes das alternativas.','Focus: read the whole question before the options.'),
    L('Responda primeiro o que você sabe e volte depois nas difíceis.','Answer what you know first and come back to the hard ones.'),
    L('Lembre-se: muitas vezes metade da resposta está no enunciado e nas alternativas.','Remember: half of the answer is often in the question and the options.'),
    L('Elimine o que você sabe que está errado.','Rule out what you know is wrong.'),
    L('Não deixe em branco: branco conta como erro.','Do not leave blanks: a blank counts as wrong.'),
    L(`Você tem ${m} minutos para ${q} questões.`,`You have ${m} minutes for ${q} questions.`)].map(t=>`<li>${t}</li>`).join('')}</ul><div class="row"><button id="go">${icon("play")}${L('Começar prova','Start exam')}</button><button id="pb">${icon("prev")}${L('Voltar','Back')}</button></div></div>`;
  $('#go').onclick=()=>{const x=pre;pre=null;startExam(x.l,x.n,true)};$('#pb').onclick=()=>{pre=null;vExam()};
}
function startExam(l,n,real){
  ex={l,n,real,exits:0,away:false,qs:GEN.exam(Q,l,n).map(q=>({q,o:shuffle([0,1,2,3]),r:null})),i:0,end:Date.now()+GEN.SIZE[l][1]*60000};
  lock(real);clearInterval(exT);exT=setInterval(tick,1000);drawExam();
}
function tick(){if(!ex)return;const s=Math.max(0,(ex.end-Date.now())/1000|0),el=$('#extime');if(el)el.textContent=`${s/60|0}:${String(s%60).padStart(2,'0')}`;if(!s)finish()}
function drawExam(){
  const c=ex.qs[ex.i],s=$('#s-exam'),v=view(c.q);
  s.innerHTML=`<h1>${L('Simulado','Mock exam')} ${ex.n} · ${LI(LVS[ex.l])}</h1>${ex.real&&ex.exits?`<p class="warn" id="exwarn" role="alert">${L('Aviso: você saiu da prova. Se sair mais uma vez, será desclassificado.','Warning: you left the exam. Leave once more and you will be disqualified.')}</p>`:''}<div class="row"><span>${L('Questão','Question')} ${ex.i+1} ${L('de','of')} ${ex.qs.length}</span><b id="extime"></b>${ex.real?`<span class="tag">${L('Simulado real','Real exam')}</span>`:''}</div><div class="card" style="max-width:760px;margin-top:10px"><p><b>${esc(v.q)}</b></p>${c.o.map(i=>`<button class="opt" data-i="${i}" style="${c.r===i?'border-color:var(--a);border-width:3px':''}" aria-pressed="${c.r===i}">${esc(v.o[i])}</button>`).join('')}<div class="row"><button id="ep">${icon("prev")}${L('Anterior','Previous')}</button><button id="en">${icon("next")}${L('Próxima','Next')}</button><button id="ef">${icon("check")}${L('Entregar','Submit')}</button><button id="ec">${icon("no")}${L('Cancelar','Cancel')}</button></div></div>`;
  s.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{c.r=+b.dataset.i;drawExam()});
  $('#ep').onclick=()=>{ex.i=Math.max(0,ex.i-1);drawExam()};$('#en').onclick=()=>{ex.i=Math.min(ex.qs.length-1,ex.i+1);drawExam()};
  $('#ef').onclick=finish;$('#ec').onclick=()=>{ex=null;clearInterval(exT);lock(false);vExam()};tick();
}
function finish(){
  const e=ex;ex=null;clearInterval(exT);lock(false);const p=P(),ok=e.qs.filter(c=>c.r===0).length,pc=Math.round(100*ok/e.qs.length);
  e.qs.forEach(c=>{p.seen[c.q.id]=1;if(c.r!==0)p.wrong[c.q.id]=1});p.exam=Math.max(p.exam,pc);
  const h=p.hist[e.l]=p.hist[e.l]||{},before=h[e.n];h[e.n]=Math.max(before||0,pc);if(pc>=70&&!(before>=70))p.pts+=100*e.l;
  att(e.l)[e.n]={q:e.qs.map(c=>c.q.id),r:e.qs.map(c=>c.r),pc};save();exRes={e,ok,pc};update();if(cur_v==='exam')drawResult();
}
function disqualify(){
  const e=ex;ex=null;clearInterval(exT);lock(false);const a=att(e.l);
  if(!a[e.n]||a[e.n].dq){a[e.n]={dq:true};save()}  // nao apaga um resultado ja entregue
  exRes={dq:true,e};drawResult();
}
function openAtt(l,n){
  const t=att(l)[n];if(!t)return;
  if(t.dq)exRes={dq:true,e:{l,n}};else{const qs=t.q.map((id,i)=>({q:byId.get(id),r:t.r[i]})).filter(c=>c.q);exRes={e:{l,n,qs},ok:qs.filter(c=>c.r===0).length,pc:t.pc}}
  drawResult();
}
function drawResult(){
  const {e,ok,pc,dq}=exRes,back=`<button id="eb">${icon("prev")}${L('Voltar aos simulados','Back to mock exams')}</button>`,s=$('#s-exam');
  if(dq)s.innerHTML=`<h1>${L('Simulado','Mock exam')} ${e.n}: ${L('desclassificado','disqualified')}</h1><p class="warn" role="alert">${L('Você saiu da prova duas vezes no modo Simulado real. A prova não foi corrigida. Faça novamente quando estiver pronto.','You left the exam twice in Real exam mode. It was not graded. Try again when you are ready.')}</p>${back}`;
  else s.innerHTML=`<h1>${L('Resultado do simulado','Mock exam result')} ${e.n}: ${pc}% (${ok} / ${e.qs.length})</h1><p class="mut">${LI(LVS[e.l])}</p><p class="lab">${pc>=70?icon('ok')+L('Acima da meta.','Above the target.'):L('Abaixo da meta de 70%. Revise os erros.','Below the 70% target. Review your mistakes.')}</p><p><b>${ok} ${L('certas','right')} · ${e.qs.filter(c=>c.r!==null&&c.r!==0).length} ${L('erradas','wrong')} · ${e.qs.filter(c=>c.r===null).length} ${L('em branco','blank')}</b></p>${back}`+e.qs.map((c,n)=>{const v=view(c.q),mine=esc(c.r===null?L('em branco','blank'):v.o[c.r]);return`<div class="card" style="margin-top:8px;max-width:760px"><span class="mut">${L('Questão','Question')} ${n+1}</span><p><b>${esc(v.q)}</b></p>${c.r===0?`<div class="ans ok"><span>${L('Sua resposta','Your answer')}: ${mine}</span>${mark(1,L('VOCÊ ACERTOU','YOU GOT IT'))}</div>`:`<div class="ans bad"><span>${L('Sua resposta','Your answer')}: ${mine}</span>${mark(0,c.r===null?L('EM BRANCO','BLANK'):L('VOCÊ ERROU','YOUR PICK: WRONG'))}</div><div class="ans ok"><span>${esc(v.o[0])}</span>${mark(1,L('RESPOSTA CERTA','RIGHT ANSWER'))}</div>`}${esc(v.e)}</div>`}).join('');
  $('#eb').onclick=()=>{exRes=null;vExam()};
}
/* saida da prova real: trocar de aba/janela ou minimizar */
function leave(){if(!ex||!ex.real||ex.away)return;ex.away=true;if(++ex.exits>=2)return disqualify();drawExam();$('#exwarn').scrollIntoView({block:'nearest'})}
const back_=()=>{if(ex)ex.away=false};
document.addEventListener('visibilitychange',()=>document.hidden?leave():back_());
addEventListener('blur',()=>setTimeout(()=>{if(!document.hasFocus())leave()},300));
addEventListener('focus',back_);

/* ---------- comandos essenciais ---------- */
const HAVE=new Set(window.ELB_HAVE),BUILTIN=new Set(['cd','pwd','history','jobs','kill','umask','comando','export','alias','source','set','trap','read','unset','type','ulimit','wait','for','while','until','if','case']);
const inLab=c=>{if(/^(Tab|Ctrl)/.test(c))return true;const w=c.replace(/^sudo /,'').split(' ')[0];return BUILTIN.has(w)||HAVE.has(w)||!/^[a-z][a-z0-9._+-]*$/i.test(w)};
/* linha da lista: [>^]comando|PT|EN  (> = pode executar com um clique; ^ = nao existe no laboratorio) */
const parseRow=r=>{let fl='';while(r&&'>^'.includes(r[0])){fl+=r[0];r=r.slice(1)}const p=r.split('|'),en=p.pop(),pt=p.pop();return{c:p.join('|'),pt,en,run:fl.includes('>'),out:fl.includes('^')}};
const ROWS=CHEATS.map(([pt,en,rows])=>({pt,en,rows:rows.split('\n').map(parseRow)}));
let cq='';
function vCmds(){
  $('#s-cmds').innerHTML=`<h1>${L('Comandos essenciais','Essential commands')}</h1><p class="mut">${L('Cola rápida por assunto. O botão escreve o comando no terminal; você confere e aperta Enter.','Quick reference by topic. The button types the command into the terminal; check it and press Enter.')}</p><input id="cq" type="search" style="width:100%;max-width:420px" placeholder="${L('Buscar: rede, disco, permissão…','Search: network, disk, permission…')}" aria-label="${L('Buscar comando','Search command')}" value="${esc(cq)}"><div id="clist"></div>`;
  $('#cq').oninput=e=>{cq=e.target.value;drawCmds()};drawCmds();
}
function drawCmds(){
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''),f=norm(cq.trim());
  const all=ROWS.map(g=>[L(g.pt,g.en),g.rows.map(r=>[r.c,r.pt,r.en,r.out])]);
  $('#clist').innerHTML=all.map(([cat,rows])=>{const m=rows.filter(r=>!f||norm(cat+' '+r[0]+' '+L(r[1],r[2])).includes(f));
    return m.length?`<h2>${cat}</h2><table class="cl">${m.map(r=>{const key=/^(Tab|Ctrl)/.test(r[0]),ok=!r[3]&&inLab(r[0]);return`<tr><td><code>${esc(r[0])}</code></td><td>${esc(L(r[1],r[2]))} ${ok?'':`<span class="tag">${L('fora do laboratório','not in the lab')}</span>`}</td><td>${ok&&!key?`<button data-c="${esc(r[0])}">${icon("term")}${L('No terminal','To terminal')}</button>`:''}</td></tr>`}).join('')}</table>`:''}).join('')||`<p class="mut">${L('Nada encontrado.','Nothing found.')}</p>`;
  $('#clist').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>typeCmd(b.dataset.c));
}


/* ---------- painel de comandos no terminal (lado direito) ---------- */
const mob=()=>matchMedia('(max-width:900px)').matches,nrm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
let cpq='',cpOpen=new Set(),FLAT=[];
const cpIsOn=()=>$('#cmdp').classList.contains('on');
function setCp(on,keep){
  $('#cmdp').classList.toggle('on',on);const b=$('#b-cmds');b.classList.toggle('on',on);b.setAttribute('aria-expanded',on?'true':'false');
  if(!keep){db.cp=on?1:0;save()}
}
function cpush(c,run){
  if(!ready){toast(L('Aguarde o Linux ligar.','Wait for Linux to boot.'));return}
  send(0,'\x15'+clean(c)+(run?'\r':''));
  if(run){pend.typed=1;const p=P();p.cmds++;update()}
  if(mob()){setCp(false,true);if(!run)term.focus()}else term.focus()
}
function drawCp(){
  const el=$('#cmdp');if(!el)return;
  el.innerHTML=`<div class="ph"><b>${L('Comandos','Commands')}</b><input id="cpq" type="search" placeholder="${L('Buscar: rede, cron, disco…','Search: network, cron, disk…')}" aria-label="${L('Buscar comando','Search command')}" value="${esc(cpq)}"><button id="cpx" aria-label="${L('Fechar painel','Close panel')}" title="${L('Fechar painel','Close panel')}">${icon('no')}</button></div><div class="pb" id="cpb"></div><p class="pf">${L('Clique no comando para escrever no terminal e confira antes do Enter. Executar roda na hora.','Click a command to type it into the terminal and check it before Enter. Run executes it right away.')}</p>`;
  $('#cpq').oninput=e=>{cpq=e.target.value;drawCpb()};$('#cpx').onclick=()=>{setCp(false);$('#b-cmds').focus()};
  const b=$('#cpb');
  b.onclick=e=>{const w=e.target.closest('[data-w]'),x=e.target.closest('[data-x]');if(x)cpush(FLAT[x.dataset.x].c,true);else if(w)cpush(FLAT[w.dataset.w].c,false)};
  b.addEventListener('toggle',e=>{if(cpq.trim())return;const g=+e.target.dataset.g;e.target.open?cpOpen.add(g):cpOpen.delete(g)},true);
  drawCpb();
}
function drawCpb(){
  const f=nrm(cpq.trim());FLAT=[];let html='';
  ROWS.forEach((g,gi)=>{
    const cat=L(g.pt,g.en),m=g.rows.filter(r=>!f||nrm(cat+' '+r.c+' '+L(r.pt,r.en)).includes(f));
    if(!m.length)return;
    html+=`<details data-g="${gi}"${f||cpOpen.has(gi)?' open':''}><summary><span>${esc(cat)}</span><small>${m.length}</small></summary>`+m.map(r=>{
      const key=/^(Tab|Ctrl)/.test(r.c),ok=!r.out&&!key&&inLab(r.c);
      const d=`<code>${esc(r.c)}</code><small>${esc(L(r.pt,r.en))}${!ok&&!key?` <span class="tag">${L('fora do laboratório','not in the lab')}</span>`:''}</small>`;
      if(!ok)return`<div class="ci"><div class="cm">${d}</div></div>`;
      const i=FLAT.push(r)-1;
      return`<div class="ci"><button class="cc" data-w="${i}" title="${L('Escrever no terminal','Type into the terminal')}">${d}</button>${r.run?`<button class="cr" data-x="${i}" title="${L('Executar agora','Run now')}">${icon('play')}${L('Executar','Run')}</button>`:''}</div>`}).join('')+'</details>'});
  $('#cpb').innerHTML=html||`<p class="mut">${L('Nenhum comando encontrado.','No command found.')}</p>`;
}
$('#b-cmds').onclick=()=>setCp(!cpIsOn());
$('#cmdp').addEventListener('keydown',e=>{if(e.key==='Escape'&&mob()){setCp(false,true);$('#b-cmds').focus()}});
const initCp=()=>setCp(db.cp===undefined?!mob():(!mob()&&!!db.cp),true);

/* ---------- distribuicoes e biblioteca ---------- */
const DIST=[
 ['Debian','.deb · apt','Base de várias distribuições, foco em estabilidade e software livre. Muito usado em servidores.','https://www.debian.org/doc/index.pt.html'],
 ['Ubuntu','.deb · apt, snap','Derivado do Debian, com versões LTS. Comum em nuvem, servidores e desktop.','https://ubuntu.com/server/docs'],
 ['Fedora','.rpm · dnf','Recebe tecnologias novas cedo e alimenta a família Red Hat.','https://docs.fedoraproject.org'],
 ['RHEL','.rpm · dnf','Distribuição corporativa da Red Hat, com suporte pago e SELinux.','https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/download_pdf-rhel_10_pdf_reference'],
 ['Rocky Linux','.rpm · dnf','Alternativa comunitária compatível com o RHEL.','https://docs.rockylinux.org'],
 ['openSUSE','.rpm · zypper','Tem a ferramenta de administração YaST e versões estável e contínua.','https://en.opensuse.org/Documentation'],
 ['Arch Linux','pacman','Atualização contínua e instalação manual. A wiki é referência para todos.','https://wiki.archlinux.org'],
 ['Alpine','apk','Muito pequena, usa musl e BusyBox. Comum em contêineres.','https://wiki.alpinelinux.org'],
 ['Kali Linux','.deb · apt','Voltada a testes de segurança autorizados.','https://www.kali.org/docs/'],
 ['Linux Mint','.deb · apt','Desktop amigável para quem vem do Windows.','https://linuxmint.com/documentation.php'],
 ['Slackware','pkgtools','Uma das mais antigas em atividade, com filosofia simples.','https://docs.slackware.com/slackbook:start'],
];
function vDist(){$('#s-dist').innerHTML=`<h1>${L('Distribuições','Distributions')}</h1><p class="mut">${L('O terminal do ELBash usa base Ubuntu 18.04 (i386) com kernel 6.8. Os comandos dpkg/apt valem para a família Debian.','The ELBash terminal is based on Ubuntu 18.04 (i386) with kernel 6.8. dpkg/apt commands apply to the Debian family.')}</p><div class="grid">`+DIST.map(d=>`<div class="card"><b>${d[0]}</b> <span class="mut">${d[1]}</span><p>${L(d[2],DIST_EN[d[0]])}</p><a href="${d[3]}" target="_blank" rel="noopener">${L('Documentação oficial','Official documentation')} ${icon("ext")}</a></div>`).join('')+'</div>'}
const PDF=[
 ['Guia-Foca-iniciante','Guia Foca · Iniciante','PT','GFDL'],['Guia-Foca-intermediario','Guia Foca · Intermediário','PT','GFDL'],['Guia-Foca-avancado','Guia Foca · Avançado','PT','GFDL'],
 ['Manual-do-Administrador-Debian-PT','Manual do Administrador Debian','PT','GPL / CC BY-SA'],['Referencia-Debian-PT-BR','Referência Debian','PT','GPL'],['Seguranca-Debian-pt-BR','Manual de Segurança Debian','PT','GPL'],
 ['Debian-Administrators-Handbook-EN','Debian Administrator’s Handbook','EN','GPL / CC BY-SA'],['Debian-Reference-EN','Debian Reference','EN','GPL'],['Seguranca-Debian-en-US','Securing Debian Manual','EN','GPL'],
 ['Bash-Reference-Manual-EN','Bash Reference Manual','EN','GFDL'],['Advanced-Bash-Scripting-Guide-EN','Advanced Bash-Scripting Guide','EN','Public domain'],
];
const LINKS=[
 ['LPI Learning · Linux Essentials (PT)','LPI Learning · Linux Essentials','https://learning.lpi.org/pt/learning-materials/010-160'],
 ['LPI Learning · LPIC-1 101 (PT)','LPI Learning · LPIC-1 101','https://learning.lpi.org/pt/learning-materials/101-500'],
 ['LPI Learning · LPIC-1 102 (PT)','LPI Learning · LPIC-1 102','https://learning.lpi.org/pt/learning-materials/102-500'],
 ['Objetivos do Linux Essentials','Linux Essentials objectives','https://wiki.lpi.org/wiki/Linux_Essentials_Objectives_V2.0'],
 ['Objetivos LPIC-1 (101 e 102)','LPIC-1 objectives (101 and 102)','https://www.lpi.org/our-certifications/exam-101-objectives/'],
 ['LPIC-2','LPIC-2','https://www.lpi.org/?p=356'],
 ['Manual do Administrador Debian (PT)','Debian Administrator’s Handbook (Portuguese)','https://www.debian.org/doc/manuals/debian-handbook/index.pt-br.html'],
 ['Referência Debian (PT)','Debian Reference (Portuguese)','https://www.debian.org/doc/manuals/debian-reference/index.pt-br.html'],
 ['Documentação do Debian','Debian documentation','https://www.debian.org/doc/index.pt.html'],
 ['Curso de Linux · Módulo Básico (IME-USP, PDF)','Linux course, basic module (IME-USP, Portuguese PDF)','https://linux.ime.usp.br/~albasalo/Apostila/apostila.pdf'],
 ['Linux Journey · lições gratuitas (inglês)','Linux Journey · free lessons','https://labex.io/linuxjourney'],
 ['LinuxCommand.org · manuais dos comandos (inglês)','LinuxCommand.org · command manuals','https://linuxcommand.org/lc3_man_page_index.php'],
 ['Guia Foca (site oficial)','Guia Foca (official site, Portuguese)','https://www.guiafoca.org/'],
];
const PDF_SRC={"Manual-do-Administrador-Debian-PT": "https://www.debian.org/doc/manuals/debian-handbook/index.pt-br.html", "Referencia-Debian-PT-BR": "https://www.debian.org/doc/manuals/debian-reference/index.pt-br.html", "Seguranca-Debian-pt-BR": "https://www.debian.org/doc/manuals/securing-debian-manual/securing-debian-manual.pt-br.pdf", "Debian-Administrators-Handbook-EN": "https://www.debian.org/doc/user-manuals.pt.html", "Debian-Reference-EN": "https://www.debian.org/doc/user-manuals.pt.html", "Seguranca-Debian-en-US": "https://www.debian.org/doc/manuals/securing-debian-manual/index.en.html", "Bash-Reference-Manual-EN": "https://www.gnu.org/s/bash/manual/", "Advanced-Bash-Scripting-Guide-EN": "https://tldp.org/LDP/abs/html/"};
const urls={};
const pdfUrl=n=>urls[n]||(urls[n]=URL.createObjectURL(new Blob([bin('pdf-'+n)],{type:'application/pdf'})));
function vLib(){
  $('#s-lib').innerHTML=`<h1>${L('Biblioteca','Library')}</h1><p class="mut">${L('As apostilas estão dentro deste arquivo: abrem e baixam sem internet. Se o navegador não abrir a nova aba, o PDF é baixado.','The books are inside this file: they open and download offline. If the browser does not open a new tab, the PDF is downloaded.')}</p>`+['PT','EN'].map(l=>`<h2>${l==='PT'?L('PDFs em português','PDFs in Portuguese'):L('PDFs em inglês','PDFs in English')}</h2><div class="grid">`+PDF.filter(p=>p[2]===l).map(p=>`<div class="card"><b>${p[1]}</b><p class="mut">${L('Licença','License')}: ${p[3]}</p><div class="row"><button data-open="${p[0]}">${icon("lib")}${L('Abrir','Open')}</button><button data-down="${p[0]}">${icon("down")}${L('Baixar','Download')}</button>${PDF_SRC[p[0]]?`<a href="${PDF_SRC[p[0]]}" target="_blank" rel="noopener">${L('Fonte oficial','Official source')} ${icon("ext")}</a>`:''}</div></div>`).join('')+'</div>').join('')+`<h2>${L('Sites de estudo (precisam de internet)','Study sites (need internet)')}</h2><div class="card">`+LINKS.map(x=>`<p><a href="${x[2]}" target="_blank" rel="noopener">${L(x[0],x[1])} ${icon("ext")}</a></p>`).join('')+'</div>';
  $('#s-lib').insertAdjacentHTML('beforeend',`<div class="card lic" id="about"><b>${L('Sobre e licença','About and license')}</b><p><b>ELBash · ${L('desenvolvido por KaLeK','developed by KaLeK')}</b></p><p>${L('Gratuito para uso pessoal e em empresas. Você pode alterar e colocar seu logo, mantendo o nome ELBash e o crédito. Não pode ser vendido.','Free for personal and company use. You may modify it and add your logo, keeping the ELBash name and the credit. It may not be sold.')}</p><details><summary>${L('Licença completa','Full license')}</summary><pre>${esc($('#lic-elbash').textContent)}</pre></details><details><summary>${L('Componentes de terceiros','Third-party components')}</summary><pre>${esc($('#lic-third').textContent)}</pre></details></div>`);
  const down=n=>{const a=document.createElement('a');a.href=pdfUrl(n);a.download=n+'.pdf';document.body.appendChild(a);a.click();a.remove()};
  $('#s-lib').querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{if(!window.open(pdfUrl(b.dataset.open),'_blank'))down(b.dataset.open)});
  $('#s-lib').querySelectorAll('[data-down]').forEach(b=>b.onclick=()=>down(b.dataset.down));
}

/* ---------- ranking e temas ---------- */
function vRank(){
  const p=P(),list=Object.entries(db.players).sort((a,b)=>b[1].pts-a[1].pts);
  $('#s-rank').innerHTML=`<h1>Ranking</h1><p class="mut">${L('Ranking deste computador e navegador.','Ranking of this computer and browser.')}</p><div class="row"><input id="nm" maxlength="24" placeholder="${L('Nome do jogador','Player name')}" aria-label="${L('Nome do jogador','Player name')}"><button id="nb">${icon("user")}${L('Entrar com este nome','Play as this name')}</button></div>
  <table><tr><th>#</th><th>${L('Jogador','Player')}</th><th>${L('Pontos','Points')}</th><th>${L('Missões','Missions')}</th><th>${L('Acertos','Correct')}</th></tr>${list.map(([n,x],i)=>`<tr><td>${i+1}</td><td>${esc(n)}${n===db.cur?L(' (você)',' (you)'):''}</td><td>${x.pts}</td><td>${Object.keys(x.miss).length}</td><td>${Object.keys(x.ok).length}</td></tr>`).join('')}</table>
  <h2>${L('Troféus','Trophies')}</h2><div class="grid">${TRO.map(t=>`<div class="card tro ${p.tro[t[0]]?'got':''}">${icon(t[1])}${L(t[2],t[3])}<div class="mut">${L(t[4],t[5])}${p.tro[t[0]]?' · '+L('conquistado','earned'):''}</div></div>`).join('')}</div>`;
  $('#nb').onclick=()=>{const v=$('#nm').value.trim();if(v&&!['__proto__','constructor','prototype'].includes(v)){db.cur=v;P();update();vRank()}};
}
function setTheme(t){db.theme=t;document.body.dataset.t=t;term.options.theme=THEMES[t][2];document.body.classList.toggle('uwin',!!THEMES[t][3]);termFont(t);initFx();save()}
function vTheme(){
  $('#s-theme').innerHTML=`<h1>${L('Temas','Themes')}</h1><div class="grid">`+Object.entries(THEMES).map(([k,v])=>`<div class="card ${db.theme===k?'done':''}"><b>${LI(v[0])}</b><p>${LI(v[1])}</p><button data-th="${k}">${icon("theme")}${db.theme===k?L('Em uso','In use'):L('Usar','Use')}</button></div>`).join('')+`</div><p><label><input type="checkbox" id="fxon" ${db.fx?'checked':''}> ${L('Efeitos animados','Animated effects')}</label></p>`;
  $('#s-theme').querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{setTheme(b.dataset.th);vTheme()});
  $('#fxon').onchange=e=>{db.fx=e.target.checked;initFx();save()};
}

/* ---------- efeitos ---------- */
const cv=$('#fx'),g=cv.getContext('2d'),wk=$('#walker').getContext('2d');let parts=[],frame=0;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function initFx(){cv.width=innerWidth;cv.height=innerHeight;const W=cv.width,H=cv.height,r=Math.random;g.clearRect(0,0,W,H);
  if(db.theme==='matrix')parts=Array.from({length:Math.ceil(W/16)},(_,i)=>({x:i*16,y:r()*H,v:8+r()*12}));
  else parts=Array.from({length:db.theme==='retro'?26:60},()=>({x:r()*W,y:r()*H,v:.4+r()*1.6,s:2+r()*5,a:r()*6}));
  drawFx()}
function drawFx(){const W=cv.width,H=cv.height,t=db.theme,r=Math.random;frame++;
  if(t==='matrix'){g.fillStyle='rgba(0,0,0,.14)';g.fillRect(0,0,W,H);g.font='15px monospace';for(const p of parts){g.fillStyle=r()<.08?'#d8ffe0':'#00c944';g.fillText(String.fromCharCode(r()<.6?0x30A0+r()*96:48+r()*10),p.x,p.y);p.y+=p.v;if(p.y>H&&r()<.05)p.y=0}return}
  g.clearRect(0,0,W,H);
  if(t==='berinjela'||t==='laranja'){/* fundo original e parado: ondas em camadas */
    const k=t==='laranja'?[['#e9542014',.62],['#77295312',.72],['#e954201f',.84]]:[['#e9542022',.62],['#77295355',.72],['#e9542033',.84]];
    for(const [c,h] of k){g.fillStyle=c;g.beginPath();g.moveTo(0,H*h);g.bezierCurveTo(W*.3,H*(h-.22),W*.6,H*(h+.2),W,H*(h-.12));g.lineTo(W,H);g.lineTo(0,H);g.fill()}
    return}
  if(t==='neon'){g.strokeStyle='#00eaff22';g.lineWidth=1;for(let x=0;x<W;x+=48){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=(frame%48);y<H;y+=48){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
    for(const p of parts){g.fillStyle=p.s>4?'#ff2bd6aa':'#00eaffaa';g.fillRect(p.x,p.y,2,p.s*3);p.y+=p.v*2;if(p.y>H){p.y=-20;p.x=r()*W}}}
  else if(t==='anime'){for(const p of parts){p.a+=.03;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.s>4?'#ff7fb8dd':'#6fb0ffdd';g.beginPath();g.ellipse(0,0,p.s*2,p.s,0,0,7);g.fill();g.restore();p.y+=p.v;p.x+=Math.sin(p.a)*.6;if(p.y>H){p.y=-10;p.x=r()*W}}}
  else if(t==='retro'){const hz=H*.62,sun=g.createLinearGradient(0,hz-170,0,hz);sun.addColorStop(0,'#ffd23f');sun.addColorStop(1,'#ff3f81');g.fillStyle=sun;g.beginPath();g.arc(W*.6,hz,160,Math.PI,0);g.fill();
    g.strokeStyle='#ff4f8166';for(let i=-14;i<=14;i++){g.beginPath();g.moveTo(W*.6+i*20,hz);g.lineTo(W*.6+i*190,H);g.stroke()}for(let i=0;i<10;i++){const k=((i+(frame%20)/20)/10)**2;g.beginPath();g.moveTo(0,hz+k*(H-hz));g.lineTo(W,hz+k*(H-hz));g.stroke()}
    for(const p of parts){const l=g.createLinearGradient(p.x,0,p.x+90,0);l.addColorStop(0,'transparent');l.addColorStop(1,'#ffb13b');g.fillStyle=l;g.fillRect(p.x,p.y*.55,90,2);p.x+=p.v*9;if(p.x>W){p.x=-100;p.y=r()*H}}}
  else if(t==='ermo'){g.fillStyle='#aaff3309';for(let y=(frame%6);y<H;y+=6)g.fillRect(0,y,W,2);for(const p of parts){g.fillStyle='#d8ffa044';g.fillRect(p.x,p.y,2,2);p.x-=p.v;if(p.x<0){p.x=W;p.y=r()*H}}}
}
/* andarilho original em pixels (tema Ermo) */
function walker(){const c=wk,s=4,f=(frame>>2)%4;c.clearRect(0,0,120,84);c.fillStyle='#aaff33';const R=(x,y,w,h)=>c.fillRect(x*s,y*s,w*s,h*s);
  R(12,2,5,1);R(13,1,3,1);R(13,3,3,3);R(9,7,3,5);R(12,7,5,6);const sw=[2,0,-2,0][f];R(17,8,2,1);R(18+(sw>0),9,1,3);
  R(12+(sw>0?-1:0),13,2,4);R(15+(sw<0?-1:sw>0?1:0),13,2,4);R(12+(sw>0?-2:0),17,3,1);R(15+(sw<0?-1:sw>0?2:0),17,3,1);
  c.fillStyle='#4d6b22';for(let i=0;i<8;i++)c.fillRect(((i*18-frame*4)%144+144)%144-12,78,9,2)}
let last=0;(function loop(ts){requestAnimationFrame(loop);if(!db.fx||still||document.hidden||ts-last<50)return;last=ts;drawFx();if(db.theme==='ermo')walker()})(0);
addEventListener('resize',initFx);

/* ---------- navegacao e idioma ---------- */
const VIEWS={miss:vMiss,quiz:vQuiz,exam:vExam,cmds:vCmds,dist:vDist,lib:vLib,rank:vRank,theme:vTheme};
const NAV={term:['Terminal','Terminal'],miss:['Missões','Missions'],quiz:['Questões','Questions'],exam:['Simulado','Mock exam'],cmds:['Comandos essenciais','Essential commands'],dist:['Distribuições','Distributions'],lib:['Biblioteca','Library'],rank:['Ranking e troféus','Ranking and trophies'],theme:['Temas','Themes']};
let cur_v='term';
function go(v){if(ex&&ex.real&&v!=='exam')return;cur_v=v;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id==='s-'+v));
  const lg=$('#lang');if(v==='term'){lg.classList.remove('float');$('#tbtns').prepend(lg)}else{lg.classList.add('float');document.body.appendChild(lg)}
  VIEWS[v]&&VIEWS[v]();if(v==='term'){refit();term.focus()}}
function applyLang(){
  document.documentElement.lang=EN()?'en':'pt-BR';document.title=`ELBash v0.3.0 · ${L('laboratório Linux','Linux lab')}`;
  document.querySelectorAll('nav button').forEach(b=>{const t=LI(NAV[b.dataset.v]);b.querySelector('span').textContent=t;b.title=t;b.setAttribute('aria-label',t)});
  $('#sub').textContent=L('desenvolvido por KaLeK · v0.3.0','developed by KaLeK · v0.3.0');$('#subm').textContent=L('por KaLeK','by KaLeK');
  $('#tsub').innerHTML=L('Linux real (kernel 6.8, bash) · usuário <b>aluno</b> · senha <b>aluno</b>','Real Linux (kernel 6.8, bash) · user <b>aluno</b> · password <b>aluno</b>');
  $('#b-cmds').innerHTML=icon('side')+L('Comandos','Commands');$('#b-help').innerHTML=icon('help')+L('Ajuda','Help');$('#b-reboot').innerHTML=icon('reboot')+L('Reiniciar Linux','Restart Linux');
  document.querySelectorAll('#lang button').forEach(b=>{const on=b.dataset.lg===db.lang;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  drawBoot();drawMission();drawSug();drawCp();update();VIEWS[cur_v]&&VIEWS[cur_v]();
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>go(b.dataset.v));
document.querySelectorAll('#lang button').forEach(b=>b.onclick=()=>{const ch=db.lang!==b.dataset.lg;db.lang=b.dataset.lg;save();if(ready){guestLang();if(ch)lastSug={msg:['Os comandos já respondem em português. Para as mensagens do próprio bash (cd, >) mudarem também:','Commands now answer in English. For bash’s own messages (cd, >) to change too:'],c:['exec bash']}}applyLang();drawSug();if(cur_v==='term')term.focus()});
db.lang=db.lang==='en'?'en':'pt';
setTheme(THEMES[db.theme]?db.theme:'neon');walker();applyLang();initCp();start();
term.onCursorMove(()=>{const b=term.buffer.active,l=b.getLine(b.baseY+b.cursorY),m=l&&l.translateToString(true).match(/^([\w-]+@elbash):([^$#]*)[$#]/);if(m)$('#wtitle').textContent=m[1]+': '+m[2]});
window.__elb={guest,term,send:s=>send(0,s),ready:()=>ready,Q:Q.length,items:Q};
})();
