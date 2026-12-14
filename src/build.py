import base64,re
def rd(p): return open(p,encoding='utf-8').read()
h=rd('src/app.html')
B='/home/claude/'
assets={'wasm':'v86/package/build/v86.wasm','bios':'dl/seabios.bin','vga':'dl/vgabios.bin','kernel':'dl/bzImage','initrd':'dl/initramfs.gz'}
a=''.join(f'<script type="application/octet-stream" id="a-{k}">{base64.b64encode(open(B+v,"rb").read()).decode()}</script>\n' for k,v in assets.items())
for i,f in [('lic-elbash','LICENSE'),('lic-third','THIRD-PARTY.md')]:
    a+=f'<script type="text/plain" id="{i}">'+rd('pub/repo/'+f).replace('</script','<\\/script')+'</script>\n'
a+='<script type="text/plain" id="d-q">\n'+rd('src/questions.txt')+'</script>\n'
a+='<script type="text/plain" id="d-qe">\n'+rd('src/questions_en.txt')+'</script>\n'
import os,glob,json,shlex
for f in sorted(glob.glob(B+'out/apostilas/*.pdf')):
    a+=f'<script type="application/octet-stream" id="pdf-{os.path.basename(f)[:-4]}">{base64.b64encode(open(f,"rb").read()).decode()}</script>\n'
# comandos que existem no laboratorio
have=set()
for d in ['bin','sbin','usr/bin','usr/sbin']: have.update(os.listdir(B+'img/'+d))
a+='<script>window.ELB_HAVE='+json.dumps(sorted(have))+'</script>\n'
js=lambda p: re.sub(r'\n//# sourceMappingURL=.*','',rd(p)).replace('</script','<\\/script')
h=h.replace('/*XTERMCSS*/',rd('npm/xterm-xterm-6.0.0/package/css/xterm.css'))
h=h.replace('<!--ASSETS-->',a)
for k,p in [('XTERM','npm/xterm-xterm-6.0.0/package/lib/xterm.js'),('FIT','npm/xterm-addon-fit-0.11.0/package/lib/addon-fit.js'),('V86','v86/package/build/libv86.js'),('DATA','src/data.js'),('FACTS','src/facts.js'),('GEN','src/gen.js'),('I18N','src/i18n.js'),('CHEATS','src/cheats.js'),('APP','src/app.js')]:
    h=h.replace('/*'+k+'*/',js(p),1)
ff=''
for fam,file,w in [('Ubuntu','Ubuntu-R',400),('Ubuntu','Ubuntu-B',700),('Ubuntu Mono','UbuntuMono-R',400),('Ubuntu Mono','UbuntuMono-B',700)]:
    ff+="@font-face{font-family:'%s';font-weight:%d;src:url(data:font/ttf;base64,%s) format('truetype')}\n"%(fam,w,base64.b64encode(open(B+'src/fonts/'+file+'.ttf','rb').read()).decode())
assert '/*UFONT*/' in h
h=h.replace('/*UFONT*/',ff)
lic=open(B+'src/fonts/LICENCA-fonte-Ubuntu.txt',encoding='utf-8').read()
h=h.replace('</body>','<script type="text/plain" id="licenca-fonte-ubuntu">\n'+lic.replace('</script','<\\/script')+'\n</script>\n</body>') if '</body>' in h else h+'<script type="text/plain" id="licenca-fonte-ubuntu">\n'+lic+'\n</script>\n'
open('out/ELBash-v0.2.7.html','w',encoding='utf-8').write(h)
