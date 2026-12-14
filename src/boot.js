const fs=require('fs');const M=require('/home/claude/v86/package/build/libv86.js');const V86=typeof M==='function'?M:(M.V86||M.default||M.V86Starter||global.V86);
const D='/home/claude/dl/';const ab=f=>{const b=fs.readFileSync(D+f);return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)};
import('/home/claude/v86/package/build/libv86.mjs').then(({V86})=>{
const t0=Date.now();
const e=new V86({wasm_path:'/home/claude/v86/package/build/v86.wasm',memory_size:256<<20,vga_memory_size:2<<20,
 bios:{buffer:ab('seabios.bin')},vga_bios:{buffer:ab('vgabios.bin')},bzimage:{buffer:ab('bzImage')},initrd:{buffer:ab('initramfs.gz')},
 cmdline:'console=ttyS0 quiet tsc=reliable mitigations=off random.trust_cpu=on rdinit=/init',uart1:true,autostart:true,disable_keyboard:true,disable_mouse:true,disable_speaker:true});
let o='',c='';e.add_listener('serial0-output-byte',b=>{o+=String.fromCharCode(b)});e.add_listener('serial1-output-byte',b=>{c+=String.fromCharCode(b)});
const wait=(f,s=90)=>new Promise((r,j)=>{const i=setInterval(()=>{if(f()){clearInterval(i);r()}},100);setTimeout(()=>{clearInterval(i);j(new Error('timeout: '+o.slice(-1500)))},s*1000)});
(async()=>{await wait(()=>o.includes('aluno@elbash')&&c.includes('@@READY'));console.log('BOOT s',(Date.now()-t0)/1000);
 const cmds=process.argv.slice(2).length?process.argv.slice(2):['id; uname -a; ls -la','gerp x; sl; whoami','man ls | head -12','echo aluno | sudo -S whoami; chmod 000 /tmp/x 2>&1; touch a; chmod 640 a; ls -l a; ip a; ps aux | head; tree; free -m'];
 for(const k of cmds){o='';e.serial0_send(k+'; echo "<<fim>>"\n');await wait(()=>/<<fim>>\r?\n/.test(o),60);console.log(o)}
 process.exit(0)})().catch(x=>{console.log(x.message);process.exit(1)});
});
