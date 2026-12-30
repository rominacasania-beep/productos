// puntos que forman un texto o un corazón: devuelve [x,y] en 0..1 (ancho), centrado
function puntos(que,n,semilla=7){let s=semilla;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 const W=600,H=300,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});
 if(que==='corazon'){x.translate(300,62);x.scale(1.12,1.0);x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-28,-42,-128,-34,-118,58);x.bezierCurveTo(-110,120,-40,160,0,200);x.bezierCurveTo(40,160,110,120,118,58);x.bezierCurveTo(128,-34,28,-42,0,40);x.fill()}
 else{x.font=(que.length<3?300:232)+'px Dm';x.textAlign='center';x.textBaseline='middle';x.fillText(que,300,160)}
 const d=x.getImageData(0,0,W,H).data,on=[];for(let j=0;j<W*H;j++)if(d[j*4+3]>128)on.push(j);
 // muestreo parejo: el mejor de 5 candidatos
 const r=[],G=new Map(),k=9,key=(a,b)=>(a/k|0)+','+(b/k|0);
 while(r.length<n){let best,bd=-1;for(let t=0;t<5;t++){const j=on[rnd()*on.length|0],px=j%W+rnd(),py=(j/W|0)+rnd();let m=99;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const q of G.get(((px/k|0)+a)+','+((py/k|0)+b))||[])m=Math.min(m,Math.hypot(q[0]-px,q[1]-py));if(m>bd){bd=m;best=[px,py]}}r.push(best);const kk=key(...best);G.has(kk)?G.get(kk).push(best):G.set(kk,[best])}
 return r.map(p=>[p[0]/W-.5,(p[1]-H/2)/W])}
