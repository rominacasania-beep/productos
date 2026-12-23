const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const RAIZ=document.body.dataset.raiz||'',QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches;
const plata=n=>n.toFixed(2).replace('.',',').replace(',00','');
const pct=p=>Math.round((1-p.precio/p.antes)*100), // Para mirar los otros momentos, solo desde la compu: index.html?ver=antes | abierta | fin
 VER=location.protocol==='file:'?new URLSearchParams(location.search).get('ver'):null,termino=()=>VER?VER==='fin':Date.now()>FIN,antes=()=>VER?VER==='antes':Date.now()<INICIO;
if(VER)setTimeout(()=>$$('a[href]').forEach(a=>{const h=a.getAttribute('href');if(/^[^:#]+\.html/.test(h))a.setAttribute('href',h.replace('.html','.html?ver='+VER))}));
const UTM=(()=>{const q=[...new URLSearchParams(location.search)].filter(([k])=>/^utm_|^fbclid$/.test(k));return new URLSearchParams(q.some(([k])=>k==='utm_source')?q:[['utm_source','navidad2026'],...q]).toString()})();
const enlace=p=>termino()?p.web:p.imp?p.imp+'&'+UTM:p.hot();
const precio=p=>termino()?`<b>${plata(p.antes)} <small>USD</small></b>`:`<b>${plata(p.precio)} <small>USD</small></b><s>${plata(p.antes)} USD</s><em>−${pct(p)} %</em>`;
function avisar(t){let a=$('#aviso');if(!a){a=document.createElement('div');a.id='aviso';a.setAttribute('role','status');document.body.append(a)}a.textContent=t;a.classList.add('ver');clearTimeout(avisar.t);avisar.t=setTimeout(()=>a.classList.remove('ver'),3200)}
const BOTONES=[];const falta=p=>!antes()&&!termino()&&!LISTO&&!p.imp;
function pintar([a,p]){const c=antes()||falta(p);a.classList.toggle('cerrado',c);if(c){a.removeAttribute('href');a.setAttribute('role','button');a.tabIndex=0;a.setAttribute('aria-disabled','true');a.textContent=falta(p)?'🔒 Muy pronto':'🔒 Se abre el miércoles 23'}
 else{a.href=enlace(p);['role','tabindex','aria-disabled'].forEach(x=>a.removeAttribute(x));a.textContent=termino()?'Comprar a precio normal':'Lo quiero'}}
function comprar(a,p){BOTONES.push([a,p]);pintar([a,p]);a.addEventListener('click',e=>{if(antes()){e.preventDefault();avisar('Todavía no está habilitado. Se abre el miércoles 23 a las 00:00 de Uruguay 🎄')}else if(falta(p)){e.preventDefault();avisar('Este regalo se abre muy pronto 🎁')}else a.href=enlace(p)})}

// Libro: hojas reales que se dan vuelta. En pantallas anchas se abre de a dos.
function libro(el,fotos,{doble=false,solo=true,cada=2600,alCambiar}={}){
 const caras=[];if(doble)for(let i=0;i<fotos.length;i+=2)caras.push([fotos[i],fotos[i+1]]);else fotos.forEach(f=>caras.push([f,null]));
 el.classList.toggle('doble',doble);
 const hs=caras.map(([f,d])=>{const h=document.createElement('div');h.className='hoja';h.innerHTML=`<div class="cara"><img data-f="${f}" alt=""></div><div class="cara dorso${d?'':' lisa'}">${d?`<img data-f="${d}" alt="">`:''}</div>`;el.append(h);return h});
 const N=hs.length,max=doble?N:N-1;let i=0,t,tocado=false,visto=false;
 const cargar=()=>hs.forEach((h,k)=>{if(Math.abs(k-i)<3)$$('img[data-f]',h).forEach(m=>{m.src=RAIZ+m.dataset.f;m.removeAttribute('data-f')})});
 const orden=()=>hs.forEach((h,k)=>{h.style.zIndex=k<i?k+1:N-k;h.style.visibility=!doble&&k<i-1||k>i+2?'hidden':''});
 function ir(n){n=Math.max(0,Math.min(max,n));if(n===i)return;const va=n>i,h=hs[va?i:n];
  if(Math.abs(n-i)>1){i=n;hs.forEach((h,k)=>h.classList.toggle('pasada',k<i));cargar();orden()}
  else{i=n;cargar();orden();h.style.visibility='';h.style.zIndex=N+5;h.classList.add('moviendo');void h.offsetWidth;h.classList.toggle('pasada',va);setTimeout(()=>{h.classList.remove('moviendo');orden()},QUIETO?20:1020)}
  el.classList.toggle('cerrado',i===0);avisa()}
 function avisa(){alCambiar&&alCambiar(doble?Math.min(i*2+(i<N?1:0),fotos.length):i+1,i,max)}
 const mover=d=>{tocado=true;clearInterval(t);ir(i+d)};
 let x=null;el.onpointerdown=e=>{x=e.clientX};el.onpointerup=e=>{if(x===null)return;const d=e.clientX-x;x=null;if(Math.abs(d)>28)mover(d<0?1:-1);else{const r=el.getBoundingClientRect();mover(doble?(e.clientX<r.left?-1:1):(e.clientX<r.left+r.width*.3?-1:1))}};el.onpointercancel=()=>x=null;
 cargar();orden();el.classList.add('cerrado');avisa();
 if(solo&&!QUIETO)new IntersectionObserver(([e])=>{visto=e.isIntersecting;clearInterval(t);if(visto&&!tocado)t=setInterval(()=>{if(!document.hidden)ir(i>=max?0:i+1)},cada)},{threshold:.6}).observe(el);
 return{mover,ir,get i(){return i}}}
// La app en movimiento: video de la app real, se pausa fuera de pantalla
const fono=p=>`<div class="fono"><video poster="${RAIZ+p.app.v}.webp" src="${RAIZ+p.app.v}.mp4" muted loop playsinline preload="none" aria-label="Recorrido por la app: ${p.n}"></video></div>`;
const mirar=e=>$$('video',e).forEach(v=>{v.muted=true;if(QUIETO){v.controls=true;return}new IntersectionObserver(([x])=>x.isIntersecting?v.play().catch(()=>{v.controls=true}):v.pause(),{threshold:.2}).observe(v)});
const dos=n=>String(n).padStart(2,'0');
const tapa=(p,k)=>p.nuevo&&!k?`img/${p.s}-portada.webp`:`img/l/${p.s}-${dos(k)}-tapa.webp`;
const hojasDe=(p,k)=>Array.from({length:LIBROS[p.s][k-1].h},(_,i)=>`img/l/${p.s}-${dos(k)}-${dos(i+1)}.webp`);
const ancho=()=>innerWidth>=900;
// Un libro con sus flechas. Los apaisados se abren de a una hoja.
function conFlechas(caja,p,k,op={}){const b=LIBROS[p.s][k-1],el=$('.libro',caja),nav=$('.pasar',caja),[ant,sig]=$$('button',nav),num=$('span',nav);el.innerHTML='';el.className='libro'+(b.r>1?' ap':'');el.style.aspectRatio=b.r;
 const doble=ancho()&&b.r<1&&b.h>2;
 const L=libro(el,hojasDe(p,k),{doble,cada:2500,...op,alCambiar:(n,i,m)=>{num.textContent=`${n} de ${b.h}`;ant.disabled=i===0;sig.textContent=i>=m?'↺':'›';sig.setAttribute('aria-label',i>=m?'Volver a la tapa':'Hoja siguiente')}});
 nav.hidden=b.h<2;ant.onclick=()=>L.mover(-1);sig.onclick=()=>sig.textContent==='↺'?L.ir(0):L.mover(1);return L}
const FLE='<div class="pasar"><button aria-label="Hoja anterior">‹</button><span></span><button aria-label="Hoja siguiente">›</button></div>';
function biblioteca(p){const ls=LIBROS[p.s],est=$('#estante'),bib=$('#bib');est.style.setProperty('--cd',ls.length>12?7:ls.length>8?5:ls.length>4?4:3);
 est.innerHTML=ls.map((b,k)=>`<a href="#l${k+1}" title="${b.t}" aria-label="Ver por dentro: ${b.t}" style="--n:${k}"><img src="${RAIZ+tapa(p,k+1)}" alt=""></a>`).join('');
 bib.innerHTML=ls.map((b,k)=>`<article class="tomo${b.r>1?' ancho':''}" id="l${k+1}"><div class="ver"><div class="libro" style="aspect-ratio:${b.r}"></div>${FLE}</div><div class="fic"><small>${p.s==='girls'?'Para imprimir':`Libro ${k+1} de ${ls.length}`}${b.n?` · ${b.n} páginas`:''}</small><h3>${b.t}</h3><p>${b.q}</p><h4>Adentro vas a encontrar</h4><ul>${b.a.map(x=>`<li>${x}</li>`).join('')}</ul>${b.n>b.h?`<p class="mues">Acá te muestro ${b.h} de sus ${b.n} páginas.</p>`:''}<button class="btn c" data-k="${k+1}">Ver las hojas en grande</button></div></article>`).join('');
 // cada libro se arma recién cuando se acerca a la pantalla
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.L=conFlechas(e.target,p,+e.target.id.slice(1))}}),{rootMargin:'500px 0px'});$$('.tomo').forEach(t=>io.observe(t));
 const d=document.createElement('dialog');d.className='lupa';d.innerHTML=`<button class="cerrar" aria-label="Cerrar">✕</button><p></p><div class="libro"></div>${FLE}`;document.body.append(d);let G;
 $$('.fic .btn').forEach(x=>x.onclick=()=>{const k=+x.dataset.k,b=ls[k-1];$('p',d).textContent=b.t;d.style.setProperty('--r',b.r);d.showModal();G=conFlechas(d,p,k,{solo:false})});
 $('.cerrar',d).onclick=()=>d.close();d.addEventListener('close',()=>{$('.libro',d).innerHTML='';G=null});d.onclick=e=>{if(e.target===d)d.close()};
 addEventListener('keydown',e=>{if(G&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();G.mover(e.key==='ArrowRight'?1:-1)}})}

// Cuenta regresiva
let cerrada=antes();const estaba=!termino();(function tic(){const c=antes();if(cerrada&&!c){BOTONES.forEach(pintar);festejar(innerWidth/2,innerHeight/2,160)}cerrada=c;document.body.classList.toggle('antes',c);$$('.cierra').forEach(x=>x.textContent=c?'Se abre el miércoles 23 a las 00:00 de Uruguay':'Termina el viernes 25 a las 5:00 de la mañana, hora de Uruguay');
 const ms=termino()?0:(c?INICIO:FIN)-Date.now(),z=n=>String(n).padStart(2,'0');
 if(termino()){if(!VER&&estaba){location.reload();return}document.body.classList.add('fin');$$('.reloj').forEach(r=>r.remove());$$('.cierra').forEach(c=>c.textContent='Precio normal');return}
 const s=Math.max(0,Math.floor(ms/1000));$$('[data-h]').forEach(e=>e.textContent=z(Math.floor(s/3600)));$$('[data-m]').forEach(e=>e.textContent=z(Math.floor(s%3600/60)));$$('[data-s]').forEach(e=>e.textContent=z(s%60));setTimeout(tic,1000)})();

// Guirnalda, nieve y papelitos
// Banner que pasa
$$('.pasa div').forEach(d=>d.innerHTML=('<span>'+'<b>Solo y únicamente en esta página</b> 🎄 Precios de Navidad ⭐ 23 y 24 de diciembre 🎁 '.repeat(3)+'</span>').repeat(2));
// Arbolito con luces, estrella y regalos
$$('.pino').forEach((e,n)=>{const C=['#ffd76a','#ff5c72','#8be0ff','#fff2c9','#ff9ed0'],F=[[40,118,58],[92,182,80],[150,252,104]];let h='';
 F.slice().reverse().forEach(([a,b,w],k)=>{h+=`<path d="M130 ${a-22}C${130-w*.35} ${a+34} ${130-w*.7} ${b-22} ${130-w} ${b}Q${130-w*.6} ${b+16} ${130-w*.32} ${b+3}T${130+w*.32} ${b+3}T${130+w} ${b}C${130+w*.7} ${b-22} ${130+w*.35} ${a+34} 130 ${a-22}Z" fill="${['#1b5a45','#22705a','#2a8468'][k]}"/>`});
 F.forEach(([a,b,w],f)=>{h+=`<path d="M${130-w*.62} ${b-24}Q130 ${b+12} ${130+w*.62} ${b-24}" fill="none" stroke="#efd08a" stroke-width="2" opacity=".75"/>`;const N=4+f;for(let i=0;i<N;i++){const t=(i+.5)/N,x=130-w*.62+t*w*1.24,y=b-24+4*t*(1-t)*18;h+=`<g class="foco" style="animation-delay:-${((i*7+f*3)%5)*.36}s;color:${C[(i+f*2)%5]}"><circle cx="${x}" cy="${y}" r="11" fill="currentColor" opacity=".32"/><circle cx="${x}" cy="${y}" r="5.4" fill="currentColor"/></g>`}
  for(const u of[-.42,.05,.45])h+=`<circle cx="${130+w*u}" cy="${b-46+Math.abs(u)*24}" r="${4+f}" fill="${C[(f+(u>0?1:3))%5]}" opacity=".92"/>`});
 const R=(x,y,w,a,c,l)=>`<g><rect x="${x}" y="${y}" width="${w}" height="${a}" rx="3" fill="${c}"/><rect x="${x+w/2-4}" y="${y}" width="8" height="${a}" fill="${l}"/><path d="M${x+w/2} ${y}c-16-16-24 2 0 0c16-16 24 2 0 0" fill="${l}" stroke="${l}" stroke-width="3"/></g>`;
 e.innerHTML=`<svg viewBox="0 0 260 312" aria-hidden="true"><ellipse cx="130" cy="306" rx="118" ry="8" fill="#6d0f2c" opacity=".14"/><rect x="117" y="250" width="26" height="46" fill="#7a4a2c"/>${h}<g class="estre"><circle cx="130" cy="20" r="26" fill="#ffe9a8" opacity=".55"/><path d="M130 0l5.6 13 14 1.2-10.6 9.300 3.200 13.700L130 30l-12.200 7.200 3.200-13.700-10.600-9.300 14-1.200Z" fill="#f2c14e" stroke="#c4963a"/></g>${R(28,264,52,42,'#96193f','#efd08a')}${R(82,276,34,30,'#efd08a','#96193f')}${R(150,270,40,36,'#f05d74','#fff')}${R(192,258,40,48,'#2b2350','#efb3bd')}</svg>`});
$$('.luces').forEach(v=>{const c=['#ff4d67','#ffc93c','#2fb886','#5bb8ff'];let h='<path d="',pt='';const W=1200;for(let k=0;k<6;k++)h+=`${k?'':'M0 4'} Q${k*200+100} 56 ${(k+1)*200} 4`;h+='" fill="none" stroke="#1f4f40" stroke-width="2"/>';for(let k=0;k<6;k++)for(const u of[.14,.38,.62,.86]){const x=k*200+u*200,y=(1-u)**2*4+2*u*(1-u)*56+u*u*4;pt+=`<circle cx="${x}" cy="${y+7}" r="7.500" fill="${c[(k*4+Math.round(u*4))%4]}"/>`}v.setAttribute('viewBox','0 0 1200 46');v.setAttribute('preserveAspectRatio','xMidYMin slice');v.innerHTML=h+pt});
const lienzo=id=>{const c=document.createElement('canvas');c.id=id;c.setAttribute('aria-hidden','true');document.body.append(c);const g=c.getContext('2d'),t=()=>{c.width=innerWidth;c.height=innerHeight};t();addEventListener('resize',t);return[c,g]};
if(!QUIETO){const[c,g]=lienzo('nieve'),f=Array.from({length:innerWidth<700?34:70},()=>({x:Math.random(),y:Math.random(),r:1.2+Math.random()*3,v:.0004+Math.random()*.0009,o:Math.random()*6}));
 (function p(t){if(!document.hidden){g.clearRect(0,0,c.width,c.height);g.fillStyle='rgba(226,160,172,.5)';f.forEach(n=>{n.y+=n.v;if(n.y>1.02){n.y=-.02;n.x=Math.random()}g.beginPath();g.arc(n.x*c.width+Math.sin(t/1700+n.o)*14,n.y*c.height,n.r,0,7);g.fill()})}requestAnimationFrame(p)})(0)}
let festejar=()=>{};if(!QUIETO){const[c,g]=lienzo('papelitos');let z=[],on=false;const q=['#efd08a','#c4963a','#96193f','#1f4f40','#efb3bd'];
 const p=()=>{g.clearRect(0,0,c.width,c.height);z=z.filter(a=>a.l-->0);z.forEach(a=>{a.x+=a.a;a.y+=a.b;a.b+=.28;a.a*=.985;a.g+=.18;g.save();g.translate(a.x,a.y);g.rotate(a.g);g.fillStyle=a.c;g.fillRect(-4,-6,8,12*Math.abs(Math.cos(a.g)));g.restore()});if(z.length)requestAnimationFrame(p);else on=false};
 festejar=(x,y,n=80)=>{for(let k=0;k<n;k++){const w=Math.random()*6.3,v=3+Math.random()*9;z.push({x,y,a:Math.cos(w)*v,b:Math.sin(w)*v-5,g:w,c:q[k%5],l:70+Math.random()*50})}if(!on){on=true;p()}}}
