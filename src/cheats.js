// Comandos essenciais: [categoria PT, categoria EN, linhas "comando|PT|EN"]
const CHEATS=[
['Navegação e arquivos','Navigation and files',`>pwd|mostra onde você está|shows where you are
>ls -la|lista tudo, inclusive ocultos, com detalhes|lists everything, hidden included, with details
cd /etc|entra em um diretório|enters a directory
cd ..|sobe um nível|goes up one level
cd -|volta ao diretório anterior|returns to the previous directory
mkdir -p a/b/c|cria a árvore de pastas|creates the directory tree
touch arquivo.txt|cria arquivo vazio|creates an empty file
cp -r origem destino|copia uma pasta|copies a directory
mv antigo novo|move ou renomeia|moves or renames
rm -r pasta|apaga a pasta e o conteúdo (sem volta)|deletes a directory and contents (no undo)
ln -s alvo nome|cria link simbólico|creates a symbolic link
>tree|mostra a árvore de diretórios|shows the directory tree
file arquivo|identifica o tipo|identifies the type`],
['Ver e tratar texto','View and process text',`cat arquivo|mostra o conteúdo|shows the content
less arquivo|lê por páginas (q sai)|reads page by page (q quits)
head -n 20 arquivo|primeiras 20 linhas|first 20 lines
tail -f /var/log/syslog|acompanha um log|follows a log
grep -rin "erro" /etc|procura texto, ignorando maiúsculas|searches text, ignoring case
sort arquivo | uniq -c|conta linhas repetidas|counts repeated lines
>cut -d: -f1 /etc/passwd|extrai o primeiro campo|extracts the first field
sed 's/a/b/g' arquivo|substitui texto|replaces text
awk '{print $1}' arquivo|imprime a primeira coluna|prints the first column
wc -l arquivo|conta linhas|counts lines`],
['Busca','Search',`find / -name "*.conf"|procura por nome|finds by name
find /var -type f -size +10M|arquivos maiores que 10 MiB|files larger than 10 MiB
>which bash|onde está o executável|where the program is
apropos partition|procura nos manuais|searches the manuals
man ls|manual do comando (q sai)|command manual (q quits)`],
['Permissões','Permissions',`>ls -l|mostra dono, grupo e modo|shows owner, group and mode
chmod 755 script.sh|dono faz tudo; demais leem e executam|owner full; others read and execute
chmod +x script.sh|torna executável|makes it executable
sudo chown usuario:grupo arquivo|muda dono e grupo|changes owner and group
>umask|máscara de novos arquivos|mask for new files
stat -c "%a %U %n" arquivo|modo octal e dono|octal mode and owner`],
['Usuários e grupos','Users and groups',`>id|quem sou e meus grupos|who I am and my groups
>whoami|usuário atual|current user
sudo useradd -m maria|cria usuário com home|creates a user with home
sudo passwd maria|define a senha|sets the password
sudo groupadd suporte|cria grupo|creates a group
sudo usermod -aG suporte maria|adiciona ao grupo sem tirar dos outros|adds to group keeping the others
>getent passwd|lista as contas|lists accounts
>last|últimos logins|recent logins`],
['Processos','Processes',`>ps aux|todos os processos|all processes
top|processos em tempo real (q sai)|live processes (q quits)
>pgrep -a bash|PID pelo nome|PID by name
kill 1234|pede para encerrar|asks it to stop
kill -9 1234|encerra à força|forces it to stop
pkill nome|encerra pelo nome|kills by name
comando &|roda em segundo plano|runs in background
>jobs|trabalhos do shell|shell jobs
nice -n 10 comando|inicia com prioridade menor|starts with lower priority`],
['Sistema','System',`>uname -a|kernel e arquitetura|kernel and architecture
>uptime|tempo ligado e carga|uptime and load
>free -h|memória e swap|memory and swap
>date|data e hora|date and time
>hostname|nome da máquina|host name
dmesg|mensagens do kernel|kernel messages
>cat /etc/os-release|qual distribuição|which distribution
>history|comandos digitados|typed commands
sysctl -a|parâmetros do kernel|kernel parameters
crontab -e|agenda tarefas|schedules jobs`],
['Dispositivos e hardware','Devices and hardware',`>lscpu|processador|processor
>lspci|placas PCI|PCI devices
>lsusb|dispositivos USB|USB devices
>lsblk|discos e partições|disks and partitions
blkid|UUID e tipo dos sistemas de arquivos|file system UUID and type
>lsmod|módulos carregados|loaded modules
sudo modprobe nome|carrega um módulo|loads a module
>cat /proc/cpuinfo|detalhes da CPU|CPU details
>cat /proc/meminfo|detalhes da memória|memory details`],
['Disco e montagem','Disk and mounting',`>df -h|espaço das partições|partition space
du -sh pasta|tamanho de uma pasta|size of a directory
>mount|o que está montado|what is mounted
sudo mount /dev/sdb1 /mnt|monta uma partição|mounts a partition
sudo umount /mnt|desmonta|unmounts
sudo fdisk -l|tabela de partições|partition table
>df -i|uso de inodes|inode usage`],
['Rede','Networking',`>ip a|endereços IP|IP addresses
>ip r|rotas|routes
>ip link|interfaces|interfaces
>ping -c 4 127.0.0.1|testa conectividade|tests connectivity
>ss -tulpn|portas em escuta e processos|listening ports and processes
traceroute host|caminho até o destino|path to the destination
dig exemplo.com|consulta DNS|DNS query
>cat /etc/resolv.conf|servidores DNS|DNS servers
ssh usuario@servidor|acesso remoto|remote login
scp arquivo usuario@servidor:/tmp|copia por SSH|copies over SSH
sudo tcpdump -ni eth0|captura pacotes|captures packets`],
['Compactação e pacotes','Archives and packages',`tar -czf backup.tar.gz pasta|cria pacote compactado|creates a compressed archive
tar -xzf backup.tar.gz|extrai|extracts
tar -tzf backup.tar.gz|lista sem extrair|lists without extracting
>dpkg -l|pacotes instalados (Debian)|installed packages (Debian)
dpkg -S /bin/ls|qual pacote é dono do arquivo|which package owns a file
sudo apt update|atualiza a lista de pacotes|refreshes the package list
sudo apt install nome|instala um pacote|installs a package
sudo dnf install nome|instala (Fedora/RHEL)|installs (Fedora/RHEL)`],
['Serviços e logs','Services and logs',`systemctl status ssh|estado de um serviço|service status
sudo systemctl restart ssh|reinicia um serviço|restarts a service
sudo systemctl enable ssh|inicia no boot|starts at boot
journalctl -u ssh|logs de um serviço|service logs
journalctl -xe|últimos erros|latest errors
>ls /var/log|arquivos de log|log files`],
/*NOVAS*/
['Automação: cron e agendamento','Automation: cron and scheduling',`crontab -l|lista suas tarefas agendadas|lists your scheduled jobs
crontab -e|edita suas tarefas (abre o editor)|edits your jobs (opens the editor)
echo "* * * * * date >> /tmp/hora.log" | crontab -|instala uma tarefa que roda a cada minuto (substitui as atuais)|installs a job that runs every minute (replaces the current ones)
crontab -r|remove todas as suas tarefas (sem volta)|removes all your jobs (no undo)
>cat /etc/crontab|formato do crontab do sistema: minuto hora dia mês dia-da-semana usuário comando|system crontab format: minute hour day month weekday user command
>ls /etc/cron.d /etc/cron.daily|tarefas do sistema, separadas por pasta|system jobs, split by folder
>ps -ef | grep [c]ron|confere se o serviço cron está rodando|checks that the cron service is running
>timeout 3 sleep 10; echo $?|limita um comando a 3 segundos (124 = estourou o tempo)|limits a command to 3 seconds (124 = timed out)
>sleep 2; echo pronto|espera 2 segundos e avisa|waits 2 seconds and notifies
watch -n 2 date|repete a cada 2 segundos (Ctrl+C sai)|repeats every 2 seconds (Ctrl+C quits)
nohup sleep 300 > /dev/null 2>&1 &|roda em segundo plano mesmo se você sair|runs in the background even if you log out
>date +%F_%H-%M|data e hora para nomear arquivos|date and time to name files
^echo "date" | at now + 1 minute|agenda uma execução única (pacote at)|schedules a one-off run (at package)
^systemctl list-timers|lista os timers do systemd, que substituem o cron em muitos sistemas|lists systemd timers, which replace cron on many systems`],
['Scripts prontos de uma linha','Ready-made one-line scripts',`>printf '#!/bin/bash\\necho "ola, $USER"\\n' > ola.sh && chmod +x ola.sh && ./ola.sh|cria, torna executável e roda um script|creates, makes executable and runs a script
>for i in 1 2 3; do echo "item $i"; done|laço for com uma lista|for loop over a list
>for i in $(seq 1 5); do echo $i; done|laço de 1 a 5|loop from 1 to 5
for f in *.txt; do mv "$f" "\${f%.txt}.bak"; done|renomeia todos os .txt para .bak|renames every .txt to .bak
>while read l; do echo "linha: $l"; done < /etc/hostname|lê um arquivo linha a linha|reads a file line by line
>[ -f /etc/passwd ] && echo existe || echo nao existe|testa se um arquivo existe|tests whether a file exists
>ola(){ echo "oi $1"; }; ola mundo|define e usa uma função|defines and uses a function
>nome=aluno; echo "ola, $nome"|variável e expansão|variable and expansion
>echo $((2+3*4))|aritmética no bash|arithmetic in bash
>ls /nada; echo "codigo de saida: $?"|$? guarda o código de saída (0 = deu certo)|$? holds the exit code (0 = success)
>ls /etc | xargs -n1 echo | head -3|xargs transforma a entrada em argumentos|xargs turns input into arguments
find . -name "*.log" | xargs wc -l|conta as linhas de todos os .log|counts the lines of every .log
>echo "linha" >> /tmp/log.txt|acrescenta ao fim do arquivo (>> não apaga)|appends to the end of the file (>> does not erase)
>ls /nada > /tmp/saida.txt 2>&1; cat /tmp/saida.txt|redireciona a saída e o erro para um arquivo|redirects output and error to a file
>true && echo ok || echo falhou|o segundo comando roda se o primeiro deu certo; o terceiro, se falhou|the second command runs if the first succeeded; the third, if it failed
set -euo pipefail|faz o script parar no primeiro erro (use dentro de scripts)|makes the script stop at the first error (use inside scripts)
trap 'echo saindo' EXIT|executa algo quando o script termina|runs something when the script ends
read -p "Nome: " n; echo "oi $n"|pergunta e guarda a resposta|asks and stores the answer
bash -n script.sh|verifica a sintaxe sem executar|checks the syntax without running
bash -x script.sh|executa mostrando cada passo (depuração)|runs showing each step (debugging)
>echo "a,b,c" | tr ',' '\\n'|troca um caractere por outro|translates one character into another
>basename /etc/passwd; dirname /etc/passwd|separa o nome do arquivo e a pasta|splits file name and folder`],
['Configuração do sistema','System configuration',`>cat /etc/hostname|nome da máquina gravado em arquivo|machine name stored in a file
^sudo hostnamectl set-hostname novo-nome|troca o nome da máquina (systemd)|changes the machine name (systemd)
>cat /etc/hosts|nomes locais resolvidos sem DNS|local names resolved without DNS
>cat /etc/fstab|o que é montado no boot|what gets mounted at boot
>ls -l /etc/localtime|fuso horário atual (é um link)|current time zone (it is a link)
^timedatectl|mostra e ajusta data, hora e fuso (systemd)|shows and sets date, time and time zone (systemd)
^sudo timedatectl set-timezone America/Sao_Paulo|define o fuso horário|sets the time zone
>locale|idioma e formatos em uso|language and formats in use
>echo $LANG|idioma da sessão|session language
>env | sort|variáveis de ambiente|environment variables
>echo $PATH | tr ':' '\\n'|pastas onde o shell procura comandos|folders where the shell looks for commands
export PATH=$PATH:~/bin|acrescenta uma pasta ao PATH (só nesta sessão)|adds a folder to PATH (this session only)
alias ll='ls -la'|atalho para um comando longo|shortcut for a long command
>alias|lista os atalhos criados|lists the aliases
>tail -n 5 ~/.bashrc|final do arquivo de configuração do seu bash|end of your bash configuration file
source ~/.bashrc|recarrega a configuração sem sair|reloads the configuration without logging out
>ulimit -a|limites do usuário (arquivos abertos, processos...)|user limits (open files, processes...)
>sysctl net.ipv4.ip_forward|lê um parâmetro do kernel|reads a kernel parameter
sudo sysctl -w net.ipv4.ip_forward=1|muda o parâmetro até reiniciar|changes the parameter until reboot
>cat /proc/version|versão do kernel|kernel version
sudo cp /etc/fstab /etc/fstab.bak|cópia de segurança antes de editar|backup copy before editing
sudo nano /etc/hosts|edita um arquivo de configuração|edits a configuration file`],
['Rede: configurar e diagnosticar','Network: configure and diagnose',`>ip -br a|endereços, uma linha por interface|addresses, one line per interface
>ip -br link|estado das interfaces|interface state
sudo ip link set eth0 up|liga a interface|brings the interface up
sudo ip addr add 192.168.1.50/24 dev eth0|adiciona um endereço IP|adds an IP address
sudo ip route add default via 192.168.1.1|define o gateway padrão|sets the default gateway
>ip route get 127.0.0.1|mostra por qual interface o pacote sairia (num servidor use um IP real)|shows which interface the packet would leave through (on a server use a real IP)
>ss -tln|portas TCP em escuta|listening TCP ports
>ss -s|resumo das conexões|connection summary
>ip neigh|tabela ARP (vizinhos na rede)|ARP table (neighbours on the network)
>grep hosts /etc/nsswitch.conf|ordem de resolução de nomes|name resolution order
nc -zv servidor 22|testa se uma porta responde|tests whether a port answers
^curl -I https://exemplo.com|mostra os cabeçalhos HTTP|shows the HTTP headers
^sudo ufw allow 22/tcp|libera uma porta no firewall ufw|opens a port in the ufw firewall
sudo iptables -L -n|lista as regras do firewall|lists the firewall rules
^nmcli device status|estado das interfaces no NetworkManager|interface state in NetworkManager
^cat /etc/netplan/*.yaml|configuração de rede do Ubuntu (netplan)|Ubuntu network configuration (netplan)`],
['Disco e memória: diagnóstico','Disk and memory: diagnostics',`>df -hT|espaço livre com o tipo do sistema de arquivos|free space with the file system type
>du -ah /etc 2>/dev/null | sort -rh | head -5|os 5 maiores itens dentro de /etc|the 5 largest items inside /etc
>lsblk -f|discos e sistemas de arquivos|disks and file systems
>findmnt|árvore de montagens|mount tree
>free -m|memória em MiB|memory in MiB
>vmstat 1 3|memória e CPU a cada segundo, 3 vezes|memory and CPU every second, 3 times
>cat /proc/mounts|o que está montado agora|what is mounted right now
>ls -lhS /var/log | head|maiores arquivos primeiro|largest files first
>swapon --show|mostra a swap em uso|shows swap in use
lsof +D /mnt|quem está usando o ponto de montagem|who is using the mount point
sudo fsck /dev/sdb1|verifica o sistema de arquivos (com o disco desmontado)|checks the file system (with the disk unmounted)
sudo mkfs.ext4 /dev/sdb1|formata a partição (APAGA tudo)|formats the partition (ERASES everything)`],
['Logs e diagnóstico','Logs and diagnostics',`>dmesg | tail -n 20|últimas mensagens do kernel|latest kernel messages
^tail -n 20 /var/log/syslog|fim do log geral (o laboratório não tem syslog)|end of the general log (the lab has no syslog)
^grep -i error /var/log/syslog | tail|erros recentes no log geral (o laboratório não tem syslog)|recent errors in the general log (the lab has no syslog)
^logger "teste do aluno"|envia uma mensagem ao log do sistema (o laboratório não tem syslog)|sends a message to the system log (the lab has no syslog)
>tail -n 5 /var/log/dpkg.log|fim do log de instalação de pacotes|end of the package install log
>lastlog | head -5|último acesso de cada usuário|last login of each user
>last -n 5|últimos acessos|latest logins
>ps aux --sort=-%mem | head -5|os 5 que mais usam memória|the 5 using the most memory
>ps aux --sort=-%cpu | head -5|os 5 que mais usam CPU|the 5 using the most CPU
>top -bn1 | head -15|foto do top, sem ficar aberto|snapshot of top, without staying open
>w|quem está logado e o que faz|who is logged in and what they do
>who -b|quando o sistema iniciou|when the system booted
>uptime -p|tempo ligado, em texto|uptime in words
^journalctl -p err -b|erros desde o boot (systemd)|errors since boot (systemd)
^lsof -i :22|quem usa a porta 22|who uses port 22`],
['Filtros e relatórios','Filters and reports',`>cut -d: -f1,7 /etc/passwd | column -t -s:|monta uma tabela com usuário e shell|builds a table with user and shell
>grep -v '^#' /etc/nsswitch.conf | head -5|esconde as linhas de comentário|hides the comment lines
>grep -c root /etc/passwd|conta as linhas com a palavra|counts the lines with the word
>awk -F: '$3>=1000 {print $1}' /etc/passwd|usuários comuns (UID 1000 ou mais)|regular users (UID 1000 or more)
>ls -l /etc | awk '{print $5, $9}' | sort -n | tail -3|os 3 maiores arquivos de /etc|the 3 largest files in /etc
>head -n 5 /etc/passwd | tee /tmp/p.txt|mostra e grava ao mesmo tempo|shows and saves at the same time
>diff <(ls /bin) <(ls /usr/bin) | head -3|compara a saída de dois comandos|compares the output of two commands
>wc -l /etc/*.conf | tail -1|total de linhas dos .conf|total lines of the .conf files`],
['Compactar, copiar e conferir','Compress, copy and verify',`>tar czf /tmp/h.tgz /etc/hostname && tar tzf /tmp/h.tgz|cria e lista um pacote .tgz|creates and lists a .tgz package
>echo teste > /tmp/a.txt && gzip -kf /tmp/a.txt && ls -l /tmp/a.txt*|compacta mantendo o original (-k)|compresses keeping the original (-k)
zip -r pasta.zip pasta|cria um .zip|creates a .zip
unzip pasta.zip|extrai um .zip|extracts a .zip
cp -a origem destino|copia preservando permissões e datas|copies preserving permissions and dates
rsync -av origem/ destino/|sincroniza pastas (copia só o que mudou)|syncs folders (copies only what changed)
>sha256sum /etc/hostname|soma de verificação do arquivo|file checksum
>diff /etc/hostname /etc/hosts|compara dois arquivos|compares two files
dd if=/dev/zero of=/tmp/teste.img bs=1M count=10|cria um arquivo de 10 MiB (cuidado: dd em disco apaga dados)|creates a 10 MiB file (careful: dd on a disk destroys data)`],
['Pacotes e atualização','Packages and updates',`>dpkg -l | grep -i bash|procura um pacote instalado|looks for an installed package
>dpkg -L bash | head -5|arquivos que o pacote instalou|files the package installed
^apt-cache policy bash|versão instalada e disponível|installed and available version
apt search nome|procura pacotes pelo nome ou descrição|searches packages by name or description
sudo apt upgrade|atualiza os pacotes instalados|upgrades installed packages
sudo apt remove nome|remove um pacote (mantém a configuração)|removes a package (keeps the configuration)
sudo apt autoremove|remove dependências que ficaram sobrando|removes leftover dependencies`],
/*FIMNOVAS*/
['Atalhos do terminal','Terminal shortcuts',`Tab|completa nomes|completes names
Ctrl+C|interrompe o comando|interrupts the command
Ctrl+Z|suspende o comando|suspends the command
Ctrl+D|encerra a entrada ou a sessão|ends input or session
Ctrl+L|limpa a tela|clears the screen
Ctrl+R|busca no histórico|searches history
Ctrl+A / Ctrl+E|início e fim da linha|start and end of line`]];
