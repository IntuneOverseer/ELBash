import re,os,glob,sys
from playwright.sync_api import sync_playwright
R='/home/claude/docs/x/';O='/home/claude/out/apostilas/'
def combine(d,title):
    idx=open(d+'/index.html',errors='replace').read()
    order=[]
    for h in re.findall(r'(?i)href=["\']?([^"\'#:> ]+\.html)',idx):
        if h!='index.html' and h not in order and os.path.exists(os.path.join(d,h)): order.append(h)
    parts=[]; css=''
    for i,f in enumerate(['index.html']+order):
        raw=open(os.path.join(d,f),'rb').read()
        enc='utf-8'
        m=re.search(rb'charset=["\']?([\w-]+)',raw)
        if m: enc=m.group(1).decode()
        t=raw.decode(enc,'replace')
        if i==0: css=''.join(re.findall(r'<link[^>]+stylesheet[^>]*>|<style.*?</style>',t,re.S))
        b=re.search(r'<body[^>]*>(.*)</body>',t,re.S|re.I)
        body=b.group(1) if b else t
        body=re.sub(r'<(script|nav)\b.*?</\1>','',body,flags=re.S)
        body=re.sub(r'<(ul|div|table)[^>]*class="(docnav|navheader|navfooter)[^"]*".*?</\1>','',body,flags=re.S)
        parts.append('<section style="break-before:page">'+body+'</section>')
    p=d+'/_all.html'
    open(p,'w').write(f'<!doctype html><meta charset="utf-8"><title>{title}</title>{css}<style>body{{font-family:sans-serif;background:#fff;color:#000;margin:0}}pre{{white-space:pre-wrap}}img{{max-width:100%}}.banner,#banner,#title-bar{{display:none}}</style>'+''.join(parts))
    return p,len(order)
jobs=[]
if len(sys.argv)>1:
    pass
F=R+'focalinux-html/usr/share/doc/focalinux/html'
for root,_,files in os.walk(F):
    if 'index.html' in files:
        n=os.path.relpath(root,F).replace('/','-').replace('.','geral')
        jobs.append((root,'Guia-Foca-'+n))
H=R+'debian-handbook/usr/share/doc/debian-handbook/html/'
jobs+=[(H+'pt-BR','Manual-do-Administrador-Debian-PT'),(H+'en-US','Debian-Administrators-Handbook-EN'),
 (R+'abs-guide/usr/share/doc/abs-guide/html','Advanced-Bash-Scripting-Guide-EN')]
for root,_,files in os.walk(R+'harden-doc/usr/share/doc/harden-doc/html'):
    if 'index.html' in files and ('pt' in root or 'en' in os.path.basename(root)): jobs.append((root,'Seguranca-Debian-'+os.path.basename(root)))
with sync_playwright() as pw:
    br=pw.chromium.launch(); pg=br.new_context(java_script_enabled=False).new_page()
    for d,n in [j for j in jobs if len(sys.argv)<2 or sys.argv[1] in j[1]]:
        p,c=combine(d,n)
        pg.goto('file://'+p,wait_until='load',timeout=180000)
        pg.pdf(path=O+n+'.pdf',format='A4',margin={'top':'14mm','bottom':'14mm','left':'12mm','right':'12mm'},print_background=False)
        print(n,c,os.path.getsize(O+n+'.pdf')//1024,'KB',flush=True)
