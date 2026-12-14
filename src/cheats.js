// Comandos essenciais: [categoria PT, categoria EN, linhas "comando|PT|EN"]
const CHEATS=[
['Navegação e arquivos','Navigation and files',`pwd|mostra onde você está|shows where you are
ls -la|lista tudo, inclusive ocultos, com detalhes|lists everything, hidden included, with details
cd /etc|entra em um diretório|enters a directory
cd ..|sobe um nível|goes up one level
cd -|volta ao diretório anterior|returns to the previous directory
mkdir -p a/b/c|cria a árvore de pastas|creates the directory tree
touch arquivo.txt|cria arquivo vazio|creates an empty file
cp -r origem destino|copia uma pasta|copies a directory
mv antigo novo|move ou renomeia|moves or renames
rm -r pasta|apaga a pasta e o conteúdo (sem volta)|deletes a directory and contents (no undo)
ln -s alvo nome|cria link simbólico|creates a symbolic link
tree|mostra a árvore de diretórios|shows the directory tree
file arquivo|identifica o tipo|identifies the type`],
['Ver e tratar texto','View and process text',`cat arquivo|mostra o conteúdo|shows the content
less arquivo|lê por páginas (q sai)|reads page by page (q quits)
head -n 20 arquivo|primeiras 20 linhas|first 20 lines
tail -f /var/log/syslog|acompanha um log|follows a log
grep -rin "erro" /etc|procura texto, ignorando maiúsculas|searches text, ignoring case
sort arquivo | uniq -c|conta linhas repetidas|counts repeated lines
cut -d: -f1 /etc/passwd|extrai o primeiro campo|extracts the first field
sed 's/a/b/g' arquivo|substitui texto|replaces text
awk '{print $1}' arquivo|imprime a primeira coluna|prints the first column
wc -l arquivo|conta linhas|counts lines`],
['Busca','Search',`find / -name "*.conf"|procura por nome|finds by name
find /var -type f -size +10M|arquivos maiores que 10 MiB|files larger than 10 MiB
which bash|onde está o executável|where the program is
apropos partition|procura nos manuais|searches the manuals
man ls|manual do comando (q sai)|command manual (q quits)`],
['Permissões','Permissions',`ls -l|mostra dono, grupo e modo|shows owner, group and mode
chmod 755 script.sh|dono faz tudo; demais leem e executam|owner full; others read and execute
chmod +x script.sh|torna executável|makes it executable
sudo chown usuario:grupo arquivo|muda dono e grupo|changes owner and group
umask|máscara de novos arquivos|mask for new files
stat -c "%a %U %n" arquivo|modo octal e dono|octal mode and owner`],
['Usuários e grupos','Users and groups',`id|quem sou e meus grupos|who I am and my groups
whoami|usuário atual|current user
sudo useradd -m maria|cria usuário com home|creates a user with home
sudo passwd maria|define a senha|sets the password
sudo groupadd suporte|cria grupo|creates a group
sudo usermod -aG suporte maria|adiciona ao grupo sem tirar dos outros|adds to group keeping the others
getent passwd|lista as contas|lists accounts
last|últimos logins|recent logins`],
['Processos','Processes',`ps aux|todos os processos|all processes
top|processos em tempo real (q sai)|live processes (q quits)
pgrep -a bash|PID pelo nome|PID by name
kill 1234|pede para encerrar|asks it to stop
kill -9 1234|encerra à força|forces it to stop
pkill nome|encerra pelo nome|kills by name
comando &|roda em segundo plano|runs in background
jobs|trabalhos do shell|shell jobs
nice -n 10 comando|inicia com prioridade menor|starts with lower priority`],
['Sistema','System',`uname -a|kernel e arquitetura|kernel and architecture
uptime|tempo ligado e carga|uptime and load
free -h|memória e swap|memory and swap
date|data e hora|date and time
hostname|nome da máquina|host name
dmesg|mensagens do kernel|kernel messages
cat /etc/os-release|qual distribuição|which distribution
history|comandos digitados|typed commands
sysctl -a|parâmetros do kernel|kernel parameters
crontab -e|agenda tarefas|schedules jobs`],
['Dispositivos e hardware','Devices and hardware',`lscpu|processador|processor
lspci|placas PCI|PCI devices
lsusb|dispositivos USB|USB devices
lsblk|discos e partições|disks and partitions
blkid|UUID e tipo dos sistemas de arquivos|file system UUID and type
lsmod|módulos carregados|loaded modules
sudo modprobe nome|carrega um módulo|loads a module
cat /proc/cpuinfo|detalhes da CPU|CPU details
cat /proc/meminfo|detalhes da memória|memory details`],
['Disco e montagem','Disk and mounting',`df -h|espaço das partições|partition space
du -sh pasta|tamanho de uma pasta|size of a directory
mount|o que está montado|what is mounted
sudo mount /dev/sdb1 /mnt|monta uma partição|mounts a partition
sudo umount /mnt|desmonta|unmounts
sudo fdisk -l|tabela de partições|partition table
df -i|uso de inodes|inode usage`],
['Rede','Networking',`ip a|endereços IP|IP addresses
ip r|rotas|routes
ip link|interfaces|interfaces
ping -c 4 127.0.0.1|testa conectividade|tests connectivity
ss -tulpn|portas em escuta e processos|listening ports and processes
traceroute host|caminho até o destino|path to the destination
dig exemplo.com|consulta DNS|DNS query
cat /etc/resolv.conf|servidores DNS|DNS servers
ssh usuario@servidor|acesso remoto|remote login
scp arquivo usuario@servidor:/tmp|copia por SSH|copies over SSH
sudo tcpdump -ni eth0|captura pacotes|captures packets`],
['Compactação e pacotes','Archives and packages',`tar -czf backup.tar.gz pasta|cria pacote compactado|creates a compressed archive
tar -xzf backup.tar.gz|extrai|extracts
tar -tzf backup.tar.gz|lista sem extrair|lists without extracting
dpkg -l|pacotes instalados (Debian)|installed packages (Debian)
dpkg -S /bin/ls|qual pacote é dono do arquivo|which package owns a file
sudo apt update|atualiza a lista de pacotes|refreshes the package list
sudo apt install nome|instala um pacote|installs a package
sudo dnf install nome|instala (Fedora/RHEL)|installs (Fedora/RHEL)`],
['Serviços e logs','Services and logs',`systemctl status ssh|estado de um serviço|service status
sudo systemctl restart ssh|reinicia um serviço|restarts a service
sudo systemctl enable ssh|inicia no boot|starts at boot
journalctl -u ssh|logs de um serviço|service logs
journalctl -xe|últimos erros|latest errors
ls /var/log|arquivos de log|log files`],
['Atalhos do terminal','Terminal shortcuts',`Tab|completa nomes|completes names
Ctrl+C|interrompe o comando|interrupts the command
Ctrl+Z|suspende o comando|suspends the command
Ctrl+D|encerra a entrada ou a sessão|ends input or session
Ctrl+L|limpa a tela|clears the screen
Ctrl+R|busca no histórico|searches history
Ctrl+A / Ctrl+E|início e fim da linha|start and end of line`]];
