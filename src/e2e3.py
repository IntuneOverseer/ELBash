from playwright.sync_api import sync_playwright
import time,hashlib
R=[]
def chk(n,c,x=''): R.append(c); print('PASS' if c else 'FAIL',n,'' if c else x)
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':1366,'height':768},accept_downloads=True);pg=ctx.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    t=time.time();pg.goto('file:///home/claude/out/ELBash-v0.2.7.html');pg.wait_for_function('window.__elb&&__elb.ready()',timeout=120000);print('boot s',round(time.time()-t,1));pg.wait_for_timeout(1500)
    txt=lambda:pg.evaluate("(()=>{const b=__elb.term.buffer.active;return [...Array(b.length)].map((_,i)=>b.getLine(i).translateToString(true)).join('\\n').trimEnd()})()")
    def run(c,w=2600): pg.keyboard.type(c);pg.keyboard.press('Enter');pg.wait_for_timeout(w)
    def sug(): return pg.eval_on_selector_all('#sug .cmd','e=>e.map(x=>x.textContent)') if pg.is_visible('#sug') else []
    def case(c,exp,w=2600):
        run(c,w);s=sug();chk(f'{c!r} -> {exp}',(exp in s) if exp else not s,s)
    pg.click('#lang [data-lg=en]');pg.wait_for_timeout(1500);run('clear');run('ls /nada',3000);chk('EN sistema','No such file or directory' in txt(),txt()[-200:])
    pg.click('#lang [data-lg=pt]');pg.wait_for_timeout(1500);run('clear');run('ls /nada',3000);chk('troca p/ PT no primeiro comando','Arquivo ou diretório inexistente' in txt(),txt()[-200:])
    run('clear');run('cd /x',2500);chk('builtin do bash em PT','Arquivo ou diretório inexistente' in txt(),txt()[-200:])
    pg.click('#lang [data-lg=en]');pg.wait_for_timeout(1500);chk('oferece exec bash','exec bash' in sug(),sug());run('cd /tmp',2000);run('clear');pg.click('#lang [data-lg=pt]');pg.wait_for_timeout(800);pg.click('#lang [data-lg=en]');pg.wait_for_timeout(1200);pg.click('#sug .cmd');pg.wait_for_timeout(700);pg.keyboard.press('Enter');pg.wait_for_timeout(3000);run('clear');run('cd /x',2500);chk('exec bash manteve a pasta',':/tmp$' in txt(),txt()[-200:]);chk('builtin volta ao EN','No such file or directory' in txt() and 'inexistente' not in txt(),txt()[-200:])
    run('cd ~',1500);run('sudo su',2500);run('aluno',2500);run('clear');run('ls /nada',3000);chk('root EN','No such file or directory' in txt(),txt()[-200:])
    pg.click('#lang [data-lg=pt]');pg.wait_for_timeout(1500);run('clear');run('nada',3000);chk('root troca p/ PT','comando não encontrado' in txt(),txt()[-200:])
    run('clear');t0=time.time();run('man ls',1000);pg.wait_for_function("(()=>{const b=__elb.term.buffer.active;return [...Array(b.length)].some((_,i)=>b.getLine(i).translateToString(true).includes('LS(1)'))})()",timeout=90000);print('man ls s',round(time.time()-t0,1));chk('man abre',True);pg.keyboard.type('q');pg.wait_for_timeout(2500);run('exit',2000)
    run('clear');run('echo um dois',2000);run('echo [$_] rc=$?',2500);chk('$_ e $? intactos','[dois] rc=0' in txt(),txt()[-120:])
    run('clear');run('set -x',2000);run('true',2500);chk('set -x sem gancho','_elb_lang' not in txt(),txt()[-300:]);run('set +x',2500);run('clear')
    case('ipconfig','ip a',3000)
    pg.screenshot(path='shots/sug.png')
    pg.click('#sug .cmd');pg.wait_for_timeout(800);chk('botao escreve sem executar',txt().split('\n')[-1].endswith('$ ip a'),txt()[-80:]);pg.keyboard.press('Enter');pg.wait_for_timeout(2500);chk('ip a rodou e limpou faixa','inet 127.0.0.1' in txt() and not sug())
    case('gerp root /etc/passwd','grep root /etc/passwd',3500)
    case('cat /nada','ls -la');case('pwd',None);case('touch /etc/x','sudo touch /etc/x');case('echo oi > /etc/x','echo oi | sudo tee /etc/x')
    case('mkdir a/b/c','mkdir -p a/b/c');case('mkdir pasta',None);case('cp pasta outra','cp -r pasta outra');case('ls --naoexiste','man ls');case('grep zzz /etc/passwd',None);case('cat /etc/shadow','sudo cat /etc/shadow')
    run('clear');pg.click('#lang [data-lg=en]');pg.wait_for_timeout(1500)
    case('ipconfig','ip a',3000);chk('dica EN no terminal','tip> Use: ip a' in txt(),txt()[-200:]);chk('faixa EN','Try this command' in pg.inner_text('#sug'))
    case('gerp x','grep x',3500);chk('did you mean','did you mean' in txt())
    run('ajuda',4000);chk('ajuda EN','ELBash - essential commands' in txt(),txt()[-200:])
    run('clear');pg.click('#lang [data-lg=pt]');pg.wait_for_timeout(1500);pg.click('#b-help');pg.wait_for_timeout(5000);chk('botao ajuda como aluno','comandos essenciais' in txt() and 'Atalhos do terminal' in txt(),txt()[-300:])
    run('sudo su',2500);run('aluno',2500);run('clear');pg.click('#b-help');pg.wait_for_timeout(5000);t_=txt();chk('botao ajuda como root','root@elbash' in t_ and 'comandos essenciais' in t_ and 'not found' not in t_,t_[-300:]);pg.screenshot(path='shots/ajuda-root.png')
    run('clear');run('ajuda rede',4000);chk('ajuda rede como root','ip a' in txt() and 'ss -tulpn' in txt());run('clear');run('help-me',4000);chk('help-me como root','comandos essenciais' in txt());run('exit',2000);run('clear');pg.click('#lang [data-lg=en]');pg.wait_for_timeout(1500)
    pg.screenshot(path='shots/en-term.png')
    for v,word in [('miss','Missions'),('quiz','Questions'),('exam','Mock exam'),('cmds','Essential commands'),('dist','Distributions'),('lib','Library'),('rank','Ranking'),('theme','Themes')]:
        pg.click(f'nav [data-v={v}]');pg.wait_for_timeout(700);s=pg.inner_text(f'#s-{v}');chk('EN '+v,word in s,s[:100]);pg.screenshot(path=f'shots/en-{v}.png')
        bad=[w for w in ['Começar','Questão','Licença','Jogador','questões','Simulado','Voltar'] if w in s];chk('sem PT em '+v,not bad,bad)
    chk('sem emoji',pg.evaluate("!/\\p{Extended_Pictographic}/u.test(document.body.innerText.replace(/[↗©]/g,''))"))
    # pergunta mantem a mesma ao trocar idioma
    pg.click('nav [data-v=quiz]');pg.click('[data-mode=e]');en=pg.inner_text('#qbox p b');pg.click('#lang [data-lg=pt]');pt=pg.inner_text('#qbox p b');pg.click('#lang [data-lg=en]');chk('pergunta persiste no idioma',pg.inner_text('#qbox p b')==en and pt!=None,(en,pt))
    for i in range(30): pg.click('#qbox .opt >> nth=0');pg.click('#qn')
    # simulado deterministico
    pg.click('nav [data-v=exam]');pg.fill('#exn2','17');pg.click('[data-e="2"]');a=pg.inner_text('#s-exam p b');pg.click('#ec');pg.fill('#exn2','17');pg.click('[data-e="2"]');chk('simulado 17 repete igual',pg.inner_text('#s-exam p b')==a)
    for i in range(60): pg.click('#s-exam .opt >> nth=0');pg.click('#en')
    pg.click('#ef');r=pg.inner_text('#s-exam h1');chk('resultado',r.startswith('Mock exam result 17'),r);pg.click('#eb')
    # comandos
    pg.click('nav [data-v=cmds]');pg.fill('#cq','network');n=pg.locator('#clist tr').count();chk('busca rede',n>5,n);pg.fill('#cq','')
    print('linhas',pg.locator('#clist tr').count(),'fora do lab:',pg.eval_on_selector_all('#clist tr','e=>e.filter(x=>x.querySelector(".tag")).map(x=>x.querySelector("code").textContent)'))
    pg.click('#clist [data-c="ls -la"]');pg.wait_for_timeout(800);chk('comando vai ao terminal',txt().split('\n')[-1].endswith('$ ls -la'),txt()[-60:]);pg.keyboard.press('Control+C')
    # biblioteca
    pg.click('nav [data-v=lib]')
    names=pg.eval_on_selector_all('[data-down]','e=>e.map(x=>x.dataset.down)');ok=0
    for k,nm in enumerate(names):
        if k==8: pg.reload();pg.wait_for_function('window.__elb',timeout=120000);pg.click('nav [data-v=lib]')
        with pg.expect_download() as d: pg.click(f'[data-down="{nm}"]')
        ok+=hashlib.sha256(open(d.value.path(),'rb').read()).digest()==hashlib.sha256(open(f'out/apostilas/{nm}.pdf','rb').read()).digest()
    chk('11 downloads identicos',ok==len(names)==11,(ok,len(names)))
    with ctx.expect_page() as np: pg.click('[data-open="Guia-Foca-iniciante"]')
    chk('abrir PDF em nova aba',np.value is not None);np.value.close()
    pg.click('#lang [data-lg=pt]')
    pg.click('nav [data-v=term]');pg.wait_for_function('__elb.ready()',timeout=120000);pg.wait_for_timeout(800)
    for th in ['neon','matrix','anime','ermo','retro']:
        pg.click('nav [data-v=theme]');pg.click(f'[data-th={th}]');pg.click('nav [data-v=term]');pg.wait_for_timeout(900);run('ipconfig',3000);pg.screenshot(path=f'shots/v2-{th}.png')
        chk('tema '+th+' sugere','ip a' in sug(),sug())
        pg.click('nav [data-v=cmds]');pg.wait_for_timeout(500);pg.screenshot(path=f'shots/v2-{th}-cmds.png')
    pg.click('nav [data-v=theme]');pg.click('[data-th=neon]')
    pg.click('#b-reboot') if pg.is_visible('#b-reboot') else (pg.click('nav [data-v=term]'),pg.click('#b-reboot'))
    pg.wait_for_function('__elb.ready()',timeout=120000);chk('reinicia',True)
    pg.set_viewport_size({'width':390,'height':780});pg.click('nav [data-v=term]');pg.wait_for_timeout(1500)
    for v in ['lib','cmds','exam','term']: pg.click(f'nav [data-v={v}]');pg.wait_for_timeout(500);pg.screenshot(path=f'shots/v2-mob-{v}.png');chk('mobile sem rolagem lateral '+v,pg.evaluate('document.documentElement.scrollWidth<=390'),pg.evaluate('[document.documentElement.scrollWidth,document.querySelector("main").scrollWidth]'));run('gerp',3500);pg.screenshot(path='shots/v2-mob.png');pg.click('nav [data-v=quiz]');pg.screenshot(path='shots/v2-mob-quiz.png')
    chk('sem erros JS',not errs,errs);print(sum(R),'/',len(R));b.close()
