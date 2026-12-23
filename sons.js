// Toca sons/<nome>.mp3 se existir; senão usa um som provisório gerado aqui.
const Som = (() => {
 let ac, ruido, amb = null, ambPedido = 0; const arquivos = {};
 function ligar(){
  if(!ac){ ac = new (window.AudioContext||window.webkitAudioContext)();
   ruido = ac.createBuffer(1, ac.sampleRate*2, ac.sampleRate);
   const d = ruido.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
   try{ navigator.audioSession.type='playback'; }catch(e){} }
  if(ac.state!=='running') ac.resume();
 }
 function carregar(n){
  return arquivos[n] || (arquivos[n] = fetch('sons/'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():null)
   .then(b=>b?new Promise((ok,no)=>ac.decodeAudioData(b,ok,no)):null).catch(()=>null));
 }
 function env(g,t,d,v){ g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(v,t+Math.min(.04,d/3)); g.gain.exponentialRampToValueAtTime(.0001,t+d); }
 function tom(t,d,f1,f2,tipo='sawtooth',v=.25,corte=2500,dest=ac.destination){
  const o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();
  o.type=tipo; o.frequency.setValueAtTime(f1,t); o.frequency.exponentialRampToValueAtTime(f2,t+d);
  f.frequency.value=corte; env(g,t,d,v); o.connect(f).connect(g).connect(dest); o.start(t); o.stop(t+d+.05);
 }
 function chiado(t,d,freq,v=.5,tipo='bandpass',dest=ac.destination){
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
  s.buffer=ruido; s.loop=true; f.type=tipo; f.frequency.value=freq; env(g,t,d,v);
  s.connect(f).connect(g).connect(dest); s.start(t); s.stop(t+d+.05);
 }
 const vezes=(n,p,fn)=>t=>{for(let i=0;i<n;i++)fn(t+i*p,i)};
 const S={
  porco:vezes(2,.3,t=>{tom(t,.2,180,90,'sawtooth',.4,700);chiado(t,.2,500,.3)}),
  palha:vezes(5,.13,t=>chiado(t,.1,4500,.4,'highpass')),
  martelo:vezes(3,.3,t=>{tom(t,.09,300,120,'square',.3);chiado(t,.05,2000)}),
  tijolo:vezes(3,.32,t=>{tom(t,.07,700,400,'square',.2);chiado(t,.04,3500)}),
  uivo:t=>{tom(t,.7,250,620,'triangle',.4);tom(t+.65,1,620,300,'triangle',.4)},
  sopro:t=>chiado(t,1.8,700,1.2),
  queda:t=>{chiado(t,.9,300,1,'lowpass');vezes(5,.11,u=>chiado(u,.12,900))(t)},
  atchim:t=>{tom(t,.3,300,500,'triangle',.3);chiado(t+.35,.35,2500,.8)},
  passos:vezes(5,.35,t=>chiado(t,.1,500,1,'lowpass')),
  passaro:vezes(5,.18,(t,i)=>tom(t,.11,2300+i%2*600,3600,'sine',.2,8000)),
  rosnado:vezes(14,.07,t=>tom(t,.08,95,75,'sawtooth',.35,400)),
  porta:vezes(3,.33,t=>tom(t,.12,180,70,'sine',.8)),
  rangido:t=>tom(t,1,420,900,'sawtooth',.12,1600),
  ronco:vezes(2,1.3,t=>{vezes(10,.06,u=>chiado(u,.07,220,.9,'lowpass'))(t);tom(t+.7,.45,500,800,'sine',.08)}),
  panela:vezes(3,.28,t=>[520,830,1370].forEach(f=>tom(t,.25,f,f,'square',.1,5000))),
  nham:vezes(3,.3,t=>tom(t,.18,260,160,'triangle',.4,900)),
  burro:vezes(2,1,t=>{tom(t,.35,700,800,'sawtooth',.25);tom(t+.4,.5,300,200,'sawtooth',.3,1200)}),
  cachorro:vezes(2,.35,t=>{tom(t,.18,500,220,'sawtooth',.4,1500);chiado(t,.1,1200,.3)}),
  gato:t=>{tom(t,.4,500,900,'sawtooth',.2,2000);tom(t+.38,.55,900,450,'sawtooth',.2,1800)},
  galo:t=>[[.15,600,800],[.15,800,900],[.15,900,1000],[.8,1200,700]].forEach((n,i)=>tom(t+i*.18,n[0],n[1],n[2],'sawtooth',.2,3000)),
  coruja:vezes(2,.6,t=>tom(t,.4,420,360,'sine',.4)),
  moedas:vezes(7,.1,(t,i)=>tom(t,.2,2600+i%3*500,2600+i%3*500,'sine',.15,9000))
 };
 async function tocar(n){
  ligar(); const b=await carregar(n);
  if(b){const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start();}
  else if(S[n]) S[n](ac.currentTime+.02);
 }
 function pararAmbiente(){ ambPedido++; if(amb){amb.parar();amb=null;} }
 async function ambiente(nome){
  if(amb && amb.nome===nome) return;
  pararAmbiente(); ligar(); const meu=ambPedido, b=await carregar('amb-'+nome);
  if(meu!==ambPedido) return;
  const g=ac.createGain(); g.connect(ac.destination); const nos=[]; let timer;
  if(b){ g.gain.value=.3; const s=ac.createBufferSource(); s.buffer=b; s.loop=true; s.connect(g); s.start(); nos.push(s); }
  else {
   const base=(f,v)=>{const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),gn=ac.createGain();s.buffer=ruido;s.loop=true;fl.type='lowpass';fl.frequency.value=f;gn.gain.value=v;s.connect(fl).connect(gn).connect(g);s.start();nos.push(s);return fl};
   const fl=base({vento:600,floresta:900,campo:500,noite:300,casa:200}[nome], nome==='vento'?.25:.05);
   if(nome==='vento'){const l=ac.createOscillator(),a=ac.createGain();l.frequency.value=.18;a.gain.value=350;l.connect(a).connect(fl.frequency);l.start();nos.push(l);}
   const bicho=()=>{const t=ac.currentTime;
    if(nome==='floresta'||nome==='campo') for(let i=0;i<3;i++) tom(t+i*.16,.1,2500+Math.random()*900,3400,'sine',.04,8000,g);
    if(nome==='noite') for(let i=0;i<8;i++) tom(t+i*.07,.04,4300,4300,'sine',.025,9000,g);
   };
   timer=setInterval(bicho, nome==='noite'?1100:2800);
  }
  amb={nome,parar(){clearInterval(timer);nos.forEach(x=>x.stop());g.disconnect();}};
 }
 return {ligar,tocar,ambiente,pararAmbiente};
})();
