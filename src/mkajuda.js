// gera /usr/local/bin/ajuda a partir de cheats.js (mesma lista da aba Comandos essenciais)
const fs=require('fs'),path=require('path'),root=process.argv[2];
const CHEATS=new Function(fs.readFileSync(path.join(__dirname,'cheats.js'),'utf8')+';return CHEATS')();
const BUILTIN=new Set(['cd','pwd','history','jobs','kill','umask','comando']);
const has=w=>['bin','sbin','usr/bin','usr/sbin'].some(d=>{try{fs.lstatSync(path.join(root,d,w));return true}catch{return false}});
const inLab=c=>/^(Tab|Ctrl)/.test(c)||(w=>BUILTIN.has(w)||has(w))(c.replace(/^sudo /,'').split(' ')[0]);
const data=[];
CHEATS.forEach(([pt,en,block],i)=>{
  data.push(['C',i+1,pt,en].join('\t'));
  for(const s of block.trim().split('\n')){const f=s.split('|');if(f.length<3)throw new Error('linha invalida: '+s);const en_=f.pop(),pt_=f.pop();let cmd=f.join('|');const fl=cmd.match(/^[>^]*/)[0];cmd=cmd.slice(fl.length);data.push(['L',i+1,cmd,pt_,en_,inLab(cmd)&&!fl.includes('^')?1:0].join('\t'))}
});
const sh=`#!/bin/bash
# ELBash: ajuda | ajuda <numero> | ajuda <assunto ou comando>
export LC_ALL=C.UTF-8
en=0; [ -r /tmp/elb-lang ] && [ "$(< /tmp/elb-lang)" = en ] && en=1
norm() { printf '%s' "\${1,,}" | sed 'y/áâãàéêíóôõúç/aaaaeeiooouc/'; }
data() { cat <<'DADOS'
${data.join('\n')}
DADOS
}
c=$'\\033[1;36m' y=$'\\033[1;33m' d=$'\\033[2m' z=$'\\033[0m'
cols=$( { stty size </dev/tty | cut -d' ' -f2; } 2>/dev/null ); cols=\${cols:-80}

resumo() {
  data | awk -F'\\t' -v en=$en -v cols="$cols" -v c="$c" -v y="$y" -v z="$z" '
    $1=="C"{n=$2; nome[n]=en?$4:$3; max=n}
    $1=="L" && $6==1{k=$3; sub(/^sudo /,"",k); split(k,p," "); w=(p[1]=="ls"||p[1]=="Tab"||p[1]~/^Ctrl/)?k:p[1]; if(!(p[1]=="cat"&&$2!=2) && !seen[$2,p[1]]++ && length(ex[$2] w)<34) ex[$2]=ex[$2] (ex[$2]?"  ":"") w}
    END{ print c (en?"ELBash - essential commands":"ELBash - comandos essenciais") z
      for(i=1;i<=max;i++){
        pad=24-length(nome[i]); if(pad<1)pad=1
        if(cols<64) printf "%s%2d%s %s\\n",y,i,z,nome[i]
        else printf "%s%2d%s %s%*s%s\\n",y,i,z,nome[i],pad,"",ex[i] }
      print (en?"Details: ":"Detalhes: ") c (en?"help-me 10":"ajuda 10") z "  " c (en?"help-me network":"ajuda rede") z "  " c (en?"help-me chmod":"ajuda chmod") z }'
}

detalhe() {
  local q n
  q=$(norm "$*")
  if [[ $q =~ ^[0-9]+$ ]]; then n=$q
  else n=$(data | while IFS=$'\\t' read -r t i a b _; do [ "$t" = C ] || continue
      [[ "$(norm "$a") $(norm "$b")" == *"$q"* ]] && { echo "$i"; break; }; done); fi
  data | awk -F'\\t' -v en=$en -v n="$n" -v q="$q" -v cols="$cols" -v c="$c" -v y="$y" -v d="$d" -v z="$z" '
    function linha(   t){ t=en?$5:$4; if($6!=1) t=t (en?" (not in this lab)":" (fora do lab)")
      if(cols<64) printf "%s%s%s\\n   %s\\n",c,$3,z,t
      else printf "%s%-34s%s %s\\n",c,$3,z,t; achou=1 }
    $1=="C"{nome[$2]=en?$4:$3}
    $1=="L"{ if(n!=""){ if($2==n){ if(!h++) print y nome[n] z; linha() } }
      else { k=$3; sub(/^sudo /,"",k); split(k,p," "); if(tolower(p[1])==q){ linha() } } }
    END{ if(!achou) exit 1 }' || {
      if (( en )); then echo "No help for: $*  (type help-me to see the topics, or try: man $1)"
      else echo "Sem ajuda para: $*  (digite ajuda para ver os assuntos, ou tente: man $1)"; fi
      return 1; }
}

if [ $# -eq 0 ]; then resumo; else detalhe "$@"; fi
`;
fs.writeFileSync(path.join(root,'usr/local/bin/ajuda'),sh,{mode:0o755});
fs.rmSync(path.join(root,'usr/local/bin/help-me'),{force:true});
fs.symlinkSync('ajuda',path.join(root,'usr/local/bin/help-me'));
