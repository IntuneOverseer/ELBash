// comandos -> geram questoes de fixacao (nivel|comando|o que faz)
const CMDS=`1|pwd|mostra o diretório atual
1|mkdir|cria diretórios
1|rmdir|remove diretórios vazios
1|cp|copia arquivos
1|mv|move ou renomeia arquivos
1|touch|cria arquivo vazio ou atualiza a data
1|cat|concatena e exibe arquivos
1|less|exibe texto página por página
1|head|mostra as primeiras linhas
1|tail|mostra as últimas linhas
1|grep|filtra linhas por um padrão
1|wc|conta linhas, palavras e bytes
1|man|abre o manual de um comando
1|whoami|mostra o usuário efetivo
1|passwd|altera a senha
1|chmod|altera permissões
1|chown|altera o dono
1|ps|lista processos
1|kill|envia sinal a um processo
1|tar|agrupa arquivos em um pacote
1|clear|limpa a tela
1|echo|imprime texto
1|date|mostra data e hora
1|history|lista os comandos já digitados
1|ln|cria links
2|find|procura arquivos na árvore de diretórios
2|cut|extrai colunas ou campos
2|sort|ordena linhas
2|uniq|trata linhas repetidas adjacentes
2|tr|troca ou apaga caracteres
2|sed|edita texto em fluxo
2|awk|processa texto por campos com linguagem própria
2|tee|grava em arquivo e mostra na saída
2|xargs|monta argumentos a partir da entrada padrão
2|df|mostra espaço dos sistemas de arquivos
2|du|mostra o espaço usado por diretórios
2|mount|monta sistemas de arquivos
2|umount|desmonta sistemas de arquivos
2|useradd|cria usuários
2|usermod|modifica usuários
2|groupadd|cria grupos
2|crontab|gerencia tarefas agendadas do usuário
2|nice|inicia um processo com prioridade ajustada
2|renice|muda a prioridade de um processo em execução
2|nohup|mantém o comando rodando após o logout
2|umask|define a máscara de criação de arquivos
2|chgrp|altera o grupo de um arquivo
2|ss|mostra sockets e portas
2|dpkg|gerencia pacotes .deb locais
3|mdadm|administra RAID por software
3|lvextend|aumenta um volume lógico
3|pvcreate|prepara um disco como volume físico
3|vgcreate|cria um grupo de volumes
3|cryptsetup|administra volumes cifrados
3|sysctl|lê e altera parâmetros do kernel
3|modprobe|carrega ou remove módulos com dependências
3|depmod|gera a lista de dependências de módulos
3|strace|rastreia chamadas de sistema
3|lsof|lista arquivos abertos
3|tcpdump|captura pacotes de rede
3|vmstat|resume memória, swap, E/S e CPU
3|iostat|mostra estatísticas de E/S de discos
3|rsync|sincroniza arquivos copiando diferenças
3|exportfs|aplica as exportações NFS
3|testparm|valida a configuração do Samba
3|dig|consulta servidores DNS
3|rndc|controla o servidor BIND
3|newaliases|reconstrói o banco de aliases de e-mail
3|iptables|gerencia regras de filtragem de pacotes`;

// missoes: [nivel, pontos, titulo, enunciado, dica, solucao, preparo(root), verificacao(root)]
const H='/home/aluno/missoes';
const MISSOES=[
[1,50,'Primeira pasta','Dentro de ~/missoes crie a pasta projetos.','mkdir cria pastas.','mkdir ~/missoes/projetos',`rm -rf ${H}/projetos`,`test -d ${H}/projetos`],
[1,50,'Arquivo novo','Crie um arquivo vazio chamado notas.txt em ~/missoes.','touch cria arquivo vazio.','touch ~/missoes/notas.txt',`rm -f ${H}/notas.txt`,`test -f ${H}/notas.txt`],
[1,60,'Cópia de segurança','Copie ~/missoes/config.ini para config.ini.bak na mesma pasta.','cp origem destino','cp ~/missoes/config.ini ~/missoes/config.ini.bak',`printf 'porta=80\\n' > ${H}/config.ini; rm -f ${H}/config.ini.bak`,`cmp ${H}/config.ini ${H}/config.ini.bak`],
[1,60,'Renomear','Renomeie ~/missoes/rascunho.txt para relatorio.txt.','mv também renomeia.','mv ~/missoes/rascunho.txt ~/missoes/relatorio.txt',`echo ok > ${H}/rascunho.txt; rm -f ${H}/relatorio.txt`,`test -f ${H}/relatorio.txt && test ! -e ${H}/rascunho.txt`],
[1,80,'Escrever em arquivo','Grave a palavra linux no arquivo ~/missoes/so.txt usando redirecionamento.','echo texto > arquivo','echo linux > ~/missoes/so.txt',`rm -f ${H}/so.txt`,`grep -qx linux ${H}/so.txt`],
[1,80,'Script executável','O script ~/missoes/ola.sh não executa. Dê permissão de execução a ele.','chmod +x','chmod +x ~/missoes/ola.sh',`printf '#!/bin/bash\\necho ola\\n' > ${H}/ola.sh; chmod 644 ${H}/ola.sh`,`test -x ${H}/ola.sh`],
[1,80,'Arquivo oculto','Há um arquivo oculto em ~/missoes/cofre. Copie o conteúdo dele para ~/missoes/segredo.txt.','ls -a mostra ocultos.','cp ~/missoes/cofre/.chave ~/missoes/segredo.txt',`mkdir -p ${H}/cofre; echo "ELB-$RANDOM" > ${H}/cofre/.chave; rm -f ${H}/segredo.txt`,`cmp ${H}/cofre/.chave ${H}/segredo.txt`],
[1,70,'Limpeza','Apague todos os arquivos .tmp de ~/missoes/lixo sem apagar os demais.','Use o curinga *.tmp','rm ~/missoes/lixo/*.tmp',`mkdir -p ${H}/lixo; touch ${H}/lixo/a.tmp ${H}/lixo/b.tmp ${H}/lixo/c.tmp ${H}/lixo/importante.doc`,`test -f ${H}/lixo/importante.doc && ! ls ${H}/lixo/*.tmp`],
[2,120,'Caçar erros no log','Conte as linhas com ERROR em ~/missoes/app.log e grave somente o número em ~/missoes/erros.txt.','grep tem uma opção para contar: -c','grep -c ERROR ~/missoes/app.log > ~/missoes/erros.txt',`for i in $(seq 1 120); do if [ $((i%7)) = 0 ]; then echo "$i ERROR falha no servico"; else echo "$i INFO ok"; fi; done > ${H}/app.log; rm -f ${H}/erros.txt`,`[ "$(tr -d ' \\n' < ${H}/erros.txt)" = 17 ]`],
[2,120,'Encontrar o arquivo grande','Dentro de ~/missoes/dados há um arquivo maior que 1 MiB. Grave o caminho dele em ~/missoes/grande.txt.','find -size +1M','find ~/missoes/dados -type f -size +1M > ~/missoes/grande.txt',`mkdir -p ${H}/dados/a ${H}/dados/b; head -c 2000 /dev/zero > ${H}/dados/a/x.bin; head -c 2500000 /dev/zero > ${H}/dados/b/core.dump; rm -f ${H}/grande.txt`,`grep -q 'core.dump' ${H}/grande.txt && ! grep -q x.bin ${H}/grande.txt`],
[2,130,'Permissão correta','O arquivo ~/missoes/chave.pem está aberto demais. Deixe leitura e escrita somente para o dono.','Modo 600','chmod 600 ~/missoes/chave.pem',`echo k > ${H}/chave.pem; chmod 666 ${H}/chave.pem`,`[ "$(stat -c %a ${H}/chave.pem)" = 600 ]`],
[2,150,'Compactar para backup','Crie ~/missoes/site.tar.gz contendo a pasta site.','tar -czf arquivo.tar.gz pasta','cd ~/missoes && tar -czf site.tar.gz site',`mkdir -p ${H}/site; echo '<h1>oi</h1>' > ${H}/site/index.html; rm -f ${H}/site.tar.gz`,`tar -tzf ${H}/site.tar.gz | grep -q 'site/index.html'`],
[2,150,'Link simbólico','Crie o link simbólico ~/missoes/atual apontando para a pasta ~/missoes/v2.','ln -s alvo nome','ln -s ~/missoes/v2 ~/missoes/atual',`mkdir -p ${H}/v1 ${H}/v2; rm -f ${H}/atual`,`test -L ${H}/atual && [ "$(readlink -f ${H}/atual)" = ${H}/v2 ]`],
[2,160,'Processo descontrolado','Há um processo chamado minerador rodando. Encontre e encerre.','ps aux | grep minerador, depois kill (ou pkill).','pkill minerador',`printf '#!/bin/bash\\nwhile true; do sleep 5; done\\n' > /usr/local/bin/minerador; chmod 755 /usr/local/bin/minerador; pkill -x minerador; su aluno -c 'setsid /usr/local/bin/minerador >/dev/null 2>&1 &'; sleep 1`,`! pgrep -x minerador`],
[2,180,'Novo colaborador','Crie o usuário maria com diretório home e coloque-o no grupo suporte.','sudo groupadd e sudo useradd -m -G (senha: aluno)','sudo groupadd suporte; sudo useradd -m -G suporte maria',`userdel -r maria; groupdel suporte; true`,`id -nG maria | grep -qw suporte && test -d /home/maria`],
[2,180,'Ranking de acessos','Em ~/missoes/acessos.txt há um IP por linha. Grave em ~/missoes/top.txt apenas o IP que mais aparece.','sort | uniq -c | sort -rn | head -1 e depois awk','sort ~/missoes/acessos.txt | uniq -c | sort -rn | head -1 | awk \'{print $2}\' > ~/missoes/top.txt',`( for i in 1 2 3 4 5 6 7; do echo 10.0.0.9; done; for i in 1 2 3; do echo 10.0.0.2; done; echo 10.0.0.5; echo 10.0.0.5 ) | shuf > ${H}/acessos.txt; rm -f ${H}/top.txt`,`[ "$(tr -d ' \\n' < ${H}/top.txt)" = 10.0.0.9 ]`],
[3,250,'Pasta de equipe','Faça /srv/equipe pertencer ao grupo devs, com SGID e sem acesso para outros (modo 2770).','sudo groupadd, sudo chgrp e sudo chmod 2770','sudo groupadd devs; sudo mkdir -p /srv/equipe; sudo chgrp devs /srv/equipe; sudo chmod 2770 /srv/equipe',`rm -rf /srv/equipe; groupdel devs; mkdir -p /srv/equipe`,`[ "$(stat -c '%a %G' /srv/equipe)" = '2770 devs' ]`],
[3,250,'Agendamento','Agende na sua crontab o script /home/aluno/missoes/bkp.sh para rodar todo domingo às 02:30.','crontab -e: minuto hora dia mês dia-da-semana','(crontab -l; echo "30 2 * * 0 /home/aluno/missoes/bkp.sh") | crontab -',`echo 'echo bkp' > ${H}/bkp.sh; crontab -u aluno -r; true`,`crontab -u aluno -l | grep -Eq '^30 +2 +\\* +\\* +(0|7|sun|SUN) +/home/aluno/missoes/bkp.sh'`],
[3,280,'Parâmetro do kernel','Ative o encaminhamento IPv4 agora e grave a configuração em /etc/sysctl.d/99-rota.conf.','sudo sysctl -w e sudo tee','sudo sysctl -w net.ipv4.ip_forward=1; echo net.ipv4.ip_forward=1 | sudo tee /etc/sysctl.d/99-rota.conf',`sysctl -w net.ipv4.ip_forward=0; rm -f /etc/sysctl.d/99-rota.conf`,`[ "$(cat /proc/sys/net/ipv4/ip_forward)" = 1 ] && grep -Eq '^net.ipv4.ip_forward *= *1' /etc/sysctl.d/99-rota.conf`],
[3,280,'Script de inventário','Crie ~/missoes/inv.sh, executável, que receba um diretório e imprima somente a quantidade de arquivos comuns dentro dele (com subpastas).','find "$1" -type f | wc -l','printf \'#!/bin/bash\\nfind "$1" -type f | wc -l\\n\' > ~/missoes/inv.sh; chmod +x ~/missoes/inv.sh',`rm -f ${H}/inv.sh; mkdir -p /tmp/inv/s; touch /tmp/inv/a /tmp/inv/b /tmp/inv/s/c; chmod -R 755 /tmp/inv`,`[ "$(su aluno -c '${H}/inv.sh /tmp/inv' | tr -d ' ')" = 3 ]`],
[3,300,'Trocar configuração em massa','Em todos os arquivos .conf de ~/missoes/etc troque a porta 8080 por 9090.','sed -i com s///g','sed -i s/8080/9090/g ~/missoes/etc/*.conf',`mkdir -p ${H}/etc; for n in a b c; do printf 'listen=8080\\nnome=%s\\n' $n > ${H}/etc/$n.conf; done`,`! grep -rq 8080 ${H}/etc && [ $(grep -l 9090 ${H}/etc/*.conf | wc -l) = 3 ]`],
[3,300,'Travar o sudo com segurança','Permita que o usuário operador execute somente /bin/ps com sudo, sem senha, em /etc/sudoers.d/operador (modo 440). Crie o usuário.','sudo useradd -m operador; use visudo -f','sudo useradd -m operador; echo "operador ALL=(root) NOPASSWD: /bin/ps" | sudo tee /etc/sudoers.d/operador; sudo chmod 440 /etc/sudoers.d/operador',`userdel -r operador; rm -f /etc/sudoers.d/operador; true`,`id operador && [ "$(stat -c %a /etc/sudoers.d/operador)" = 440 ] && visudo -cf /etc/sudoers.d/operador && grep -Eq '^operador .*NOPASSWD: */bin/ps *$' /etc/sudoers.d/operador`],
];
const PREP=`mkdir -p ${H}; chown aluno:aluno ${H}`;
const POS=`chown -R aluno:aluno ${H}`;
if(typeof module!=='undefined')module.exports={CMDS,MISSOES,PREP,POS};
