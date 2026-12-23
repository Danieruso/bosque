const $app=document.getElementById('app');
let h=null,p=0;
const ler=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const gravar=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let mudo=ler('mudo')==='1'; if(ler('noite')==='1') document.body.classList.add('noite');

const el=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
const c=(x,y,r,f)=>el(x,y,r,r,f);
const tri=(pts,f)=>`<polygon points="${pts}" fill="${f}" stroke="${f}" stroke-width="5" stroke-linejoin="round"/>`;
const olhos=(y,d=11)=>c(-d,y,3.5,'#222')+c(d,y,3.5,'#222');
const orelhas=(cor,a=-55)=>tri(`-28,-25 -24,${a} -6,-34`,cor)+tri(`28,-25 24,${a} 6,-34`,cor);
const bicho=(cor,extra)=>el(0,18,28,25,cor)+c(0,-14,27,cor)+extra;
const F={
 porco:()=>orelhas('#e98fa0')+bicho('#f6adb9',olhos(-20)+el(0,-6,13,9,'#e98fa0')+c(-5,-6,2.5,'#8a3d4c')+c(5,-6,2.5,'#8a3d4c')),
 lobo:()=>orelhas('#6d7480',-62)+bicho('#858d9a',el(0,-4,15,12,'#d9dce1')+olhos(-21)+el(0,-10,7,5,'#222')),
 menina:()=>tri('0,-48 -34,40 34,40','#d8433b')+c(0,-18,28,'#d8433b')+c(0,-12,19,'#f3c9a0')+olhos(-14,7)+`<path d="M-7-3Q0 4 7-3" stroke="#933" stroke-width="3" fill="none"/>`,
 vovo:()=>tri('0,-10 -32,40 32,40','#8a6bb0')+c(0,-32,13,'#ddd')+c(0,-14,21,'#f3c9a0')+el(0,-30,20,9,'#ddd')+olhos(-14,8)+`<path d="M-15-14h14m2 0h14" stroke="#555" stroke-width="1.5"/>`,
 burro:()=>el(-14,-48,7,22,'#9a8d84')+el(14,-48,7,22,'#9a8d84')+bicho('#a99c92',el(0,-1,17,13,'#e3d8cc')+olhos(-22)+c(-6,0,2.5,'#444')+c(6,0,2.5,'#444')),
 cachorro:()=>bicho('#c98f55',el(-27,-10,10,21,'#8a5a30')+el(27,-10,10,21,'#8a5a30')+olhos(-19)+el(0,-7,7,5,'#222')),
 gato:()=>orelhas('#e8923c',-52)+bicho('#f0a24f',olhos(-18)+tri('-4,-9 4,-9 0,-4','#a0485a')+`<path d="M-8-4-32-8M-8 0-30 5M8-4 32-8M8 0 30 5" stroke="#5a3a1a" stroke-width="1.5"/>`),
 galo:()=>c(-9,-42,8,'#d8433b')+c(3,-46,9,'#d8433b')+bicho('#f7efe0',olhos(-19,9)+tri('-7,-11 7,-11 0,4','#eda720')),
 cesta:()=>`<path d="M-24 0Q0-44 24 0" stroke="#8a5a2b" stroke-width="6" fill="none"/>`+c(-10,-2,10,'#e8b766')+c(9,-4,11,'#d99d4b')+tri('-28,0 28,0 20,26 -20,26','#a86f36'),
 cama:()=>`<rect x="-80" y="-40" width="18" height="90" rx="8" fill="#8a5a2b"/><rect x="-66" y="-2" width="140" height="42" rx="12" fill="#7fa7c9"/>`+el(-35,-4,28,13,'#fff'),
 casa:m=>{const cor={palha:'#e5c65c',madeira:'#b07a45',tijolo:'#bd5a43'}[m];
  return `<rect x="-48" y="-30" width="96" height="78" rx="6" fill="${cor}"/>`+tri('-60,-28 0,-82 60,-28',m==='palha'?'#c7a43a':'#7b3f30')+
  `<path d="${m==='tijolo'?'M-48-10H48M-48 10H48M-48 30H48':m==='madeira'?'M-32-30V48M32-30V48':'M-34-20v60M-22-24v56M28-22v62M40-18v50'}" stroke="#0003" stroke-width="3"/><rect x="-14" y="8" width="28" height="40" rx="12" fill="#5a3823"/>`;}
};
function cena({f,e}){
 let s='';
 if(f==='sala') s=`<rect width="400" height="260" fill="#f4d9b0"/><rect y="200" width="400" height="60" fill="#b9845a"/><rect x="35" y="35" width="80" height="70" rx="8" fill="#bfe3f2" stroke="#8a5a2b" stroke-width="7"/>`;
 else{const n=f==='noite';
  s=`<rect width="400" height="260" fill="${n?'#283a66':'#bfe3f2'}"/>`+c(345,45,26,n?'#f5efc4':'#ffd34e');
  if(n) s+=c(357,38,22,'#283a66')+[[40,30],[110,60],[180,25],[260,55],[70,95]].map(q=>c(q[0],q[1],2.5,'#fff')).join('');
  else s+=el(90,50,40,17,'#fff')+el(120,42,28,18,'#fff');
  if(f==='floresta') s+=[25,95,175,305,375].map((x,i)=>`<rect x="${x-9}" y="110" width="18" height="100" fill="#8a5a2b"/>`+c(x,95+i%2*20,48,i%2?'#4f9462':'#3f7a52')).join('');
  s+=el(200,285,300,88,n?'#35553f':'#8fc46c');
 }
 return `<svg viewBox="0 0 400 260" aria-hidden="true">${s}${e.map(([n,x,y,z=1,m])=>`<g transform="translate(${x} ${y}) scale(${z})">${F[n](m)}</g>`).join('')}</svg>`;
}
const noiteBtn=()=>`<button class="pq" data-acao="noite">${document.body.classList.contains('noite')?'☀️ Dia':'🌙 Noite'}</button>`;
function inicio(){
 h=null; Som.pararAmbiente();
 $app.innerHTML=`<div class="barra"><span></span>${noiteBtn()}</div><h1>O Bosque da Eloisa</h1>`+
  HISTORIAS.map((x,i)=>`<button class="capa" data-historia="${i}">${cena(x.capa)}<div>${x.titulo}</div></button>`).join('')+'<a href="sons/CREDITOS.txt" style="color:inherit;text-align:center;font-size:13px">Créditos dos sons</a>';
 scrollTo(0,0);
}
function pagina(){
 const H=HISTORIAS[h],pg=H.paginas[p];
 const texto=pg.t.replace(/\[([^|\]]+)\|([^\]]+)\]/g,'<button class="som" data-som="$2">🔊 $1</button>');
 $app.innerHTML=`<div class="barra"><button class="pq" data-acao="inicio">🏠 Início</button><button class="pq" data-acao="mudo">${mudo?'🔇 Fundo desligado':'🎵 Fundo ligado'}</button>${noiteBtn()}</div>${cena(pg.c)}<p class="texto">${texto}</p>
 <div class="nav"><button class="seta" data-acao="voltar" aria-label="Página anterior" ${p?'':'disabled'}>‹</button><span>${p+1} de ${H.paginas.length}</span><button class="seta" data-acao="${p<H.paginas.length-1?'avancar':'inicio'}" aria-label="Próxima">${p<H.paginas.length-1?'›':'✓'}</button></div>`;
 scrollTo(0,0);
 if(mudo) Som.pararAmbiente(); else Som.ambiente(pg.a);
}
function virar(d){const n=p+d;if(h!==null&&n>=0&&n<HISTORIAS[h].paginas.length){p=n;pagina();}}
$app.addEventListener('click',ev=>{
 const b=ev.target.closest('button'); if(!b) return; Som.ligar();
 const {historia,som,acao}=b.dataset;
 if(historia){h=+historia;p=0;pagina();}
 else if(som){Som.tocar(som);b.classList.add('toca');setTimeout(()=>b.classList.remove('toca'),300);}
 else if(acao==='inicio') inicio();
 else if(acao==='avancar') virar(1);
 else if(acao==='voltar') virar(-1);
 else if(acao==='mudo'){mudo=!mudo;gravar('mudo',mudo?'1':'0');pagina();}
 else if(acao==='noite'){const n=document.body.classList.toggle('noite');gravar('noite',n?'1':'0');h===null?inicio():pagina();}
});
let x0=null,y0;
addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)virar(dx<0?1:-1)},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)Som.pararAmbiente();else if(h!==null&&!mudo)Som.ambiente(HISTORIAS[h].paginas[p].a)});
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
inicio();
