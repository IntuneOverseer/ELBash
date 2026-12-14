
# ELBash: mensagens do sistema seguem o idioma escolhido na pagina (PT | EN)
case ${LANG-} in ''|C|POSIX) export LANG=C.UTF-8;; esac
_elb_lang() {
  local v=""
  [ -r /tmp/elb-lang ] && read -r v < /tmp/elb-lang
  # "en" em vez de unset: assim o bash troca tambem as proprias mensagens
  if [ "$v" = en ]; then v=en; else v=pt_BR; fi
  [ "${LANGUAGE-}" = "$v" ] || export LANGUAGE="$v"
}
_elb_lang
# antes de cada comando; o 2>/dev/null esconde o gancho no "set -x"
# o argumento "$_" preserva o $_ do comando anterior
trap '{ _elb_lang "$_"; } 2>/dev/null' DEBUG
