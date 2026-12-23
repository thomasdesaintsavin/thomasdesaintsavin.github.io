// Thème World models. Une scène par vidéo, un groupe (grp) par temps fort.
{
const{gn,pic,emb,nd,pts,ttl,cap,bell}=SH,G='#8fe0cf',R=C.q,B=C.k,Y=C.v,U=C.up,I=C.ink,D=C.dim,BAD=C.bad;
const T=(id,tex,draw)=>SCENES['wm-'+id]={tex,draw};
const dot=(o,x,y,r,c)=>{o.g.beginPath();o.g.arc(x,y,r,0,7);o.g.fillStyle=c;o.g.fill()};
const list=(o,k,L,y0=110,dy=95)=>L.forEach(([s,f,c],i)=>o.op(o.a(k,f),()=>{o.box(24,y0-15+i*dy,312,70,U,14);o.txt(s,180,y0+21+i*dy,22,c||I,600)}));
// circuit d'imagination : état → état avec actions
const roll=(o,k,n,{y=230,f0=.05,f1=.75,c=R,act=1,s=15,h=5}={})=>{const p=o.p(k,f0,f1)*n;for(let i=0;i<=n;i++){const x=40+i*280/n;if(i<=p+.001){emb(o,x,y,h,i?c:B,i+3,s)}if(i<n&&i<p){const q=clamp(p-i);o.arrow(x+14,y+h*s/2,x+280/n-14,y+h*s/2,D,2.5,q);if(act)o.op(q,()=>o.txt('a',x+140/n,y+h*s/2-16,18,G,700))}}};
const road=(o,x,y,w,h,{rain=0,car=.5,night=0}={})=>{const g=o.g;g.save();g.beginPath();g.roundRect(x,y,w,h,10);g.clip();g.fillStyle=night?'#26304f':'#5b8fc7';g.fillRect(x,y,w,h);g.fillStyle='#4f8f6a';g.fillRect(x,y+h*.45,w,h*.55);g.fillStyle='#4a4152';g.beginPath();g.moveTo(x+w*.47,y+h*.45);g.lineTo(x+w*.53,y+h*.45);g.lineTo(x+w*.95,y+h);g.lineTo(x+w*.05,y+h);g.fill();const u=(o.t*.8)%1;for(let i=0;i<4;i++){const q=((i+u)/4)**2;g.fillStyle='#fff';g.fillRect(x+w/2-1.5-q*3,y+h*(.46+.54*q),3+q*6,h*.09*q+1)}g.fillStyle=R;const cw=w*.16;g.beginPath();g.roundRect(x+w*car-cw/2,y+h*.6,cw,cw*.6,3);g.fill();if(rain){g.strokeStyle='#ffffff99';g.lineWidth=1.5;for(let i=0;i<30;i++){const rx=x+rnd(i)*w,ry=y+((rnd(i+50)+o.t*1.6)%1)*h;g.beginPath();g.moveTo(rx,ry);g.lineTo(rx-3,ry+9);g.stroke()}}g.restore()};

T('what',[],o=>{const{a,p,grp,op,txt,arrow,box,g,line}=o;
 grp(0,1,()=>{line(20,230,210,230,D,6);const s=a(0,.25,.7);box(lerp(80,185,s)-16,176,32,50,B,4);dot(o,lerp(20,150,s),205,12,R);op(a(0,.45),()=>{g.save();g.setLineDash([5,5]);for(let i=1;i<4;i++)op(.25+i*.2,()=>{g.save();g.translate(215+i*18,200+i*i*17);g.rotate(i*.6);box(-16,-25,32,50,B,4,2);g.restore()});g.restore();cap(o,'you see it before it happens',Y,415,21)})});
 grp(1,2,()=>{nd(o,75,120,110,56,'state',B,21);op(a(1,.2),()=>nd(o,75,300,110,56,'action',G,21));op(a(1,.35),()=>{arrow(135,130,170,190,D,3);arrow(135,290,170,232,D,3);nd(o,215,210,100,76,'world\nmodel',R,20)});op(a(1,.55),()=>{arrow(268,210,296,210,D,3);emb(o,322,165,6,Y,5,16);txt('next state',300,290,18,Y,600)});op(a(1,.8),()=>txt('+ reward',300,320,18,D,600))});
 grp(2,3,()=>list(o,2,[['Plan in your head',.15,Y],['Train in imagination',.4,R],['Learn from videos',.75,B]]));
 grp(3,4,()=>{ttl(o,'Predict what?');op(a(3,.15),()=>{pic(o,24,85,90);txt('pixels',69,200,19,B,600)});op(a(3,.3),()=>{for(let i=0;i<9;i++)box(140+(i%3)*28,90+Math.floor(i/3)*28,25,25,[R,Y,G,B][Math.floor(rnd(i+3)*4)],5);txt('tokens',181,200,19,Y,600)});op(a(3,.4),()=>{emb(o,293,82,6,R,4,16);txt('latent state',290,200,19,R,600)});op(a(3,.6),()=>{line(40,290,320,290,D,3);arrow(180,290,322,290,D,3);txt('concrete',60,320,18,D);txt('abstract',290,320,18,D);cap(o,'this choice defines the families',I,390,19)})})});

T('ha',[],o=>{const{a,grp,op,txt,arrow,box,g}=o;
 const vmc=(k)=>{nd(o,60,360,90,60,'V',B,34);if(k>1)nd(o,180,230,90,60,'M',Y,34);if(k>2)nd(o,300,110,90,60,'C',R,34)};
 grp(0,1,()=>{ttl(o,'V: vision');pic(o,20,130,130);arrow(158,195,186,195,D,3);nd(o,225,195,70,80,'V',B,38);arrow(265,195,290,195,D,3);op(a(0,.4),()=>emb(o,315,140,7,B,4,17));cap(o,'a frame becomes a small vector',I,340,20)});
 grp(1,2,()=>{ttl(o,'M: memory');emb(o,40,160,6,B,4,17);arrow(58,212,86,212,D,3);nd(o,130,212,80,90,'M',Y,38);arrow(174,212,200,212,D,3);[0,1,2].forEach(i=>op(a(1,.35+i*.12)*(1-i*.25),()=>emb(o,230+i*45,160,6,R,4+i*3,17)));op(a(1,.6),()=>cap(o,'several possible futures',R,340,22))});
 grp(2,3,()=>{ttl(o,'C: controller');emb(o,60,130,6,B,4,17);emb(o,110,130,6,Y,7,17);arrow(135,180,170,180,D,3);nd(o,215,180,80,80,'C',R,38);arrow(260,180,280,180,D,3);txt('action',318,180,17,G,700);op(a(2,.5),()=>{txt('1',180,310,80,R,300);txt('linear layer',180,370,22,I,600)})});
 grp(3,4,()=>{box(24,70,140,130,U,14);txt('dream',94,95,19,Y,600);for(let i=0;i<14;i++)dot(o,40+rnd(i)*108,115+((rnd(i+9)+o.t*.35)%1)*75,4,i%3?D:R);txt('train here',94,225,19,Y,600);const s=a(3,.45,.8);arrow(172,135,196,135,D,4,s);op(s,()=>{pic(o,204,70,130,{n:9});txt('play here',269,225,19,B,600)});op(a(3,.75),()=>cap(o,'and it works',G,320,30))});
 grp(4,5,()=>{ttl(o,'But agents cheat',BAD);[['real score',.35,D],['dream score',.95,BAD]].forEach(([s,v,c],i)=>{const y=110+i*85;txt(s,24,y,20,I,600,'left');box(24,y+16,300*v*a(4,.05+i*.12,.8),34,c,6)});op(a(4,.55),()=>{txt('fix: a more random dream',180,320,22,G,600);txt('(illustration)',180,360,15,D)})})});

T('rssm',[],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>list(o,0,[['1. Remember the past',.25,B],['2. Represent uncertainty',.6,R]],140,110));
 const base=(k)=>{[70,180,290].forEach((x,i)=>{box(x-34,250,68,46,B,8);txt('h',x,274,24,C.bg,700);if(i<2)arrow(x+38,273,x+72,273,B,4)})};
 grp(1,2,()=>{base();txt('memory: deterministic',180,325,19,B,600);op(a(1,.55),()=>{[70,180,290].forEach((x,i)=>{for(let j=2;j>=0;j--)op(j?.35:1,()=>box(x-26+j*6,150-j*6,52,46,R,8));txt('z',x,174,24,C.bg,700);arrow(x,246,x,202,D,2.5)});txt('sampled: random',180,105,19,R,600)})});
 grp(2,3,()=>{nd(o,180,340,120,50,'h',B,24);arrow(140,312,95,236,D,3);arrow(220,312,265,236,D,3);op(a(2,.4),()=>{nd(o,90,200,120,60,'prior',Y,22);txt('before the image',90,150,16,Y,600)});op(a(2,.65),()=>{nd(o,270,200,130,60,'posterior',R,22);txt('after the image',270,150,16,R,600);pic(o,240,40,62,{n:6});arrow(271,106,271,136,D,2.5)})});
 grp(3,4,()=>{const s=a(3,.15,1.5);bell(o,lerp(20,85,s),300,180,150,Y);bell(o,lerp(165,95,s),300,170,190,R);txt('prior',80,335,20,Y,600);txt('posterior',275,335,20,R,600);cap(o,'pull them together (KL)',I,395,21)});
 grp(4,5,()=>{ttl(o,'Imagine with the prior',Y);roll(o,4,5,{c:Y,act:0});op(a(4,.5),()=>cap(o,'no images needed',I,380,23))})});

T('dreamer',[],o=>{const{a,p,grp,op,txt,arrow,box,g}=o;
 const ring=(hi)=>{const P=[[180,95,'act',B],[285,270,'learn\nthe world',Y],[75,270,'dream',R]];P.forEach(([x,y,l,c],i)=>{const n=P[(i+1)%3];const dx=n[0]-x,dy=n[1]-y,L=Math.hypot(dx,dy);arrow(x+dx/L*58,y+dy/L*48,n[0]-dx/L*62,n[1]-dy/L*48,D,3);op(hi==null||hi===i?1:.3,()=>nd(o,x,y,112,66,l,c,20))})};
 grp(0,1,()=>{ttl(o,'1. Learn the world',Y);for(let i=0;i<4;i++)op(a(0,.05+i*.1),()=>pic(o,16+i*84,110,76,{n:6,bx:.2+i*.2}));op(a(0,.5),()=>{arrow(180,200,180,240,D,3);nd(o,180,285,200,70,'world model',Y,24)})});
 grp(1,2,()=>{ttl(o,'2. Imagine 15 steps',R);roll(o,1,7,{s:13,y:190});op(a(1,.2),()=>txt('real',40,285,18,B,600));op(a(1,.6),()=>txt('imagined, in latent space',210,285,18,R,600))});
 grp(2,3,()=>{nd(o,95,130,140,70,'actor',G,24);txt('picks actions',95,190,18,I);op(a(2,.3),()=>{nd(o,265,130,140,70,'critic',Y,24);txt('estimates reward',265,190,18,I)});op(a(2,.6),()=>{arrow(180,320,100,215,R,3);arrow(180,320,260,215,R,3);nd(o,180,345,240,56,'imagined trajectories',R,19)})});
 grp(3,4,()=>ring(Math.floor(o.t*1.2)%3));
 grp(4,5,()=>{ttl(o,'Discrete latents');for(let i=0;i<8;i++)for(let j=0;j<8;j++)box(76+j*26,75+i*26,23,23,j==Math.floor(rnd(i*3+Math.floor(o.t*2))*8)?R:U,4);cap(o,'one choice per row',D,310,18);op(a(4,.55),()=>cap(o,'human level on Atari',G,370,24))})});

T('dreamer3',[],o=>{const{a,p,grp,op,txt,arrow,box,line,g}=o;
 grp(0,1,()=>{[['game A',1,B],['game B',3000,BAD]].forEach(([n,v,c],i)=>op(a(0,i*.35),()=>{const y=100+i*120;txt(n,24,y,22,I,600,'left');box(24,y+20,i?300:4,44,c,6);txt('reward ≈ '+v.toLocaleString('en-US'),336,y,20,c,600,'right')}));op(a(0,.7),()=>cap(o,'one network for both?',I,370,23))});
 grp(1,2,()=>{ttl(o,'1. Symlog',B);line(30,220,330,220,D,1.5);line(180,75,180,370,D,1.5);const f=x=>Math.sign(x)*Math.log(Math.abs(x)+1);const e=p(1,.1,.6)*290;if(e>4){o.curve(x=>220-(x-180),40,Math.min(40+e,320),D,2);o.curve(x=>220-f((x-180)/24)*24,40,Math.min(40+e,320),B,5)}txt('identity',235,105,17,D,600);txt('symlog',300,150,19,B,700)});
 grp(2,3,()=>{ttl(o,'2. Predict a distribution',Y);for(let i=0;i<13;i++){const h=150*Math.exp(-(((i-8)/1.7)**2))+3;box(28+i*23.5,290-h*a(2,.15,.9),20,h*a(2,.15,.9),Y,4)}line(24,293,336,293,D,2);txt('bins of value',180,320,18,D);op(a(2,.6),()=>cap(o,'stable gradients',G,380,23))});
 grp(3,4,()=>{ttl(o,'3. Free bits',R);line(40,330,330,330,D,2);line(40,330,40,80,D,2);const e=p(3,.05,.55)*280;if(e>4)o.curve(x=>330-Math.max(60,230*Math.exp(-(x-45)/80)),45,45+e,R,5);g.setLineDash([6,6]);line(40,270,330,270,Y,2);g.setLineDash([]);txt('threshold',280,250,18,Y,600);txt('KL loss',45,60,18,D,500,'left');op(a(3,.6),()=>cap(o,'the latent keeps its information',G,390,20))});
 grp(4,5,()=>{txt('150+',180,120,110,R,300);txt('tasks, one configuration',180,205,22,I,600);op(a(4,.45),()=>{g.save();g.translate(180,310);g.rotate(Math.PI/4);box(-30,-30,60,60,B,6);box(-30,-30,30,30,'#c8eaff',4);g.restore();txt('Minecraft diamonds, from scratch',180,390,20,B,600)})})});

T('dreamer4',[],o=>{const{a,p,grp,op,txt,arrow,box,line,g}=o;
 grp(0,1,()=>{const s=a(0,.25,.7);nd(o,180,110,220,64,'recurrent network',U,21,D);line(60,110,300,110,BAD,5,s);op(a(0,.45),()=>{arrow(180,155,180,195,D,3);nd(o,180,240,240,76,'transformer',Y,28)});op(a(0,.7),()=>txt('+ diffusion-style training',180,315,20,I,600))});
 grp(1,2,()=>{ttl(o,'Shortcut: fewer steps');[[8,D,'usual'],[2,G,'shortcut']].forEach(([n,c,l],r)=>op(a(1,r*.3),()=>{const y=130+r*110;txt(l,24,y-34,19,c==D?I:c,600,'left');for(let i=0;i<n;i++)box(24+i*(312/n),y,312/n-6,44,c,6)}));op(a(1,.65),()=>cap(o,'real time, on one GPU',G,370,24))});
 grp(2,3,()=>list(o,2,[['1. Watch recorded games',.02,B],['2. Copy the humans',.25,Y],['3. Improve in the dream',.5,R]]));
 grp(3,4,()=>{g.save();g.translate(180,130);g.rotate(Math.PI/4);box(-45,-45,90,90,B,8);box(-45,-45,45,45,'#c8eaff',5);g.restore();txt('offline data only',180,240,25,I,600);op(a(3,.55),()=>{txt('100×',180,325,64,G,300);txt('less data',180,380,22,G,600)})});
 grp(4,5,()=>{ttl(o,'Why it matters');list(o,4,[['Robots break',.15,BAD],['Trials are slow',.35,BAD],['Recordings are safe',.6,G]])})});

T('muzero',[],o=>{const{a,p,grp,op,txt,arrow,box,line,g}=o;
 grp(0,1,()=>{[['h','observation → state',B,.12],['g','state + action → next state',Y,.35],['f','state → policy, value',R,.65]].forEach(([n,d,c,f],i)=>op(a(0,f),()=>{const y=100+i*110;box(24,y-34,68,68,c,12);txt(n,58,y+1,36,C.bg,700);txt(d,108,y,18.5,I,600,'left')}))});
 grp(1,2,()=>{const N=[[180,60]],E=[];[90,180,270].forEach((x,i)=>{N.push([x,170]);const m=N.length-1;E.push([0,m]);[-28,28].forEach(d=>{N.push([x+d,280]);E.push([m,N.length-1])})});const best=[0,4,6];E.forEach(([u,v],i)=>op(a(1,.05+i*.05),()=>{const on=best.includes(u)&&best.includes(v)&&a(1,.7)>.5;line(...N[u],...N[v],on?G:D,on?6:2)}));N.forEach(([x,y],i)=>op(a(1,i*.05),()=>dot(o,x,y,i?15:19,best.includes(i)&&a(1,.7)>.5?G:B)));cap(o,'Monte Carlo tree search',I,360,22);cap(o,'inside the hidden space',D,398,18)});
 grp(2,3,()=>{pic(o,40,75,110);const s=a(2,.15,.5);line(36,71,154,189,BAD,7,s);line(154,71,36,189,BAD,7,s);txt('no reconstruction',95,215,18,BAD,600);[['reward',.45],['value',.58],['policy',.7]].forEach(([w,f],i)=>op(a(2,f),()=>nd(o,265,95+i*62,130,48,w,[Y,R,G][i],21)));op(a(2,.8),()=>cap(o,'only what helps to decide',I,330,22))});
 grp(3,4,()=>{['Go','chess','shogi','Atari'].forEach((w,i)=>op(a(3,.08+i*.12),()=>nd(o,95+(i%2)*170,110+Math.floor(i/2)*95,150,74,w,[B,Y,R,G][i],26)));op(a(3,.65),()=>cap(o,'rules not given',I,330,28))});
 grp(4,5,()=>{ttl(o,'The limit');nd(o,95,140,140,64,'model',B,22);arrow(170,140,206,140,D,3);nd(o,275,140,130,64,'goal A',G,22);op(a(4,.4),()=>{nd(o,275,250,130,64,'goal B',BAD,22);arrow(150,178,205,230,BAD,3);cap(o,'new goal: retrain',BAD,350,24)})})});

T('tdmpc',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o;
 grp(0,1,()=>{pic(o,20,140,100);arrow(126,190,152,190,D,3);nd(o,195,190,76,60,'encoder',B,17);arrow(238,190,262,190,D,3);emb(o,285,142,6,R,5,17);op(a(0,.5),()=>{nd(o,180,330,180,56,'decoder',U,22,D);line(85,330,275,330,BAD,6)})});
 grp(1,2,()=>{for(let i=0;i<16;i++){const an=-.45+gn(i+4)*.32,L=170;let x=50,y=250;const best=i%5==0;for(let k=0;k<3;k++){const aa=an+gn(i*3+k)*.25,X=x+Math.cos(aa)*L/3,Y2=y+Math.sin(aa)*L/3;op(a(1,.1+k*.12)*(best?1:.35),()=>{line(x,y,X,Y2,best?G:D,best?4:2);dot(o,X,Y2,4,best?G:D)});x=X;y=Y2}}dot(o,50,250,12,B);txt('a few steps ahead',180,390,22,I,600)});
 grp(2,3,()=>{line(30,250,330,250,D,3);dot(o,30,250,10,B);box(30,180,120,60,G,8);txt('plan',90,211,22,C.bg,700);op(a(2,.4),()=>{const gr=o.g.createLinearGradient(155,0,335,0);gr.addColorStop(0,Y);gr.addColorStop(1,'#ffd98a99');box(155,180,180,60,gr,8);txt('learned value Q',240,211,20,C.bg,700)});txt('horizon',150,280,18,I,600);txt('time →',310,280,17,D)});
 grp(3,4,()=>{txt('104',180,95,84,R,300);txt('tasks, same settings',180,155,21,I,600);op(a(3,.5),()=>{txt('1 agent, 80 tasks',180,270,34,Y,300);txt('317M parameters',180,320,21,I,600)})});
 grp(4,5,()=>list(o,4,[['Plans at every step',.15,BAD],['Needs rewards',.55,BAD]],140,110))});

T('planning',[],o=>{const{a,p,grp,op,txt,arrow,box,line,g}=o,X=i=>180+gn(i+2)*62;
 grp(0,1,()=>{ttl(o,'1. CEM: keep the best',G);const k=p(0)<.55?0:1,c=lerp(150,225,a(0,.55)),s=k?22:60;for(let i=0;i<40;i++){const x=c+gn(i+k*60)*s,y=130+rnd(i)*110,good=Math.abs(x-240)<34;dot(o,x,y,6,good?G:D)}line(240,100,240,260,Y,3);txt('best action',240,285,18,Y,600);bell(o,c-s*3,390,s*6,70,B,1,4);cap(o,k?'refit, resample':'sample, select',I,425,19)});
 grp(1,2,()=>{ttl(o,'2. MPPI: weight them all',Y);for(let i=0;i<40;i++){const x=180+gn(i)*60,y=130+rnd(i)*110,w=Math.exp(-(((x-235)/40)**2));dot(o,x,y,2+w*11,Y)}line(235,100,235,260,G,3);txt('best action',235,285,18,G,600);op(a(1,.45),()=>cap(o,'size = weight = exp(score / λ)',I,370,20))});
 grp(2,3,()=>{ttl(o,'3. A learned policy',R);emb(o,60,150,6,B,4,18);arrow(80,204,120,204,D,3);nd(o,180,204,110,80,'policy',R,25);arrow(240,204,274,204,D,3);txt('action',314,204,19,G,700);op(a(2,.5),()=>cap(o,'one forward pass',I,350,24))});
 grp(3,4,()=>{[['','flexible','fast'],['planning','yes','no'],['policy','no','yes']].forEach((r,i)=>r.forEach((s,j)=>txt(s,[24,205,300][j],[110,185,265][i],i?j?28:24:19,i?j?(s=='yes'?G:BAD):[0,Y,R][i]:D,600,j?'center':'left')))});
 grp(4,5,()=>{nd(o,180,120,230,70,'policy proposes',R,24);arrow(180,160,180,215,D,4,a(4,.3));op(a(4,.4),()=>nd(o,180,255,230,70,'planning refines',Y,24))})});

const code=(o,x,y,n,c,seed,s=26)=>{for(let i=0;i<n*n;i++){const v=Math.floor(rnd(seed*13+i)*4);o.box(x+(i%n)*s,y+Math.floor(i/n)*s,s-3,s-3,[R,Y,G,B][v],5)}};
T('iris',[],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>{pic(o,24,130,130);arrow(162,195,196,195,D,4);op(a(0,.35),()=>{code(o,210,140,4,0,3,29);txt('16 tokens',268,285,21,Y,600)});txt('1 frame',89,285,21,B,600)});
 grp(1,2,()=>{const n=12,k=p(1,.05,.85)*n;for(let i=0;i<n;i++){const x=18+(i%6)*55,y=110+Math.floor(i/6)*75,act=i%6==5;op(i<k?1:.12,()=>{box(x,y,48,48,act?I:[R,Y,G,B][Math.floor(rnd(i*7)*4)],8);if(act)txt('a',x+24,y+25,24,C.bg,700)})}cap(o,'predict the next token',I,315,23);op(a(1,.5),()=>cap(o,'white: the action',D,355,18))});
 grp(2,3,()=>{ttl(o,'Train in the dream');for(let i=0;i<4;i++)op(a(2,.05+i*.15),()=>{code(o,18+i*86,150,3,0,i+5,25);if(i<3)arrow(18+i*86+76,188,18+i*86+86,188,D,2.5)});op(a(2,.6),()=>cap(o,'every frame is imagined',R,320,22))});
 grp(3,4,()=>{txt('2 h',180,120,110,R,300);txt('of play per game',180,200,22,I,600);op(a(3,.5),()=>cap(o,'above the average human',G,310,25))});
 grp(4,5,()=>{pic(o,24,110,130,{n:16,bx:.9});dot(o,95,165,5,I);txt('the ball',95,265,19,I,600);arrow(162,175,196,175,D,3);op(a(4,.4),()=>{pic(o,206,110,130,{n:16,bx:.9});txt('gone',271,265,22,BAD,700)});op(a(4,.6),()=>cap(o,'small detail, big consequence',I,350,21))})});

T('diamond',[],o=>{const{a,p,grp,op,txt,arrow,box}=o,noisy=(x,y,s,q,bx=.6)=>{const n=16,c=s/n;pic(o,x,y,s,{n,bx});op(q,()=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++){const v=rnd(i*31+j*7+Math.floor(o.t*8)*3);box(x+j*c,y+i*c,c,c,`hsl(280 12% ${v*80+5}%)`,0)}})};
 grp(0,1,()=>{[.25,.4].forEach((b,i)=>pic(o,24+i*70,80,62,{n:8,bx:b}));txt('past',90,165,18,B,600);nd(o,250,111,130,44,'+ action',G,19);noisy(90,215,180,1-ease(p(0,.3,.9)));cap(o,'the next frame, from noise',I,425,20)});
 grp(1,2,()=>{ttl(o,'A few steps are enough');[1,.6,.25,0].forEach((q,i)=>op(a(1,.1+i*.12),()=>{noisy(16+i*84,130,76,q);if(i<3)arrow(16+i*84+74,235,16+i*84+94,235,D,2.5)}));op(a(1,.65),()=>cap(o,'and long rollouts stay stable',G,320,21))});
 grp(2,3,()=>{txt('1.46',180,130,110,R,300);txt('human-normalized score',180,215,21,I,600);txt('Atari, 2 hours per game',180,250,18,D);op(a(2,.6),()=>cap(o,'best trained fully in a world model',G,335,19))});
 grp(3,4,()=>{noisy(40,80,280,.05+.05*Math.sin(o.t*3),.35+.25*Math.sin(o.t));op(a(3,.4),()=>cap(o,'a playable, imagined game',Y,400,23))});
 grp(4,5,()=>list(o,4,[['Slow to generate',.1,BAD],['Short memory',.5,BAD]],140,110))});

const patches=(o,x,y,s,c,seed,n=5)=>{const w=s/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++)o.op(.3+.7*rnd(seed*5+i*n+j),()=>o.box(x+j*w+1,y+i*w+1,w-2,w-2,c,3))};
T('dinowm',[],o=>{const{a,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>{pic(o,20,150,105);arrow(131,202,152,202,D,3);nd(o,195,202,80,66,'DINOv2',B,18);txt('frozen',195,255,18,B,600);arrow(240,202,258,202,D,3);op(a(0,.55),()=>patches(o,262,157,90,B,3))});
 grp(1,2,()=>{patches(o,20,130,95,B,3);nd(o,67,290,90,46,'action',G,19);arrow(120,178,142,190,D,3);arrow(115,280,145,225,D,3);nd(o,188,205,84,66,'predictor',R,17);arrow(233,205,250,205,D,3);op(a(1,.4),()=>{patches(o,254,157,95,R,7);txt('next patches',298,275,17,R,600)});cap(o,'only this part learns',R,390,20)});
 grp(2,3,()=>{['no reward','no decoder'].forEach((s,i)=>op(a(2,.05+i*.2),()=>txt(s,180,120+i*60,32,G,600)));op(a(2,.55),()=>{for(let i=0;i<5;i++)pic(o,20+i*66,270,58,{n:6,bx:.15+i*.17});cap(o,'just recorded trajectories',I,370,21)})});
 grp(3,4,()=>{txt('imagined',95,70,20,R,600);txt('goal',265,70,20,Y,600);const s=a(3,.3,1.8);patches(o,40,95,110,R,s>.75?11:s>.4?9:7);patches(o,210,95,110,Y,11);pic(o,235,225,60,{n:6,bx:.8});cap(o,s>.75?'match: act':'search for actions…',s>.75?G:I,350,24)});
 grp(4,5,()=>list(o,4,[['Zero-shot on new goals',.05,G],['Many tokens: slow',.4,BAD],['Sees only what DINO sees',.7,BAD]]))});

T('errors',[],o=>{const{a,p,grp,op,txt,arrow,box,line,g}=o,real=x=>270-50*Math.sin((x-30)/70),pr=x=>real(x)-.0019*(x-30)**2;
 grp(0,1,()=>{roll(o,0,4,{y:150,act:0,s:17});for(let i=1;i<5;i++)op(clamp(p(0,.05,.75)*4-i+1),()=>{const h=8*1.9**(i-1);box(40+i*70-15,330-h,30,h,BAD,4)});txt('error',40,325,18,BAD,600);cap(o,'its output becomes its input',I,390,21)});
 grp(1,2,()=>{g.beginPath();g.ellipse(120,220,105,130,0,0,7);g.fillStyle='#8fd0ff2b';g.fill();txt('seen in training',120,110,17,B,600);const e=p(1,.05,.8)*290;if(e>4){o.curve(real,30,30+e,G,4);o.curve(pr,30,30+e,BAD,5)}txt('real',310,330,18,G,600);op(a(1,.55),()=>txt('unknown territory',255,50,18,BAD,600))});
 grp(2,3,()=>{line(30,340,330,340,D,2);const t=x=>120*Math.exp(-(((x-120)/55)**2))+30,m=x=>t(x)+170*Math.exp(-(((x-275)/22)**2));o.curve(x=>340-t(x),30,330,G,4);o.curve(x=>340-m(x),30,330,BAD,4);txt('true value',75,165,18,G,600);txt('model',225,130,18,BAD,600);op(a(2,.5),()=>{dot(o,275,140,11,Y);txt('the planner goes here',215,75,20,Y,600)});cap(o,'action',D,365,17)});
 grp(3,4,()=>list(o,3,[['Train on rollouts',.12,I],['Short horizon + value',.4,I],['Replan often',.72,I]]));
 grp(4,5,()=>{ttl(o,'Ensemble: measure doubt');for(let k=0;k<5;k++)o.curve(x=>230-40*Math.sin((x-30)/70)+(k-2)*.0008*(x-30)**2,30,330,[R,Y,B,G,'#b9b4ff'][k],3.5);txt('agree',70,120,19,G,600);op(a(4,.35),()=>txt('disagree: careful',130,350,20,BAD,600))})});

T('hierarchy',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o,X=[40,133,226,320];
 grp(0,1,()=>{ttl(o,'Flat planning');const n=22;for(let i=0;i<n;i++)op(clamp(p(0,.05,.7)*n-i),()=>dot(o,24+i*14.6,150+gn(i)*i*2.2,5,i>9?BAD:B));op(a(0,.55),()=>{txt('2 actions, 30 steps',180,280,21,I,600);txt('1 billion plans',180,325,32,BAD,600)})});
 const two=(k,f)=>{X.forEach((x,i)=>{op(a(k,f+i*.05),()=>{dot(o,x,130,15,Y);if(i)o.arc(X[i-1],x,118,34,Y,4,a(k,f+i*.05))})});txt('far, coarse',180,55,20,Y,600)};
 grp(1,2,()=>{two(1,.12);op(a(1,.55),()=>{X.slice(0,3).forEach((x,i)=>{for(let j=0;j<=5;j++)dot(o,x+j*18.6,280,6,j%5?G:Y);line(X[i+1],150,X[i+1],268,D,1.5)});txt('near, precise',180,325,20,G,600)});op(a(1,.4),()=>txt('subgoals',180,185,18,I,600))});
 grp(2,3,()=>{[['flat',0,'0%',BAD],['hierarchical',.7,'70%',G]].forEach(([n,v,l,c],i)=>op(a(2,.25+i*.3),()=>{const y=120+i*120;txt(n,24,y,22,I,600,'left');box(24,y+22,Math.max(4,290*v*a(2,.3+i*.3,1)),50,c,8);txt(l,Math.max(4,290*v)+40,y+48,30,c,700,'left')}));cap(o,'real robot, one goal image',D,400,18)});
 grp(3,4,()=>{ttl(o,'H-JEPA: one space per level');[['slow state only',Y,2],['less detail',R,4],['every detail',B,8]].forEach(([s,c,n],i)=>op(a(3,.15+(2-i)*.15),()=>{const y=95+i*105;for(let j=0;j<n;j++)box(24+j*19,y,16,56,c,4);txt(s,186,y+29,20,c,600,'left')}))});
 grp(4,5,()=>{txt('?',180,150,150,Y,300);cap(o,'how many levels?',I,300,24);op(a(4,.5),()=>cap(o,'which time scales?',I,345,24))})});

T('genie',[],o=>{const{a,p,grp,op,txt,arrow,box}=o,key=(x,y,s,c,on)=>{box(x-26,y-24,52,48,on?c:U,10);txt(s,x,y+1,25,on?C.bg:D,700)};
 grp(0,1,()=>{pic(o,24,90,120,{bx:.3});pic(o,216,90,120,{bx:.7});arrow(150,150,208,150,D,4);txt('what changed?',180,240,24,I,600);op(a(0,.55),()=>{for(let i=0;i<8;i++)box(24+i*39.5,290,34,44,i==3?Y:U,8);cap(o,'pick 1 code out of 8',Y,370,22)})});
 grp(1,2,()=>{[['←',90,200],['→',270,200],['↑',180,130],['↓',180,200]].forEach(([s,x,y],i)=>key(x,y,s,Y,Math.floor(o.t*1.6)%4==i));cap(o,'too small to store an image',D,300,20);op(a(1,.45),()=>cap(o,'so it stores the action',Y,345,24))});
 grp(2,3,()=>{pic(o,24,110,110,{bx:.3});nd(o,79,290,110,50,'code →',Y,21);arrow(140,165,164,185,D,3);arrow(136,275,168,225,D,3);nd(o,200,205,66,70,'model',R,19);arrow(236,205,250,190,D,3);op(a(2,.5),()=>{pic(o,240,110,110,{bx:.7});txt('next frame',293,245,18,R,600)})});
 grp(3,4,()=>{txt('200,000 h',180,130,64,R,300);txt('of gaming videos',180,190,23,I,600);op(a(3,.5),()=>cap(o,'0 action labels',G,300,34))});
 grp(4,5,()=>{const u=.5+.3*Math.sin(o.t*1.5),r=Math.cos(o.t*1.5)>0;pic(o,75,60,210,{n:12,bx:u});key(140,330,'←',Y,!r);key(220,330,'→',Y,r);cap(o,'play inside an image',I,405,22)})});

T('genie4',[],o=>{const{a,p,grp,op,txt,arrow,box,g}=o;
 grp(0,1,()=>{road(o,30,60,300,190,{car:.5+.25*Math.sin(o.t)});op(a(0,.55),()=>{txt('24 fps',110,310,38,R,300);txt('720p',255,310,38,Y,300)});cap(o,'you move, it answers',I,385,21)});
 grp(1,2,()=>{for(let i=0;i<4;i++)op(a(1,.05+i*.12),()=>{pic(o,18+i*84,120,74,{n:7,bx:.2+i*.2});if(i<3)arrow(18+i*84+70,215,18+i*84+98,215,D,2.5)});txt('each frame from the last ones',180,265,20,I,600);op(a(1,.55),()=>cap(o,'no 3D model behind it',Y,330,24))});
 grp(2,3,()=>{const s=Math.sin(p(2,.05,.75)*Math.PI*2);g.save();g.beginPath();g.roundRect(60,70,240,170,12);g.clip();g.fillStyle='#5b8fc7';g.fillRect(60,70,240,170);g.fillStyle='#4f8f6a';g.fillRect(60,180,240,60);const x=180-s*230;g.fillStyle='#7a5a44';g.fillRect(x-7,140,14,50);g.fillStyle='#6fae7a';g.beginPath();g.arc(x,120,34,0,7);g.fill();g.restore();cap(o,'still there when you look back?',I,285,20);op(a(2,.6),()=>cap(o,'memory: about 1 minute',Y,350,25))});
 grp(3,4,()=>{nd(o,180,190,170,76,'Genie 4',R,28);op(a(3,.25),()=>{nd(o,85,80,120,52,'sound',B,21);arrow(150,150,110,110,D,3)});op(a(3,.45),()=>{nd(o,275,80,120,52,'Gemini',Y,21);arrow(262,110,225,148,D,3)});op(a(3,.65),()=>cap(o,'“make it rain”',I,310,26))});
 grp(4,5,()=>{txt('shown',95,90,24,G,600);txt('measured',265,90,24,BAD,600);['demos','videos'].forEach((s,i)=>op(a(4,.15+i*.1),()=>txt(s,95,150+i*45,21,I)));['model size?','benchmarks?'].forEach((s,i)=>op(a(4,.45+i*.1),()=>txt(s,265,150+i*45,21,D)));o.line(180,70,180,230,D,2);op(a(4,.7),()=>cap(o,'know the difference',Y,320,24))})});

T('cosmos',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o;
 grp(0,1,()=>{ttl(o,'Real driving data');for(let i=0;i<60;i++)box(30+(i%12)*25.5,80+Math.floor(i/12)*30,22,26,i==43?BAD:U,4);txt('1 rare event',230,250,18,BAD,600);op(a(0,.55),()=>{for(let i=0;i<12;i++)op(a(0,.55+i*.025),()=>box(30+i*25.5,310,22,26,BAD,4));cap(o,'generate more of them',G,375,23)})});
 grp(1,2,()=>[['Predict','the future video',R,.25],['Transfer','simulation → realistic',Y,.5],['Reason','about physics',B,.78]].forEach(([n,d,c,f],i)=>op(a(1,f),()=>{const y=95+i*110;box(24,y-32,312,82,U,14);box(24,y-32,10,82,c,5);txt(n,54,y-6,25,c,700,'left');txt(d,54,y+25,19,I,500,'left')})));
 grp(2,3,()=>{ttl(o,'Cosmos 3');nd(o,95,190,140,130,'reasoner\n\nstep by step',B,19);op(a(2,.35),()=>arrow(168,190,192,190,I,4));op(a(2,.5),()=>nd(o,265,190,140,130,'generator\n\ndiffusion',R,19));op(a(2,.7),()=>cap(o,'one model',Y,330,28))});
 grp(3,4,()=>[['Forward','action → video',.2],['Inverse','video → action',.42],['Policy','both together',.65]].forEach(([n,d,f],i)=>op(a(3,f),()=>{const y=100+i*105;txt(n,30,y,25,[R,Y,G][i],700,'left');txt(d,150,y,23,I,500,'left');line(30,y+45,330,y+45,U,2)})));
 grp(4,5,()=>list(o,4,[['Heavy to run',.1,BAD],['Good looks ≠ good physics',.5,BAD]],140,110))});

T('gaia',[],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>{ttl(o,'GAIA-1: tokens',B);road(o,30,70,300,130,{});const n=9;for(let i=0;i<n;i++)op(clamp(p(0,.25,.85)*n-i),()=>{const c=[R,Y,G][i%3];box(18+i*36.5,250,32,40,c,6);txt(['v','t','a'][i%3],34+i*36.5,271,19,C.bg,700)});cap(o,'video, text, action',I,340,21)});
 grp(1,2,()=>{ttl(o,'GAIA-2: control',Y);const r=a(1,.55)>.5;[[20,.35],[128,.5],[236,.65]].forEach(([x,c])=>road(o,x,85,104,100,{rain:r,car:c,night:r}));txt('several cameras',180,215,19,I,600);op(a(1,.5),()=>['weather','road','other cars'].forEach((s,i)=>nd(o,66+i*114,290,106,48,s,Y,17)))});
 grp(2,3,()=>{txt('15B',180,110,96,R,300);txt('parameters',180,175,22,I,600);op(a(2,.5),()=>{for(let i=0;i<3;i++)road(o,20+i*110,240,100,90,{car:.3+i*.2,rain:i==2});cap(o,'same scene, small changes',Y,375,21)})});
 grp(3,4,()=>{road(o,20,90,150,130,{car:.7});road(o,190,90,150,130,{car:.7,rain:1,night:1});txt('original',95,250,20,I,600);txt('one change',265,250,20,Y,600);op(a(3,.45),()=>{txt('OK',95,310,34,G,700);txt('OK?',265,310,34,Y,700)})});
 grp(4,5,()=>{txt('?',180,130,130,BAD,300);cap(o,'is the simulator right?',I,270,25);op(a(4,.45),()=>cap(o,'the test is only as good as its world',D,325,18))})});

T('physics',[],o=>{const{a,p,grp,op,txt,arrow,box,line,g}=o;
 grp(0,1,()=>{ttl(o,'The case for',G);[['objects',.35],['depth',.5],['motion',.65]].forEach(([s,f],i)=>op(a(0,f),()=>nd(o,180,120+i*95,230,68,s,[R,B,Y][i],25)))});
 grp(1,2,()=>{ttl(o,'The case against',BAD);const u=(o.t*.35)%1;[['seen before',110,1,G,.3],['new speed',270,2,BAD,.65]].forEach(([s,y,v,c,f],i)=>op(a(1,i?.6:.2),()=>{txt(s,24,y-40,20,I,600,'left');line(24,y+30,336,y+30,D,2);dot(o,40+u*270,y,16,R);dot(o,i?40+u*150+20*Math.sin(u*9):40+u*270,i?y-14*Math.sin(u*5):y,16,'#ffffff55');txt(i?'fails':'perfect',330,y-40,22,c,700,'right')}));cap(o,'white: the prediction',D,350,17)});
 grp(2,3,()=>{ttl(o,'What it copies first');[['color',300],['size',230],['speed',150],['shape',85]].forEach(([s,w],i)=>op(a(2,.4+i*.11),()=>{const y=90+i*80;box(24,y,w,52,[R,Y,G,B][i],8);txt(s,40,y+27,23,C.bg,700,'left')}))});
 grp(3,4,()=>{line(50,340,330,340,D,2);line(50,340,50,80,D,2);for(let i=0;i<9;i++)dot(o,75+rnd(i*5)*235,110+rnd(i*3+1)*200,9,R);txt('realism →',190,372,19,D);txt('physics',56,60,19,D,500,'left');cap(o,'no link (illustration)',I,415,19)});
 grp(4,5,()=>{pic(o,40,80,130,{n:10,bx:.3+.3*Math.abs(Math.sin(o.t))});txt('watch',105,240,24,D,600);pic(o,190,80,130,{n:10,bx:.5});nd(o,255,270,100,50,'action',G,21);txt('+',255,228,26,I);op(a(4,.5),()=>cap(o,'only this one can plan',G,370,23))})});

T('choose',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o,card=(k,h,c,need,L)=>{box(24,60,312,320,U,18);box(24,60,312,70,c,18);txt(h,180,96,25,C.bg,700);txt(need,180,170,20,D,600);L.forEach((s,i)=>op(a(k,.35+i*.12),()=>txt(s,180,225+i*48,27,I,600)))};
 grp(0,1,()=>card(0,'You have a reward',R,'one task, optimized',['Dreamer','TD-MPC2','MuZero']));
 grp(1,2,()=>card(1,'Your goals change',Y,'recorded data, planning',['DINO-WM','V-JEPA 2-AC','LeWorldModel']));
 grp(2,3,()=>card(2,'You need images',B,'data, games, testing',['Cosmos','Genie','GAIA']));
 grp(3,4,()=>[['Error over long rollouts',.25],['Response to actions',.42],['Success on the task',.62]].forEach(([s,f],i)=>op(a(3,f),()=>{const y=90+i*105;box(24,y-30,312,74,i==2?G:U,14);txt((i+1)+'. '+s,180,y+8,21,i==2?C.bg:I,600)})));
 grp(4,5,()=>{pic(o,24,90,140,{n:4});pic(o,196,90,140,{n:14});txt('blurry',94,262,20,D,600);txt('beautiful',266,262,20,D,600);op(a(4,.3),()=>{txt('goal reached',94,310,21,G,700);txt('goal missed',266,310,21,BAD,700)})})});
}
