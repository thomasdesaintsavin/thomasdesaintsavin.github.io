// Boîte à outils de dessin partagée par toutes les vidéos. Scène logique : 360 x 460.
const C={bg:'#1a0f1f',up:'#33223b',ink:'#ffffff',dim:'#b8a6c0',q:'#ff8fa3',k:'#8fd0ff',v:'#ffd98a',bad:'#ff6b5e'};
const SCENES={};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,p)=>a+(b-a)*p,ease=p=>p<.5?4*p**3:1-((-2*p+2)**3)/2;
const softmax=z=>{const m=Math.max(...z),e=z.map(x=>Math.exp(x-m)),s=e.reduce((a,b)=>a+b);return e.map(x=>x/s)};
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function kit(g,t,st,end){
  const S=[...st,end],o={g,t};
  // a(k,f,l) : 0→1 à partir de la fraction f du temps fort k, en l secondes
  o.a=(k,f=0,l=.6)=>ease(clamp((t-(S[k]+f*(S[k+1]-S[k])))/l));
  // p(k,f0,f1) : progression linéaire entre deux fractions du temps fort k
  o.p=(k,f0=0,f1=1)=>clamp((t-(S[k]+f0*(S[k+1]-S[k])))/((f1-f0)*(S[k+1]-S[k])||1e-6));
  o.grp=(i,j,f)=>{const al=(i?o.a(i,0,.4):1)*(j<S.length-1&&S[j]<end?1-ease(clamp((t-S[j]+.3)/.3)):1);if(al<=.002)return;g.save();g.globalAlpha=al;f();g.restore()};
  o.op=(al,f)=>{if(al<=.002)return;g.save();g.globalAlpha*=al;f();g.restore()};
  o.txt=(s,x,y,z=16,c=C.ink,w=500,al='center')=>{g.font=`${w} ${z}px "Inter Tight",system-ui,sans-serif`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y)};
  o.w=(s,z=16,w=500)=>{g.font=`${w} ${z}px "Inter Tight",system-ui,sans-serif`;return g.measureText(s).width};
  o.box=(x,y,w,h,c,r=6,stroke)=>{g.beginPath();g.roundRect(x,y,Math.max(0,w),Math.max(0,h),Math.min(r,Math.max(0,w)/2,Math.max(0,h)/2));if(stroke){g.strokeStyle=c;g.lineWidth=stroke;g.stroke()}else{g.fillStyle=c;g.fill()}};
  o.line=(x1,y1,x2,y2,c=C.dim,w=2,p=1)=>{if(p<=0)return;g.beginPath();g.moveTo(x1,y1);g.lineTo(lerp(x1,x2,p),lerp(y1,y2,p));g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke()};
  o.arrow=(x1,y1,x2,y2,c=C.dim,w=2,p=1)=>{if(p<=0)return;const X=lerp(x1,x2,p),Y=lerp(y1,y2,p),n=Math.atan2(y2-y1,x2-x1);o.line(x1,y1,X,Y,c,w);g.beginPath();g.moveTo(X+Math.cos(n)*3,Y+Math.sin(n)*3);g.lineTo(X-9*Math.cos(n-.5),Y-9*Math.sin(n-.5));g.lineTo(X-9*Math.cos(n+.5),Y-9*Math.sin(n+.5));g.fillStyle=c;g.fill()};
  // arc au-dessus d'une ligne de mots, avec tête de flèche à l'arrivée
  o.arc=(x1,x2,y,h,c,w=3,p=1)=>{if(p<=0)return;g.beginPath();const n=40;let X,Y,px,py;for(let i=0;i<=n*p;i++){const u=i/n;px=X;py=Y;X=lerp(x1,x2,u);Y=y-4*h*u*(1-u);i?g.lineTo(X,Y):g.moveTo(X,Y)}g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke();if(p>.97){g.beginPath();g.arc(X,Y,w+2,0,7);g.fillStyle=c;g.fill()}};
  o.curve=(f,x0,x1,c,w=3,fill)=>{g.beginPath();for(let x=x0;x<=x1;x+=2){const y=f(x);x===x0?g.moveTo(x,y):g.lineTo(x,y)}if(fill){g.save();g.lineTo(x1,fill);g.lineTo(x0,fill);g.fillStyle=c;g.globalAlpha*=.2;g.fill();g.restore();g.beginPath();for(let x=x0;x<=x1;x+=2){const y=f(x);x===x0?g.moveTo(x,y):g.lineTo(x,y)}}g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.stroke()};
  o.chips=(ws,y,{z=15,pad=6,gap=5,col,cx=180,h=30}={})=>{const L=ws.map(s=>o.w(s,z,600)+2*pad),T=L.reduce((a,b)=>a+b)+gap*(ws.length-1);let x=cx-T/2;return ws.map((s,i)=>{const c=(col&&col(i))||[C.up,C.ink];o.box(x,y-h/2,L[i],h,c[0],7);o.txt(s,x+L[i]/2,y+1,z,c[1],600);const m=x+L[i]/2;x+=L[i]+gap;return m})};
  // mat : f(i,j) → [couleur, opacité, texte?, couleur du texte?]
  o.mat=(x,y,s,n,m,f)=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++){const r=f(i,j);if(!r)continue;o.op(r[1],()=>o.box(x+j*s+1,y+i*s+1,s-2,s-2,r[0],3));if(r[2]!=null)o.txt(r[2],x+j*s+s/2,y+i*s+s/2+1,Math.min(14,s*.36),r[3]||C.ink,600)}};
  o.vec=(x,y,n,c,seed,s=14)=>{for(let i=0;i<n;i++){o.box(x+i*s,y,s-2,s-2,C.up,2);o.op(.25+.75*rnd(seed+i),()=>o.box(x+i*s,y,s-2,s-2,c,2))}};
  // texte sur plusieurs lignes, renvoie la hauteur utilisée
  o.para=(s,x,y,W,z,c,w=400,al='left',lh=1.12)=>{const L=[];let l='';for(const q of s.split(' ')){const n=l?l+' '+q:q;if(o.w(n,z,w)>W&&l){L.push(l);l=q}else l=n}L.push(l);L.forEach((q,i)=>o.txt(q,x,y+i*z*lh,z,c,w,al));return L.length*z*lh};
  o.piege=()=>{o.box(110,18,140,32,C.v,16);o.txt('Watch out',180,35,15,C.bg,700)};
  return o}
