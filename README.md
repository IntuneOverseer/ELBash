# ELBash

**Laboratório de Linux em um único arquivo .html · A Linux study lab in a single .html file**  
Desenvolvido por KaLeK · Developed by KaLeK

<p>
<a href="https://intuneoverseer.github.io/ELBash/"><img src="docs/btn-estudar.png" alt="Clique aqui, vamos estudar" height="48"></a>
<a href="https://intuneoverseer.github.io/ELBash/"><img src="docs/btn-study.png" alt="Click here, let's study" height="48"></a>
</p>

**Abrir no navegador / Open in your browser:** https://intuneoverseer.github.io/ELBash/  
Para usar sem internet / For offline use: [baixar o .zip / download the .zip](https://github.com/IntuneOverseer/ELBash/releases/download/v0.3.0/ELBash-v0.3.0.zip)

<p>
<a href="#conheça-o-elbash"><img src="docs/btn-conheca.png" alt="Conheça o ELBash" height="48"></a>
<a href="#meet-elbash"><img src="docs/btn-meet.png" alt="Meet ELBash" height="48"></a>
</p>

![Terminal Linux real no navegador, com dica de comando / Real Linux terminal in the browser](docs/1-terminal.png)

## Conheça o ELBash
Um Linux de verdade dentro do navegador, para treinar comandos e se preparar para o trabalho e para os exames LPI. Sem instalar nada: abre pelo link no navegador, ou baixe para usar sem internet.

### Como surgiu o nome
**E.L.B.** são as iniciais de **Emmett Lathrop Brown**, o Doc Brown de *De Volta para o Futuro*. Somado a **Bash**, o shell do Linux, virou **ELBash**. É só uma homenagem de fã: o projeto não tem ligação com o filme nem com seus donos.

### Comece em 3 passos
1. Clique em **Clique aqui, vamos estudar**. O ELBash abre no navegador (Edge ou Chrome).
2. Na primeira vez são cerca de 60 MB; espere carregar e o Linux ligar.
3. Pratique. Usuário `aluno`, senha do sudo `aluno`.

### O que tem
- Terminal com Linux real (kernel 6.8, bash, Ubuntu 18.04 i386), usando v86
- Painel de comandos ao lado do terminal: busca, automação, configuração, rede e disco; clique para escrever ou Executar
- Dica de comando quando você digita errado
- 300 simulados numerados por nível, com o modo "Simulado real"
- Questões em modo **Desafio** (30, 50, 100, 200 ou quantas quiser, com a nota no final) ou modo **Estudo** (resposta na hora)
- Missões, questões, comandos essenciais e apostilas em PDF
- Temas visuais e troca entre português e inglês

Os simulados são material de estudo, não a prova oficial da LPI.
Limites: sem rede dentro do Linux, sem systemd, e os arquivos criados somem ao recarregar.

## Telas / Screens
**Painel de comandos ao lado do terminal** · *Command panel next to the terminal*
![Painel de comandos / Command panel](docs/6-painel.png)

**Simulados: cada um guarda o seu resultado** · *Mock exams keep their own results*
![Lista de simulados / Mock exam list](docs/2-simulados.png)

**Desafio: nota grande no final, verde no certo e vermelho no erro** · *Challenge: big score at the end, green for right, red for wrong*
![Nota do desafio / Challenge score](docs/3-desafio.png)

**Biblioteca de apostilas em PDF** · *PDF study library*
![Biblioteca / Library](docs/4-biblioteca.png)

**Temas: escolha o seu** · *Themes: pick yours*
![Temas / Themes](docs/5-temas.png)

## Meet ELBash
A real Linux running inside your browser, to practise commands and get ready for work and for the LPI exams. Nothing to install: open the link in your browser, or download it to use offline.

### Where the name comes from
**E.L.B.** stands for **Emmett Lathrop Brown**, Doc Brown from *Back to the Future*. Add **Bash**, the Linux shell, and you get **ELBash**. It is a fan tribute only: the project is not affiliated with the film or its owners.

### Start in 3 steps
1. Click **Click here, let's study**. ELBash opens in your browser (Edge or Chrome).
2. The first load is about 60 MB; wait for the page and for Linux to boot.
3. Practise. User `aluno`, sudo password `aluno`.

### What is inside
- Terminal with a real Linux (kernel 6.8, bash, Ubuntu 18.04 i386), powered by v86
- A command panel next to the terminal: search, automation, configuration, network and disk; click to type it or press Run
- A command tip when you mistype
- 300 numbered mock exams per level, with a "Real exam mode"
- Questions in **Challenge** mode (30, 50, 100, 200 or any number, score at the end) or **Study** mode (answer right away)
- Missions, questions, essential commands and PDF study guides
- Visual themes, Portuguese and English

Mock exams are study material, not the official LPI exam.
Limits: no network inside Linux, no systemd, and files you create are lost on reload.

## Licenca / License
Gratuito para uso pessoal e em empresas; pode alterar e colocar seu logo,
mantendo o nome ELBash e o credito; **nao pode ser vendido**.
Free for personal and company use; **selling is not allowed**; keep the name and
credit. See [LICENSE](LICENSE) and [THIRD-PARTY.md](THIRD-PARTY.md).

## Fontes / Build
O codigo esta em `src/`, a configuracao do kernel em `kernel/`. Os fontes GPL dos
binarios vao anexos na Release (lista em `fontes-gpl.csv`).
O `src/build.py` monta o HTML e espera os componentes prontos (v86, xterm.js,
kernel, initramfs gerado por `src/mkroot.sh` e PDFs); os caminhos estao fixos em
`/home/claude`, ajuste para o seu ambiente. A montagem completa nao foi testada
fora do ambiente original.
