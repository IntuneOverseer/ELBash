// Base de fatos bilingue: nivel|chave|texto PT|texto EN
const F_CMD=`1|pwd|mostra o diretório atual|prints the current directory
1|ls|lista o conteúdo de um diretório|lists the contents of a directory
1|cd|muda o diretório de trabalho|changes the working directory
1|mkdir|cria diretórios|creates directories
1|rmdir|remove diretórios vazios|removes empty directories
1|cp|copia arquivos e diretórios|copies files and directories
1|mv|move ou renomeia arquivos|moves or renames files
1|rm|apaga arquivos|deletes files
1|touch|cria arquivo vazio ou atualiza a data|creates an empty file or updates its timestamp
1|cat|concatena e exibe arquivos|concatenates and displays files
1|less|exibe texto página por página|shows text one page at a time
1|head|mostra as primeiras linhas|shows the first lines
1|tail|mostra as últimas linhas|shows the last lines
1|grep|filtra linhas por um padrão|filters lines that match a pattern
1|wc|conta linhas, palavras e bytes|counts lines, words and bytes
1|man|abre o manual de um comando|opens a command's manual page
1|apropos|pesquisa nas descrições dos manuais|searches manual page descriptions
1|whoami|mostra o nome do usuário efetivo|prints the effective user name
1|id|mostra UID, GID e grupos|shows UID, GID and groups
1|passwd|altera a senha|changes a password
1|chmod|altera permissões|changes permissions
1|chown|altera o dono de um arquivo|changes a file's owner
1|sudo|executa um comando com outro usuário, em geral root|runs a command as another user, usually root
1|su|troca de usuário na sessão|switches to another user in the session
1|ps|lista processos em um instantâneo|lists a snapshot of processes
1|top|acompanha processos em tempo real|monitors processes in real time
1|kill|envia um sinal a um processo pelo PID|sends a signal to a process by PID
1|tar|agrupa arquivos em um único pacote|bundles files into a single archive
1|gzip|compacta um arquivo gerando .gz|compresses a file into .gz
1|clear|limpa a tela do terminal|clears the terminal screen
1|echo|imprime um texto|prints a line of text
1|date|mostra data e hora|shows date and time
1|history|lista os comandos já digitados|lists previously typed commands
1|ln|cria links entre arquivos|creates links between files
1|file|identifica o tipo de um arquivo|identifies a file's type
1|which|mostra o caminho do executável no PATH|shows the path of an executable found in PATH
1|uname|mostra informações do kernel|shows kernel information
1|uptime|mostra há quanto tempo o sistema está ligado|shows how long the system has been running
1|alias|cria um apelido para um comando|creates a shortcut name for a command
1|export|envia uma variável ao ambiente dos processos filhos|passes a variable to child processes' environment
1|env|mostra as variáveis de ambiente|shows environment variables
1|type|informa se um nome é alias, builtin ou executável|tells whether a name is an alias, builtin or file
1|cal|mostra um calendário|shows a calendar
1|nano|editor de texto simples com atalhos na tela|simple text editor with on-screen shortcuts
1|vi|editor modal presente em quase todo Unix|modal editor found on almost every Unix
1|stat|exibe metadados detalhados de um arquivo|displays detailed file metadata
1|hostname|mostra ou define o nome da máquina|shows or sets the machine's name
2|find|procura arquivos percorrendo diretórios|searches for files by walking directories
2|locate|procura arquivos em um banco indexado|searches for files in an indexed database
2|updatedb|atualiza o banco usado pelo locate|updates the database used by locate
2|cut|extrai colunas ou campos de linhas|extracts columns or fields from lines
2|sort|ordena linhas de texto|sorts lines of text
2|uniq|trata linhas repetidas adjacentes|handles adjacent repeated lines
2|tr|troca ou apaga caracteres|translates or deletes characters
2|sed|edita texto em fluxo sem abrir editor|edits a text stream without opening an editor
2|awk|processa texto por campos com linguagem própria|processes text by fields using its own language
2|tee|grava em arquivo e mostra na saída ao mesmo tempo|writes to a file and to output at the same time
2|xargs|monta argumentos a partir da entrada padrão|builds command arguments from standard input
2|paste|junta linhas de arquivos lado a lado|merges lines of files side by side
2|split|divide um arquivo em partes|splits a file into pieces
2|nl|numera as linhas de um arquivo|numbers the lines of a file
2|od|despeja o conteúdo em octal ou hexadecimal|dumps content in octal or hexadecimal
2|sha256sum|calcula o hash SHA-256 de arquivos|computes SHA-256 hashes of files
2|df|mostra o espaço dos sistemas de arquivos montados|shows space on mounted file systems
2|du|mostra o espaço usado por diretórios e arquivos|shows space used by directories and files
2|mount|monta um sistema de arquivos|mounts a file system
2|umount|desmonta um sistema de arquivos|unmounts a file system
2|fsck|verifica e repara um sistema de arquivos|checks and repairs a file system
2|mkfs|cria um sistema de arquivos|creates a file system
2|mkswap|prepara uma área de swap|sets up a swap area
2|swapon|ativa uma área de swap|enables a swap area
2|fdisk|edita a tabela de partições em modo texto|edits the partition table in text mode
2|lsblk|lista dispositivos de bloco em árvore|lists block devices as a tree
2|blkid|mostra UUID e tipo dos sistemas de arquivos|shows file system UUIDs and types
2|useradd|cria contas de usuário|creates user accounts
2|usermod|modifica contas de usuário|modifies user accounts
2|userdel|remove contas de usuário|deletes user accounts
2|groupadd|cria grupos|creates groups
2|chage|define a validade da senha|sets password expiry rules
2|chgrp|altera o grupo de um arquivo|changes a file's group
2|umask|define a máscara de permissões de novos arquivos|sets the permission mask for new files
2|crontab|gerencia tarefas agendadas do usuário|manages a user's scheduled jobs
2|at|agenda um comando para uma única execução|schedules a command to run once
2|nice|inicia um processo com prioridade ajustada|starts a process with adjusted priority
2|renice|muda a prioridade de um processo em execução|changes the priority of a running process
2|nohup|mantém o comando rodando após o logout|keeps a command running after logout
2|jobs|lista os trabalhos do shell atual|lists the current shell's jobs
2|bg|continua um trabalho suspenso em segundo plano|resumes a suspended job in the background
2|fg|traz um trabalho para o primeiro plano|brings a job to the foreground
2|pgrep|procura o PID de processos pelo nome|finds process IDs by name
2|pkill|envia sinal a processos pelo nome|signals processes by name
2|free|mostra o uso de memória e swap|shows memory and swap usage
2|ss|mostra sockets e portas|shows sockets and ports
2|ip|configura e mostra endereços, links e rotas|configures and shows addresses, links and routes
2|ping|testa a conectividade com ICMP|tests connectivity using ICMP
2|traceroute|mostra os saltos até um destino|shows the hops to a destination
2|dpkg|gerencia pacotes .deb locais|manages local .deb packages
2|apt|instala pacotes resolvendo dependências no Debian|installs packages with dependencies on Debian
2|rpm|gerencia pacotes .rpm locais|manages local .rpm packages
2|dnf|instala pacotes resolvendo dependências no Fedora e RHEL|installs packages with dependencies on Fedora and RHEL
2|ldd|mostra as bibliotecas compartilhadas de um binário|shows the shared libraries a binary needs
2|ldconfig|atualiza o cache de bibliotecas compartilhadas|updates the shared library cache
2|lspci|lista os dispositivos PCI|lists PCI devices
2|lsusb|lista os dispositivos USB|lists USB devices
2|lsmod|lista os módulos carregados no kernel|lists loaded kernel modules
2|dmesg|mostra o buffer de mensagens do kernel|shows the kernel message buffer
2|lscpu|mostra informações do processador|shows processor information
2|systemctl|controla serviços e units do systemd|controls systemd services and units
2|journalctl|consulta os logs do journal do systemd|queries the systemd journal logs
2|hwclock|lê e ajusta o relógio de hardware|reads and sets the hardware clock
2|getent|consulta bases de nomes como passwd e hosts|queries name databases such as passwd and hosts
2|ssh|abre uma sessão remota cifrada|opens an encrypted remote session
2|scp|copia arquivos entre máquinas via SSH|copies files between machines over SSH
2|ssh-keygen|gera um par de chaves SSH|generates an SSH key pair
2|gpg|cifra e assina arquivos|encrypts and signs files
3|mdadm|administra RAID por software|manages software RAID
3|pvcreate|prepara um disco como volume físico LVM|initializes a disk as an LVM physical volume
3|vgcreate|cria um grupo de volumes LVM|creates an LVM volume group
3|vgextend|adiciona um volume físico a um grupo|adds a physical volume to a volume group
3|lvcreate|cria um volume lógico|creates a logical volume
3|lvextend|aumenta um volume lógico|grows a logical volume
3|resize2fs|redimensiona um sistema de arquivos ext|resizes an ext file system
3|xfs_growfs|aumenta um sistema de arquivos XFS montado|grows a mounted XFS file system
3|tune2fs|ajusta parâmetros de um sistema de arquivos ext|tunes ext file system parameters
3|cryptsetup|administra volumes cifrados LUKS|manages LUKS encrypted volumes
3|sysctl|lê e altera parâmetros do kernel em execução|reads and changes running kernel parameters
3|modprobe|carrega ou remove módulos com dependências|loads or removes modules with dependencies
3|insmod|insere um módulo sem resolver dependências|inserts a module without resolving dependencies
3|modinfo|mostra informações sobre um módulo|shows information about a module
3|depmod|gera a lista de dependências dos módulos|builds the module dependency list
3|dracut|gera initramfs na família Red Hat|builds the initramfs on Red Hat systems
3|update-initramfs|gera initramfs na família Debian|builds the initramfs on Debian systems
3|grub-install|instala o carregador de boot GRUB|installs the GRUB boot loader
3|grub-mkconfig|gera o arquivo de configuração do GRUB|generates the GRUB configuration file
3|strace|rastreia as chamadas de sistema de um processo|traces a process's system calls
3|ltrace|rastreia as chamadas de biblioteca de um processo|traces a process's library calls
3|lsof|lista arquivos abertos e quem os usa|lists open files and who holds them
3|tcpdump|captura pacotes de rede na linha de comando|captures network packets on the command line
3|nmap|varre hosts e portas|scans hosts and ports
3|vmstat|resume memória, swap, E/S e CPU|summarizes memory, swap, I/O and CPU
3|iostat|mostra estatísticas de E/S dos discos|shows disk I/O statistics
3|sar|coleta e exibe o histórico de desempenho|collects and shows performance history
3|mpstat|mostra estatísticas por processador|shows per-processor statistics
3|rsync|sincroniza arquivos transferindo apenas diferenças|synchronizes files transferring only differences
3|dd|copia dados bloco a bloco|copies data block by block
3|patch|aplica um arquivo de diferenças ao código|applies a diff file to source code
3|make|executa as regras de compilação de um Makefile|runs the build rules of a Makefile
3|exportfs|aplica e lista as exportações NFS|applies and lists NFS exports
3|showmount|consulta as exportações de um servidor NFS|queries an NFS server's exports
3|testparm|valida a configuração do Samba|validates the Samba configuration
3|smbpasswd|define a senha de um usuário do Samba|sets a Samba user's password
3|smbclient|acessa compartilhamentos SMB pela linha de comando|accesses SMB shares from the command line
3|dig|consulta servidores DNS com saída detalhada|queries DNS servers with detailed output
3|rndc|controla um servidor BIND em execução|controls a running BIND server
3|named-checkzone|valida um arquivo de zona DNS|validates a DNS zone file
3|apachectl|controla o Apache e testa sua configuração|controls Apache and tests its configuration
3|newaliases|reconstrói o banco de aliases de e-mail|rebuilds the mail alias database
3|mailq|mostra a fila de e-mails pendentes|shows the pending mail queue
3|postconf|mostra e altera parâmetros do Postfix|shows and changes Postfix parameters
3|iptables|gerencia regras de filtragem de pacotes|manages packet filtering rules
3|nft|administra o framework nftables|administers the nftables framework
3|fail2ban-client|controla o bloqueio automático de IPs|controls automatic IP banning
3|openssl|trabalha com certificados e criptografia TLS|works with certificates and TLS cryptography
3|ldapsearch|consulta entradas em um diretório LDAP|searches entries in an LDAP directory
3|ldapadd|adiciona entradas em um diretório LDAP|adds entries to an LDAP directory
3|slappasswd|gera o hash de uma senha para o OpenLDAP|generates a password hash for OpenLDAP
3|arp|mostra o cache de endereços físicos vizinhos|shows the neighbor hardware address cache
3|ethtool|mostra e ajusta parâmetros da placa de rede|shows and tunes network card settings`;

// nivel|comando|opcao|PT|EN  (4 ou mais opcoes por comando)
const F_OPT=`1|ls|-a|mostrar também os arquivos ocultos|also show hidden files
1|ls|-l|usar o formato longo com permissões|use the long format with permissions
1|ls|-h|mostrar tamanhos legíveis junto com -l|show human-readable sizes with -l
1|ls|-t|ordenar pela data de modificação|sort by modification time
1|ls|-R|listar subdiretórios recursivamente|list subdirectories recursively
1|ls|-S|ordenar pelo tamanho|sort by size
1|ls|-r|inverter a ordem|reverse the order
1|cp|-r|copiar diretórios recursivamente|copy directories recursively
1|cp|-i|perguntar antes de sobrescrever|ask before overwriting
1|cp|-p|preservar modo, dono e datas|preserve mode, owner and timestamps
1|cp|-u|copiar somente se a origem for mais nova|copy only when the source is newer
1|cp|-v|mostrar cada arquivo copiado|show each file being copied
1|rm|-r|apagar diretórios e todo o conteúdo|delete directories and their contents
1|rm|-f|não perguntar e ignorar arquivos inexistentes|never prompt and ignore missing files
1|rm|-i|pedir confirmação para cada arquivo|ask to confirm each file
1|rm|-d|apagar diretórios vazios|delete empty directories
1|grep|-i|ignorar maiúsculas e minúsculas|ignore case
1|grep|-v|mostrar as linhas que NÃO casam|show lines that do NOT match
1|grep|-c|contar as linhas que casam|count matching lines
1|grep|-n|mostrar o número de cada linha|show each line number
1|grep|-r|procurar recursivamente em diretórios|search directories recursively
1|grep|-w|casar apenas palavras inteiras|match whole words only
1|grep|-l|listar apenas os nomes dos arquivos com ocorrência|list only the names of matching files
1|wc|-l|contar linhas|count lines
1|wc|-w|contar palavras|count words
1|wc|-c|contar bytes|count bytes
1|wc|-m|contar caracteres|count characters
1|tar|-c|criar um arquivo novo|create a new archive
1|tar|-x|extrair o conteúdo|extract the contents
1|tar|-t|listar o conteúdo sem extrair|list contents without extracting
1|tar|-f|indicar o nome do arquivo|name the archive file
1|tar|-z|usar compressão gzip|use gzip compression
1|tar|-j|usar compressão bzip2|use bzip2 compression
1|tar|-J|usar compressão xz|use xz compression
1|tar|-v|mostrar os arquivos processados|show files as they are processed
2|sort|-n|ordenar numericamente|sort numerically
2|sort|-r|ordenar em ordem inversa|sort in reverse order
2|sort|-u|eliminar linhas repetidas|drop duplicate lines
2|sort|-k|escolher o campo usado como chave|choose the field used as key
2|sort|-t|definir o separador de campos|set the field separator
2|sort|-h|ordenar tamanhos como 2K e 1G|sort sizes such as 2K and 1G
2|uniq|-c|contar as repetições|count repetitions
2|uniq|-d|mostrar apenas as linhas repetidas|show only repeated lines
2|uniq|-u|mostrar apenas as linhas sem repetição|show only non-repeated lines
2|uniq|-i|ignorar maiúsculas ao comparar|ignore case when comparing
2|cut|-d|definir o delimitador|set the delimiter
2|cut|-f|selecionar campos|select fields
2|cut|-c|selecionar posições de caracteres|select character positions
2|cut|-b|selecionar bytes|select bytes
2|useradd|-m|criar o diretório home|create the home directory
2|useradd|-s|definir o shell de login|set the login shell
2|useradd|-G|definir grupos suplementares|set supplementary groups
2|useradd|-g|definir o grupo principal|set the primary group
2|useradd|-u|definir o UID|set the UID
2|useradd|-d|definir o caminho do home|set the home path
2|useradd|-e|definir a data de expiração da conta|set the account expiry date
2|dpkg|-i|instalar um arquivo .deb|install a .deb file
2|dpkg|-r|remover mantendo a configuração|remove but keep configuration
2|dpkg|-P|remover também a configuração|purge including configuration
2|dpkg|-L|listar os arquivos de um pacote instalado|list the files of an installed package
2|dpkg|-S|descobrir qual pacote possui um arquivo|find which package owns a file
2|dpkg|-l|listar os pacotes instalados|list installed packages
2|ss|-t|mostrar sockets TCP|show TCP sockets
2|ss|-u|mostrar sockets UDP|show UDP sockets
2|ss|-l|mostrar apenas sockets em escuta|show only listening sockets
2|ss|-n|não traduzir números em nomes|do not resolve numbers into names
2|ss|-p|mostrar o processo dono do socket|show the owning process
2|du|-s|mostrar somente o total|show only the total
2|du|-h|usar unidades legíveis|use human-readable units
2|du|-a|incluir também os arquivos|include files too
2|du|-c|somar um total geral ao final|add a grand total at the end
3|rsync|-a|modo arquivo, preservando atributos|archive mode, preserving attributes
3|rsync|-n|simular sem alterar nada|dry run without changing anything
3|rsync|-z|compactar durante a transferência|compress during transfer
3|rsync|-v|mostrar detalhes da execução|show verbose details
3|iptables|-A|acrescentar uma regra ao fim da chain|append a rule to a chain
3|iptables|-I|inserir uma regra em uma posição|insert a rule at a position
3|iptables|-D|apagar uma regra|delete a rule
3|iptables|-F|esvaziar todas as regras da chain|flush all rules in a chain
3|iptables|-P|definir a política padrão|set the default policy
3|iptables|-L|listar as regras|list the rules
3|tcpdump|-i|escolher a interface|choose the interface
3|tcpdump|-n|não resolver endereços em nomes|do not resolve addresses to names
3|tcpdump|-w|gravar os pacotes em um arquivo|write packets to a file
3|tcpdump|-r|ler pacotes de um arquivo|read packets from a file
3|tcpdump|-c|parar após um número de pacotes|stop after a number of packets
3|strace|-p|anexar a um processo em execução|attach to a running process
3|strace|-f|seguir os processos filhos|follow child processes
3|strace|-e|filtrar quais chamadas mostrar|filter which calls to show
3|strace|-o|gravar a saída em um arquivo|write output to a file
3|mdadm|--create|criar um array novo|create a new array
3|mdadm|--assemble|montar um array já existente|assemble an existing array
3|mdadm|--detail|mostrar os detalhes de um array|show array details
3|mdadm|--fail|marcar um disco como defeituoso|mark a disk as faulty
3|mdadm|--stop|parar um array|stop an array`;

const F_FILE=`1|/etc/passwd|a lista de contas de usuários locais|the list of local user accounts
1|/etc/shadow|as senhas cifradas e sua validade|hashed passwords and their aging data
1|/etc/group|a lista de grupos|the list of groups
1|/var/log|os registros (logs) do sistema|system log files
1|/etc|os arquivos de configuração do sistema|system configuration files
1|/home|os diretórios pessoais dos usuários comuns|regular users' home directories
1|/root|o diretório pessoal do root|root's home directory
1|/tmp|arquivos temporários de qualquer usuário|temporary files from any user
1|/dev|os arquivos que representam dispositivos|files that represent devices
1|/boot|o kernel, o initramfs e o carregador de boot|the kernel, initramfs and boot loader
1|/proc|informações virtuais de processos e do kernel|virtual information about processes and the kernel
1|/usr/bin|a maioria dos programas dos usuários|most user programs
2|/etc/fstab|as montagens feitas no boot|file systems mounted at boot
2|/etc/hosts|o mapeamento local de nomes e endereços|local name to address mappings
2|/etc/resolv.conf|os servidores DNS consultados|the DNS servers to query
2|/etc/hostname|o nome da máquina|the machine's host name
2|/etc/nsswitch.conf|a ordem das fontes de nomes e contas|the lookup order for names and accounts
2|/etc/profile|as configurações de shell de login para todos|login shell settings for everyone
2|/etc/skel|os arquivos modelo copiados para novos usuários|template files copied to new users
2|/etc/shells|os shells válidos para login|valid login shells
2|/etc/crontab|a tabela de agendamentos do sistema|the system-wide schedule table
2|/etc/sudoers|as regras de quem pode usar sudo|rules for who may use sudo
2|/etc/apt/sources.list|os repositórios do APT|APT repositories
2|/etc/default/grub|as opções usadas para gerar o menu do GRUB|options used to generate the GRUB menu
2|/etc/ld.so.conf|os diretórios de bibliotecas compartilhadas|shared library directories
2|/proc/cpuinfo|os dados do processador|processor information
2|/proc/meminfo|os dados de memória|memory information
2|/proc/mounts|as montagens ativas no momento|currently mounted file systems
2|/proc/interrupts|as interrupções de hardware por CPU|hardware interrupts per CPU
2|/proc/cmdline|os parâmetros passados ao kernel no boot|parameters passed to the kernel at boot
3|/proc/mdstat|o estado dos arrays RAID por software|status of software RAID arrays
3|/etc/sysctl.conf|parâmetros do kernel aplicados no boot|kernel parameters applied at boot
3|/etc/exports|os diretórios exportados por NFS|directories exported over NFS
3|/etc/samba/smb.conf|a configuração dos compartilhamentos Samba|Samba share configuration
3|/etc/postfix/main.cf|a configuração principal do Postfix|the main Postfix configuration
3|/etc/aliases|os apelidos de destinatários de e-mail|mail recipient aliases
3|/etc/ssh/sshd_config|a configuração do servidor SSH|SSH server configuration
3|/etc/pam.d|as regras de autenticação do PAM por serviço|PAM authentication rules per service
3|/etc/modprobe.d|opções e bloqueios de módulos do kernel|kernel module options and blacklists
3|/etc/systemd/system|as units do systemd criadas pelo administrador|systemd units created by the administrator
3|/etc/dhcp/dhcpd.conf|a configuração do servidor DHCP ISC|ISC DHCP server configuration
3|/etc/bind/named.conf|a configuração principal do BIND no Debian|the main BIND configuration on Debian
3|/etc/crypttab|os volumes cifrados abertos no boot|encrypted volumes opened at boot
3|/etc/security/limits.conf|os limites de recursos por usuário|per-user resource limits`;

// nivel|porta|servico
const F_PORT=`1|22|SSH
1|80|HTTP
1|443|HTTPS
1|25|SMTP
1|53|DNS
1|21|FTP (controle / control)
2|23|Telnet
2|110|POP3
2|143|IMAP
2|123|NTP
2|389|LDAP
2|636|LDAPS
2|993|IMAPS
2|995|POP3S
2|161|SNMP
2|514|Syslog
3|3306|MySQL/MariaDB
3|5432|PostgreSQL
3|139|NetBIOS (SMB)
3|445|SMB direto / direct SMB
3|465|SMTPS
3|587|SMTP submission
3|2049|NFS
3|3128|Squid (proxy)
3|1194|OpenVPN
3|67|DHCP (servidor / server)
3|20|FTP (dados / data)
3|119|NNTP`;

// nivel|sinal|numero|PT|EN
const F_SIG=`1|SIGKILL|9|encerrar à força, sem poder ser tratado|force termination, cannot be caught
1|SIGTERM|15|pedir o encerramento normal|request normal termination
1|SIGINT|2|interromper, como no Ctrl+C|interrupt, as with Ctrl+C
2|SIGHUP|1|avisar queda do terminal; muitos daemons recarregam|signal terminal hang-up; many daemons reload
2|SIGQUIT|3|sair gerando despejo de memória|quit with a core dump
2|SIGSTOP|19|pausar o processo sem poder ser tratado|pause the process, cannot be caught
2|SIGCONT|18|continuar um processo pausado|resume a paused process
2|SIGTSTP|20|suspender pelo terminal, como no Ctrl+Z|suspend from the terminal, as with Ctrl+Z
3|SIGSEGV|11|acesso inválido à memória|invalid memory access
3|SIGUSR1|10|sinal livre definido pelo programa|user-defined signal
3|SIGPIPE|13|escrita em pipe sem leitor|write to a pipe with no reader
3|SIGCHLD|17|um processo filho mudou de estado|a child process changed state`;
if(typeof module!=='undefined')module.exports={F_CMD,F_OPT,F_FILE,F_PORT,F_SIG};
