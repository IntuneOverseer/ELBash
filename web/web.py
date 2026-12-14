# Gera a copia para o GitHub Pages: o HTML da Release + aviso de carregamento.
import sys, os
src, dst = sys.argv[1], sys.argv[2]
h = open(src, 'rb').read()
body = b'<body data-t="neon">'
assert h.count(body) == 1, 'marcador <body> nao encontrado'
aviso = ('<div id="netload" role="status" style="position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;'
 'align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center;background:#0b0f19;color:#e8eefc;'
 'font:16px/1.5 system-ui,Segoe UI,sans-serif"><b style="font-size:28px">ELBash</b>'
 '<span>Carregando o laboratório Linux… são cerca de 60 MB, espere sem fechar a página.</span>'
 '<span style="color:#aab6d3">Loading the Linux lab… about 60 MB, please keep this page open.</span></div>').encode('utf-8')
h = h.replace(body, body + aviso, 1) + b'\n<script>document.getElementById("netload").remove()</script>\n'
os.makedirs(os.path.dirname(dst) or '.', exist_ok=True)
open(dst, 'wb').write(h)
