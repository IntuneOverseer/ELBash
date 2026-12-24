# junta cheats_new.txt ao cheats.js (categorias novas entram antes de "Atalhos do terminal")
import re
j=open('cheats.js',encoding='utf8').read()
if "/*NOVAS*/" in j: j=re.sub(r"/\*NOVAS\*/.*?/\*FIMNOVAS\*/\n","",j,flags=re.S)
esc=lambda s:s.replace('\\','\\\\').replace('`','\\`').replace('${','\\${')
cats=[];cur=None
for l in open('cheats_new.txt',encoding='utf8'):
    l=l.rstrip('\n')
    if not l: continue
    if l.startswith('## '):
        pt,en=[x.strip() for x in l[3:].split('|')];cur=[pt,en,[]];cats.append(cur)
    else: cur[2].append(l)
blk="/*NOVAS*/\n"+"".join("['%s','%s',`%s`],\n"%(a,b,esc('\n'.join(r))) for a,b,r in cats)+"/*FIMNOVAS*/\n"
k=j.index("['Atalhos do terminal'")
open('cheats.js','w',encoding='utf8').write(j[:k]+blk+j[k:])
print(len(cats),'categorias,',sum(len(c[2]) for c in cats),'linhas')
