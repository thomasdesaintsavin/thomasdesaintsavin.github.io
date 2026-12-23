// Formes partagées par les thèmes : petite image, vecteurs, boîtes, nuages de points, schéma encodeur-prédicteur
const SH=(()=>{
const G='#8fe0cf',R=C.q,B=C.k,Y=C.v,U=C.up,I=C.ink,D=C.dim;
const gn=i=>{const u=Math.max(1e-6,rnd(i*2+1)),v=rnd(i*2+2);return Math.sqrt(-2*Math.log(u))*Math.cos(6.2832*v)};
// petite image en patchs : ciel, soleil, colline, balle
const pc=(i,j,n,bx=.62)=>{const y=(i+.5)/n,x=(j+.5)/n;if(Math.hypot(x-.2,y-.2)<.14)return'#ffd98a';if(Math.hypot(x-bx,y-.62)<.13)return'#ff8fa3';return y>.68+.1*Math.sin(x*5)?'#4f8f6a':y>.45+.12*Math.sin(x*4+1)?'#6fae7a':'#5b8fc7'};
const pic=(o,x,y,s,{n=8,hide,bx,al=1}={})=>{const c=s/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const h=hide?hide(i,j):0;if(h===1){o.box(x+j*c+.5,y+i*c+.5,c-1,c-1,'#2a1a31',2);continue}o.op(al,()=>o.box(x+j*c+.5,y+i*c+.5,c-1,c-1,pc(i,j,n,bx),2));if(typeof h==='string')o.box(x+j*c+1,y+i*c+1,c-2,c-2,h,2,2)}};
const emb=(o,x,y,n,c,seed,s=15,al=1)=>{for(let r=0;r<n;r++){o.box(x-s/2,y+r*s,s,s-2,U,3);o.op((.2+.8*rnd(seed*7+r))*al,()=>o.box(x-s/2,y+r*s,s,s-2,c,3))}};
const nd=(o,x,y,w,h,l,c,z=16,fg=C.bg)=>{o.box(x-w/2,y-h/2,w,h,c,10);l.split('\n').forEach((q,i,L)=>o.txt(q,x,y+1+(i-(L.length-1)/2)*z*1.15,z,fg,700))};
const pts=(o,cx,cy,sx,sy,c,{n=90,rot=0,seed=0,r=2.6}={})=>{o.g.fillStyle=c;for(let i=0;i<n;i++){const u=gn(i+seed)*sx,v=gn(i+seed+500)*sy,x=cx+u*Math.cos(rot)-v*Math.sin(rot),y=cy+u*Math.sin(rot)+v*Math.cos(rot);o.g.beginPath();o.g.arc(x,y,r,0,7);o.g.fill()}};
const ttl=(o,s,c=I,y=36,z=23)=>o.txt(s,180,y,z,c,600),cap=(o,s,c=I,y=432,z=19)=>o.txt(s,180,y,z,c,600);
const bell=(o,x,y,w,h,c,sd=1,lw=4)=>o.curve(X=>y-h*Math.exp(-(((X-x-w/2)/(w/6)/sd)**2)/2),x,x+w,c,lw);
// schéma JEPA standard : x → enc → pred → ŝ ⟷ s ← enc ← y
const arch=(o,k,{lx='context',ly='target',e1='context\nencoder',e2='target\nencoder',loss=1,f=[0,.25,.5,.7]}={})=>{const{a,op,arrow}=o;
 op(a(k,f[0]),()=>{nd(o,95,390,130,44,lx,U,17,I);arrow(95,364,95,336,D,2.5);nd(o,95,305,130,56,e1,B);arrow(95,274,95,250,D,2.5);emb(o,95,172,5,B,3)});
 op(a(k,f[1]),()=>{nd(o,265,390,130,44,ly,U,17,I);arrow(265,364,265,336,D,2.5);nd(o,265,305,130,56,e2,Y);arrow(265,274,265,250,D,2.5);emb(o,265,172,5,Y,8)});
 op(a(k,f[2]),()=>{arrow(95,166,95,136,D,2.5);nd(o,95,110,130,46,'predictor',R)});
 if(loss)op(a(k,f[3]),()=>{arrow(164,110,226,110,R,3);o.txt('loss',195,90,16,R,600);arrow(265,166,265,136,D,2.5);emb(o,250,74,4,R,8,15);emb(o,280,74,4,Y,8,15)})};
return{gn,pc,pic,emb,nd,pts,ttl,cap,bell,arch};
})();
