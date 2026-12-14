# Ajuda do ELBash (carregada pelo bash interativo)
export LANG=C.UTF-8 EDITOR=nano PAGER=less
export PATH=$PATH:/usr/sbin:/sbin
alias ls='ls --color=auto' ll='ls -alF' la='ls -A' grep='grep --color=auto'
_c=$'\033[1;36m'; _y=$'\033[1;33m'; _0=$'\033[0m'
_elb_sugerir() {
  compgen -c | mawk -v w="$1" '
  function d(a,b,   i,j,m,n,c,x,D){m=length(a);n=length(b)
    for(i=0;i<=m;i++)D[i,0]=i; for(j=0;j<=n;j++)D[0,j]=j
    for(i=1;i<=m;i++)for(j=1;j<=n;j++){c=substr(a,i,1)!=substr(b,j,1)
      x=D[i-1,j]+1; if(D[i,j-1]+1<x)x=D[i,j-1]+1; if(D[i-1,j-1]+c<x)x=D[i-1,j-1]+c
      if(i>1&&j>1&&substr(a,i,1)==substr(b,j-1,1)&&substr(a,i-1,1)==substr(b,j,1)&&D[i-2,j-2]+1<x)x=D[i-2,j-2]+1
      D[i,j]=x} return D[m,n]}
  BEGIN{split("ip ls cd cp mv rm cat man pwd grep find chmod chown mkdir sudo tar ps kill less head tail echo touch clear",t," ");for(i in t)top[t[i]]=1; lim=length(w)<=4?1:2}
  { if(length($0)<2||length($0)>length(w)+2||length($0)<length(w)-2)next
    if(seen[$0]++)next
    h=0; for(q=1;q<=length(w);q++) if(index($0,substr(w,q,1))) h++
    if(h<length(w)-1)next
    s=d(w,$0); if(s<=lim){k=s*10-(($0 in top)?5:0); print k, $0} }' | sort -n | head -3 | awk '{print $2}' | paste -sd' '
}
# idioma escolhido na pagina
_en() { [ -r /tmp/elb-lang ] && [ "$(< /tmp/elb-lang)" = en ]; }
_t() { if _en; then printf '%s' "$2"; else printf '%s' "$1"; fi; }
# avisa a pagina (invisivel no terminal) para montar o botao "tente este comando"
_elb_osc() { { printf '\033]777;%s\007' "$1" >/dev/tty; } 2>/dev/null; }
_elb_prompt() {
  local rc=$? h
  h=$(HISTTIMEFORMAT= history 1); h=${h#"${h%%[![:space:]]*}"}; h=${h#*[[:space:]]}; h=${h#"${h%%[![:space:]]*}"}
  h=${h//[[:cntrl:]]/ }
  _elb_osc "cmd;$rc;${h:0:300}"
}
command_not_found_handle() {
  local c=$1 s="" x=""
  case $c in
    cls) s=$(_t "No Linux use: clear (ou Ctrl+L)" "On Linux use: clear (or Ctrl+L)"); x="clear";;
    ipconfig|ifconfig) s=$(_t "Use: ip a" "Use: ip a"); x="ip a";;
    ipa) s=$(_t "Faltou o espaço: ip a" "Missing space: ip a"); x="ip a";;
    cd..) s=$(_t "Faltou o espaço: cd .." "Missing space: cd .."); x="cd ..";;
    lsl|ls-l|ls-la) s=$(_t "Faltou o espaço: ls -la" "Missing space: ls -la"); x="ls -la";;
    systemctl|journalctl|service) s=$(_t "Este laboratório não roda systemd. Treine systemctl na aba Questões." "This lab has no systemd. Practise systemctl in the Questions tab.");;
    yum|dnf) s=$(_t "Este laboratório é baseado em Debian/Ubuntu (dpkg). yum/dnf são da família Red Hat." "This lab is Debian/Ubuntu based (dpkg). yum/dnf belong to Red Hat."); x="dpkg -l";;
    ssh|curl|wget) s=$(_t "Este laboratório não tem internet nem $c." "This lab has no internet and no $c.");;
    dir*|list|type*.) s=$(_t "Para listar arquivos use: ls" "To list files use: ls"); x="ls";;
  esac
  echo "bash: $c: $(_t "comando não encontrado" "command not found")" >&2
  if [ -n "$s" ]; then echo "${_y}$(_t dica tip)>${_0} $s" >&2
    if [ -n "$x" ]; then _elb_osc "fix;$x"; fi
  else
    local g; g=$(_elb_sugerir "$c")
    if [ -n "$g" ]; then echo "${_y}$(_t dica tip)>${_0} $(_t "você quis dizer" "did you mean"): ${_c}${g// /  $(_t ou or)  }${_0} ?" >&2; _elb_osc "typo;$c;$g"
    else echo "${_y}$(_t dica tip)>${_0} $(_t "digite" "type") ${_c}ajuda${_0} $(_t "para ver os comandos principais." "to see the main commands.")" >&2; _elb_osc "fix;ajuda"; fi
  fi
  return 127
}
PS1='\[\033[1;32m\]\u@\h\[\033[0m\]:\[\033[1;34m\]\w\[\033[0m\]\$ '
HISTCONTROL=ignoredups
PROMPT_COMMAND=_elb_prompt
