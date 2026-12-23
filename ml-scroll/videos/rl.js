// Thème Reinforcement learning. Une scène par vidéo, un groupe (grp) par temps fort.
{
const{gn,pic,emb,nd,pts,ttl,cap,bell}=SH,G='#8fe0cf',R=C.q,B=C.k,Y=C.v,U=C.up,I=C.ink,D=C.dim,BAD=C.bad;
const T=(id,tex,draw)=>SCENES['rl-'+id]={tex,draw};
const dot=(o,x,y,r,c)=>{o.g.beginPath();o.g.arc(x,y,r,0,7);o.g.fillStyle=c;o.g.fill()};
const list=(o,k,L,y0=110,dy=95)=>L.forEach(([s,f,c],i)=>o.op(o.a(k,f),()=>{o.box(24,y0-15+i*dy,312,70,U,14);o.txt(s,180,y0+21+i*dy,21,c||I,600)}));
const bar=(o,x,y,w,h,c,l,lc=I)=>{o.box(x,y,Math.max(3,w),h,c,6);if(l)o.txt(l,x+Math.max(3,w)+10,y+h/2+1,20,lc,700,'left')};
const axes=(o,lx,ly,x0=45,y0=340)=>{o.line(x0,y0,330,y0,D,2);o.line(x0,y0,x0,80,D,2);o.txt(lx,190,y0+28,17,D);o.txt(ly,x0,62,17,D,500,'left')};
// grille 5x5 : but en haut à droite, trois murs ; itérations de valeur précalculées
const W=new Set(['1,1','2,1','3,3']),GO='0,4',N=5,ok=(i,j)=>i>=0&&j>=0&&i<N&&j<N&&!W.has(i+','+j),MV=[[-1,0],[0,1],[1,0],[0,-1]];
const VI=(()=>{let V=Array.from({length:N},()=>Array(N).fill(0)),S=[V];for(let k=0;k<12;k++){V=V.map((r,i)=>r.map((_,j)=>i+','+j===GO?1:!ok(i,j)?0:Math.max(...MV.map(([a,b])=>ok(i+a,j+b)?.9*S[S.length-1][i+a][j+b]:0))));S.push(V)}return S})();
const grid=(o,x,y,s,k,{num=1,arr=0,ag}={})=>{const V=VI[Math.min(k,12)];for(let i=0;i<N;i++)for(let j=0;j<N;j++){const X=x+j*s,Y0=y+i*s;if(W.has(i+','+j)){o.box(X+1,Y0+1,s-2,s-2,'#0c060f',5);continue}o.box(X+1,Y0+1,s-2,s-2,U,5);const g=i+','+j===GO;o.op(g?1:V[i][j]*.85,()=>o.box(X+1,Y0+1,s-2,s-2,g?Y:G,5));if(g)o.txt('goal',X+s/2,Y0+s/2+1,s*.3,C.bg,700);else if(arr&&V[i][j]>0){let b=0,m=-1;MV.forEach(([a,c],q)=>{if(ok(i+a,j+c)&&V[i+a][j+c]>m){m=V[i+a][j+c];b=q}});const[a,c]=MV[b];o.arrow(X+s/2-c*s*.22,Y0+s/2-a*s*.22,X+s/2+c*s*.22,Y0+s/2+a*s*.22,I,2.5)}else if(num&&V[i][j]>0)o.txt(V[i][j].toFixed(2).slice(1),X+s/2,Y0+s/2+1,s*.32,I,600)}if(ag)dot(o,x+ag[1]*s+s/2,y+ag[0]*s+s/2,s*.26,R)};
const PATH=[[4,0],[4,1],[4,2],[3,2],[2,2],[1,2],[0,2],[0,3],[0,4]];
const walk=u=>{const q=clamp(u)*(PATH.length-1),i=Math.min(PATH.length-2,Math.floor(q)),f=ease(q-i);return[lerp(PATH[i][0],PATH[i+1][0],f),lerp(PATH[i][1],PATH[i+1][1],f)]};
const bars=(o,P,x,y,w,h,c,L)=>{const b=w/P.length;P.forEach((p,i)=>{const cc=Array.isArray(c)?c[i]:c;o.box(x+i*b+4,y-Math.max(2,p*h),b-8,Math.max(2,p*h),cc,5);if(L)o.txt(L[i],x+i*b+b/2,y+18,17,I,600)});o.line(x,y+2,x+w,y+2,D,1.5)};

T('mdp',[],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>{nd(o,180,110,170,70,'agent',R,27);nd(o,180,330,170,70,'world',B,27);op(a(0,.25),()=>{o.line(268,110,320,110,G,3);o.line(320,110,320,330,G,3);arrow(320,330,270,330,G,3);txt('action',300,220,20,G,700,'right')});op(a(0,.5),()=>{o.line(92,330,40,330,Y,3);o.line(40,330,40,110,Y,3);arrow(40,110,90,110,Y,3);txt('state, reward',54,220,20,Y,700,'left')})});
 grp(1,2,()=>{ttl(o,'Markov');[70,180,290].forEach((x,i)=>{op(i<2?1-.75*a(1,.5):1,()=>nd(o,x,150,74,60,['past','past','now'][i],i<2?U:B,20,i<2?D:C.bg));if(i<2)arrow(x+40,150,x+70,150,D,3)});op(a(1,.45),()=>{arrow(290,185,290,240,D,3);nd(o,290,275,100,56,'next',Y,21);cap(o,'the present is enough',I,380,23)})});
 grp(2,3,()=>{ttl(o,'The return');for(let i=0;i<7;i++)op(a(2,.1+i*.07),()=>{const h=170*.75**i;box(28+i*44,290-h,36,h,R,6);txt(i?'γ'+(i>1?'²³⁴⁵⁶'[i-2]:''):'1',46+i*44,312,18,I,600)});cap(o,'later rewards count less',D,360,20)});
 grp(3,4,()=>{ttl(o,'How far do you look?');[[.9,'γ = 0.9','10 steps',B],[.99,'γ = 0.99','100 steps',Y]].forEach(([g,l,s,c],i)=>op(a(3,.12+i*.35),()=>{const y=210+i*150;o.curve(x=>y-85*g**((x-30)/3),30,330,c,4,y);txt(l,330,y-95,20,c,700,'right');txt(s,330,y-68,18,I,600,'right')}))});
 grp(4,5,()=>list(o,4,[['Rewards come late',.15,BAD],['You choose your own data',.5,BAD]],140,110))});

T('bellman',[[1,2,330,String.raw`V(s)=r+\gamma V(s')`,30,.55]],o=>{const{a,p,grp,op,txt,arrow,box,line}=o;
 grp(0,1,()=>{[['V(s)','how good is this state?',B,.08],['Q(s, a)','how good is this action, here?',R,.5]].forEach(([n,d,c,f],i)=>op(a(0,f),()=>{const y=80+i*160;box(24,y,312,120,U,16);txt(n,44,y+42,34,c,700,'left');txt(d,44,y+86,19,I,500,'left')}))});
 grp(1,2,()=>{nd(o,75,150,90,90,'s',B,36);arrow(125,150,225,150,D,4);nd(o,280,150,90,90,"s'",Y,36);txt('reward',175,122,20,R,700);op(a(1,.4),()=>{txt('V = ?',75,225,24,B,700);txt('V = 8',280,225,24,Y,700)})});
 grp(2,3,()=>{nd(o,180,90,80,64,'s',B,30);[[70,.4],[180,.9],[290,.6]].forEach(([x,q],i)=>{const m=i==1&&a(2,.45)>.5;arrow(180,126,x,190,m?G:D,m?6:2.5);box(x-34,200+110*(1-q),68,110*q,m?G:U,8);txt(q.toFixed(1),x,330,22,m?G:D,700)});op(a(2,.45),()=>cap(o,'take the max',G,390,26))});
 grp(3,4,()=>{grid(o,60,60,48,12,{num:0,arr:1,ag:walk(p(3,.2,.95))});cap(o,'follow the highest Q',I,350,23);op(a(3,.65),()=>cap(o,'no model needed',G,395,22))})});

T('dp',[],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>{const k=Math.floor(p(0,.12,.9)*9);ttl(o,'Value iteration');grid(o,60,70,48,k);txt('sweep '+k,180,345,23,Y,600);cap(o,'values spread from the goal',I,392,20)});
 grp(1,2,()=>{ttl(o,'Error × γ at each sweep');for(let i=0;i<10;i++)op(a(1,.08+i*.06),()=>{const h=230*.72**i;box(30+i*31,340-h,25,h,R,5)});txt('sweeps →',180,365,18,D);cap(o,'a contraction: it must converge',G,410,20)});
 grp(2,3,()=>{const e=Math.floor(o.t/1.3)%2;nd(o,180,120,230,80,'evaluate',B,28);nd(o,180,310,230,80,'improve (greedy)',R,25);arrow(110,166,110,262,e?Y:D,e?6:3);arrow(250,262,250,166,e?D:Y,e?3:6)});
 grp(3,4,()=>{[['value iteration',14,B],['policy iteration',4,R]].forEach(([n,k,c],r)=>{const y=110+r*140;txt(n,24,y,21,c,600,'left');for(let i=0;i<k;i++)op(a(3,.05+i*.03),()=>box(24+i*(r?78:22),y+20,r?72:17,46,c,5))});cap(o,'fewer rounds, heavier rounds',I,390,20)});
 grp(4,5,()=>{txt('10¹⁷⁰',180,130,84,BAD,300);txt('legal Go positions',180,200,21,I,600);op(a(4,.45),()=>{cap(o,'you can’t visit them all',I,300,23);cap(o,'and you need the rules',D,345,20)})})});

T('td',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o,X=i=>30+i*43;
 const chain=(y,n)=>{for(let i=0;i<8;i++){if(i)line(X(i-1)+13,y,X(i)-13,y,D,2);dot(o,X(i),y,13,i==0?B:i==7?Y:i<=n?R:U)}};
 grp(0,1,()=>{ttl(o,'Monte Carlo',B);const n=Math.floor(p(0,.05,.5)*7.9);chain(150,n);txt('end',X(7),190,17,Y,600);op(a(0,.5),()=>{o.arc(X(7),X(0),130,38,Y,4,a(0,.5,1));cap(o,'the real return',Y,260,23)});op(a(0,.75),()=>cap(o,'no bias, lots of noise',I,330,22))});
 grp(1,2,()=>{ttl(o,'Temporal difference',R);chain(150,1);op(a(1,.2),()=>{o.arc(X(1),X(0),130,30,R,4,a(1,.2));cap(o,'reward + my guess of the next state',R,240,19)});op(a(1,.6),()=>cap(o,'a guess from a guess',I,320,24))});
 grp(2,3,()=>{ttl(o,'The TD error');[['expected',.55,D],['reward + next value',.85,G]].forEach(([s,v,c],i)=>{txt(s,24,105+i*95,20,I,600,'left');bar(o,24,122+i*95,300*v*a(2,.05+i*.12,.8),40,c)});op(a(2,.4),()=>{box(24+165,320,90,40,R,6);txt('surprise δ',24+165+45,385,22,R,700)})});
 grp(3,4,()=>{[['Monte Carlo',95,0,34,B],['TD',265,26,9,R]].forEach(([n,x,b,s,c],i)=>op(a(3,.05+i*.2),()=>{[70,46,22].forEach(r=>{o.g.beginPath();o.g.arc(x,200,r,0,7);o.g.strokeStyle=D;o.g.lineWidth=2;o.g.stroke()});dot(o,x,200,4,Y);for(let q=0;q<16;q++)dot(o,x+b+gn(q+i*30)*s*.8,200-b+gn(q+i*30+99)*s*.8,5,c);txt(n,x,100,22,c,700);txt(i?'biased, stable':'centered, noisy',x,305,18,I,600)}));cap(o,'yellow: the true value',D,370,17)});
 grp(4,5,()=>{line(40,200,320,200,D,4);const u=.5-.5*Math.cos(o.t*1.3);dot(o,40+280*u,200,16,Y);txt('TD',40,240,22,R,700);txt('Monte Carlo',275,240,22,B,700);txt(u<.15?'1 step':u>.85?'all steps':Math.round(1+u*20)+' steps',180,140,30,Y,600);cap(o,'n-step, TD(λ)',I,340,23)})});

const cliff=(o,y,path,c,q)=>{const s=33,x0=15;for(let i=0;i<4;i++)for(let j=0;j<10;j++){const cl=i==3&&j>0&&j<9;o.box(x0+j*s+1,y+i*s+1,s-2,s-2,cl?BAD:i==3&&j==9?Y:i==3?B:U,4)}o.txt('cliff',x0+5*s,y+3.5*s+1,16,C.bg,700);const P=path;for(let i=1;i<P.length;i++){const u=clamp(q*(P.length-1)-i+1);o.line(x0+(P[i-1][0]+.5)*s,y+(P[i-1][1]+.5)*s,x0+(P[i][0]+.5)*s,y+(P[i][1]+.5)*s,c,5,u)}};
T('qlearning',[],o=>{const{a,p,grp,op,txt,arrow}=o;
 const fan=(k,m,c)=>{nd(o,75,170,80,70,'s, a',B,24);arrow(118,170,160,170,D,3);nd(o,195,170,60,70,"s'",U,26,I);[[90,.4],[170,.9],[250,.55]].forEach(([y,q],i)=>{const on=i==m;arrow(228,170,284,y,on?c:D,on?6:2);nd(o,318,y,58,44,q.toFixed(1),on?c:U,20,on?C.bg:D)})};
 grp(0,1,()=>{fan(0,-1);cap(o,'which next action goes in the target?',I,350,19)});
 grp(1,2,()=>{ttl(o,'SARSA',Y);fan(1,2,Y);cap(o,'the action I will really take',Y,340,21);op(a(1,.6),()=>cap(o,'on-policy',I,385,24))});
 grp(2,3,()=>{ttl(o,'Q-learning',G);fan(2,1,G);cap(o,'the best action, taken or not',G,340,21);op(a(2,.6),()=>cap(o,'off-policy',I,385,24))});
 grp(3,4,()=>{txt('SARSA: safe',20,36,20,Y,700,'left');cliff(o,55,[[0,3],[0,0],[9,0],[9,3]],Y,p(3,.15,.6));txt('Q-learning: on the edge',20,238,20,G,700,'left');cliff(o,257,[[0,3],[0,2],[9,2],[9,3]],G,p(3,.55,.95))});
 grp(4,5,()=>{ttl(o,'Reuse the past');for(let i=0;i<40;i++)o.box(40+(i%10)*28.5,90+Math.floor(i/10)*40,24,34,(i+Math.floor(o.t*3))%7==0?Y:U,4);txt('old experience',180,275,20,D,600);arrow(180,295,180,325,D,3);nd(o,180,360,170,54,'Q-learning',G,24)})});

const ARM=[.3,.75,.5,.6],AC=[R,Y,G,B];
T('bandits',[],o=>{const{a,p,grp,op,txt,box,line}=o;
 grp(0,1,()=>{ARM.forEach((q,i)=>{const x=24+i*82;box(x,110,70,130,AC[i],12);box(x+10,125,50,50,C.bg,6);txt('?',x+35,151,30,AC[i],700);const on=Math.floor(o.t*1.4)%4==i;line(x+70,150,x+78,on?165:125,D,4);dot(o,x+78,on?165:125,5,D)});cap(o,'which one pays best?',I,320,24)});
 grp(1,2,()=>{axes(o,'pulls','regret');const e=p(1,.1,.7)*275;if(e>4){o.curve(x=>340-.85*(x-45),45,45+e,BAD,4);o.curve(x=>340-40*Math.log(1+(x-45)/55),45,45+e,G,5)}txt('random',220,140,19,BAD,600);txt('smart',290,245,19,G,600)});
 grp(2,3,()=>{ttl(o,'ε-greedy',R);const s=Math.floor(o.t*3),rn=rnd(s)<.2;for(let i=0;i<4;i++){const on=rn?i==Math.floor(rnd(s+9)*4):i==1;box(24+i*82,150,70,110,on?(rn?BAD:G):U,12);txt('arm '+(i+1),59+i*82,206,17,on?C.bg:D,700)}cap(o,rn?'random pull':'best known arm',rn?BAD:G,320,24)});
 const ci=(m,w,i,y0=330)=>{const x=60+i*80;line(x,y0-(m-w)*230,x,y0-(m+w)*230,AC[i],6);dot(o,x,y0-m*230,8,I)};
 grp(3,4,()=>{ttl(o,'UCB: optimism',Y);[[.3,.12],[.62,.1],[.5,.38],[.55,.15]].forEach(([m,w],i)=>{ci(m,w,i);const top=330-(m+w)*230;if(i==2)op(a(3,.45),()=>{txt('pick',220,top-18,20,G,700)})});line(30,340,330,340,D,2);cap(o,'uncertain = worth trying',I,385,21)});
 grp(4,5,()=>{ttl(o,'Thompson sampling',G);const s=Math.floor(o.t*1.2),M=[[.3,.35],[.62,.3],[.5,.6],[.55,.4]];let b=0,bv=-1;const S=M.map(([m,w],i)=>{const v=m+gn(s*4+i)*w*.28;if(v>bv){bv=v;b=i}return v});M.forEach(([m,w],i)=>{const y=125+i*62;bell(o,180+(m-.5)*300-w*150,y,w*300,40,AC[i],1,3);dot(o,180+(S[i]-.5)*300,y-4,b==i?11:6,b==i?I:AC[i])});cap(o,'draw one sample each, play the winner',I,385,18)})});

T('triad',[],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>{ttl(o,'1. Approximation',R);const s=a(0,.4,.8);o.curve(x=>250-40*Math.sin(x/45)-90*s*Math.exp(-(((x-150)/55)**2)),30,330,R,5);dot(o,150,250-40*Math.sin(150/45)-90*s,10,Y);op(s,()=>{txt('update here',150,110,18,Y,600);txt('neighbors move too',235,330,19,I,600)})});
 grp(1,2,()=>{ttl(o,'2. Bootstrapping',Y);const u=(o.t*.5)%1;dot(o,60+u*170,220,16,R);dot(o,130+u*170,170,16,Y);arrow(80+u*170,210,112+u*170,184,D,3);txt('estimate',60+u*170,262,18,R,600);txt('target',130+u*170,136,18,Y,600);cap(o,'the target runs away',I,350,23)});
 grp(2,3,()=>{ttl(o,'3. Off-policy',B);pts(o,120,200,34,34,B,{n:90});pts(o,255,230,26,26,Y,{n:14,seed:70,r:4});txt('training data',115,320,19,B,600);txt('where I go',262,320,19,Y,600);op(a(2,.6),()=>cap(o,'errors there stay',BAD,380,22))});
 grp(3,4,()=>{axes(o,'steps','Q-value');const e=p(3,.1,.75)*270;if(e>4)o.curve(x=>338-6*Math.exp((x-45)/70),45,45+e,BAD,6);op(a(3,.6),()=>txt('explodes',160,150,34,BAD,700))});
 grp(4,5,()=>list(o,4,[['Target networks',.3,G],['Replay buffer',.5,G],['Pessimistic estimates',.65,G]]))});

T('dqn',[],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>{pic(o,20,140,110,{n:12});arrow(136,195,160,195,D,3);nd(o,200,195,74,110,'conv\nnet',B,21);arrow(242,195,266,195,D,3);[['←',.4],['→',.9],['jump',.6]].forEach(([s,q],i)=>op(a(0,.45+i*.06),()=>{box(272,130+i*48,70*q,38,i==1?G:U,6);txt(s,278,150+i*48,18,i==1?C.bg:I,700,'left')}));txt('Q per action',300,300,17,D,600)});
 grp(1,2,()=>{for(let i=0;i<5;i++)pic(o,14+i*68,90,60,{n:8,bx:.5+i*.02});cap(o,'almost identical',BAD,190,22);op(a(1,.55),()=>{const u=Math.sin(o.t*4)*60;dot(o,180+u,290,22,Y);txt('target',180+u,335,19,Y,600);cap(o,'never still',BAD,395,22)})});
 grp(2,3,()=>{ttl(o,'Replay buffer',B);const s=Math.floor(o.t*1.6);for(let i=0;i<60;i++)box(30+(i%12)*25.5,80+Math.floor(i/12)*32,21,27,rnd(i+s*61)<.12?Y:U,4);arrow(180,250,180,290,D,3);nd(o,180,325,200,54,'random batch',Y,23)});
 grp(3,4,()=>{ttl(o,'Target network',Y);nd(o,95,180,140,84,'network',R,24);nd(o,265,180,140,84,'frozen\ncopy',U,22,I);const c=(o.t%4)<.6;arrow(168,180,192,180,c?Y:'#5a4a63',c?7:3);txt(c?'copy!':'',180,110,24,Y,700);txt('learns',95,250,19,R,600);txt('gives targets',265,250,19,I,600);cap(o,'refreshed from time to time',D,340,19)});
 grp(4,5,()=>{txt('49',180,120,110,R,300);txt('Atari games, same settings',180,200,21,I,600);op(a(4,.6),()=>{txt('limit',180,290,18,D,600);txt('discrete actions only',180,325,25,BAD,600)})})});

T('rainbow',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o;
 grp(0,1,()=>{ttl(o,'The max is too optimistic',BAD,36,21);const s=a(0,.45,.8);line(30,220,330,220,G,3);txt('true value',330,242,17,G,600,'right');for(let i=0;i<8;i++){const h=gn(i+3)*42;const mx=i==[0,1,2,3,4,5,6,7].reduce((b,q)=>gn(q+3)>gn(b+3)?q:b,0);dot(o,50+i*37,220-h,mx&&s>.5?14:9,mx&&s>.5?BAD:B)}op(s,()=>cap(o,'the luckiest error wins',BAD,340,23))});
 grp(1,2,()=>{ttl(o,'Double DQN',Y);nd(o,95,150,140,80,'network A',R,23);txt('picks',95,215,22,R,700);arrow(170,150,194,150,D,4,a(1,.4));op(a(1,.45),()=>{nd(o,265,150,140,80,'network B',Y,23);txt('evaluates',265,215,22,Y,700)});op(a(1,.7),()=>cap(o,'they rarely make the same error',I,330,19))});
 grp(2,3,()=>{ttl(o,'Dueling',B);nd(o,75,210,100,80,'state',B,23);arrow(130,195,170,145,D,3);arrow(130,225,170,275,D,3);nd(o,225,130,100,56,'V(s)',Y,25);nd(o,225,290,100,56,'A(s, a)',R,24);arrow(280,140,308,190,D,3);arrow(280,280,308,232,D,3);txt('Q',326,212,34,G,700)});
 grp(3,4,()=>{ttl(o,'Prioritized replay',R);const E=[.2,.9,.35,.6,.1,.75,.25,.5];E.forEach((e,i)=>{box(28+i*39,300-190*e,32,190*e,e>.7?R:e>.45?'#b76a7d':U,5)});line(24,303,336,303,D,2);txt('TD error of each memory',180,330,18,D);cap(o,'red: replayed most often',R,385,20)});
 grp(4,5,()=>{const h=a(4,.55);op(1-h,()=>{ttl(o,'Predict the distribution',G);for(let i=0;i<17;i++){const x=(i-8)/2.6,q=.55*Math.exp(-((x+1.6)**2))+.9*Math.exp(-(((x-1.5)/.8)**2));box(22+i*18.8,290-170*q,15,170*q+2,G,3)}txt('return',180,320,18,D)});op(h,()=>{['#ff8fa3','#ffb48a','#ffd98a','#8fe0cf','#8fd0ff','#b9b4ff'].forEach((c,i)=>{o.g.beginPath();o.g.arc(180,300,170-i*20,Math.PI,Math.PI*(1+a(4,.6,1)));o.g.strokeStyle=c;o.g.lineWidth=17;o.g.stroke()});cap(o,'Rainbow',I,360,32)})})});

const sm=z=>softmax(z);
T('pg',[[1,2,110,String.raw`\nabla\,\mathbb E[G]\;=\;\mathbb E\big[\,G\,\nabla\log\pi\,\big]`,25,.2]],o=>{const{a,p,grp,op,txt,arrow,box,line}=o,L=['←','↑','→'];
 grp(0,1,()=>{pic(o,20,100,90);arrow(115,145,140,145,D,3);nd(o,190,145,90,70,'policy',R,23);arrow(240,145,262,145,D,3);bars(o,[.2,.5,.3],262,180,90,100,B,L);op(a(0,.55),()=>{nd(o,180,310,260,64,'world: not differentiable',U,20,I);line(60,350,300,270,BAD,5)})});
 grp(1,2,()=>{op(a(1,.5),()=>{nd(o,180,250,290,70,'no gradient through the world',G,19)})});
 grp(2,3,()=>{const s=Math.sin(p(2,.1,.95)*Math.PI*2),good=s>=0;ttl(o,good?'Good episode':'Bad episode',good?G:BAD);bars(o,sm([.2,.6+1.6*s,.4]),50,300,260,210,[U,good?G:BAD,U],L);cap(o,good?'more likely':'less likely',good?G:BAD,380,27)});
 grp(3,4,()=>list(o,3,[['Continuous actions',.2,G],['Random policies',.45,G],['No model',.7,G]]));
 grp(4,5,()=>{ttl(o,'High variance',BAD);const q=Math.floor(p(4,.05,.8)*22);for(let i=0;i<q;i++){const an=clamp(-.6+gn(i+5)*.75,-1.7,.5);arrow(70,270,70+Math.cos(an)*150,270+Math.sin(an)*150,'#7a6488',2)}arrow(70,270,70+Math.cos(-.6)*200,270+Math.sin(-.6)*200,G,6);txt('true gradient',240,110,19,G,600);cap(o,'each sample points somewhere else',D,410,18)})});

T('actor',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o,V=[100,104,110,102],H=v=>(v-95)*13;
 grp(0,1,()=>{ttl(o,'All returns are positive');V.forEach((v,i)=>{const x=38+i*76;box(x,300-v*1.9,56,v*1.9,B,7);txt(v,x+28,300-v*1.9-16,20,I,700);op(a(0,.45),()=>arrow(x+28,355,x+28,322,G,4))});cap(o,'so everything is pushed up',BAD,395,21)});
 grp(1,2,()=>{ttl(o,'Subtract the average');line(24,220,336,220,Y,3);txt('average: 104',24,200,17,Y,600,'left');V.forEach((v,i)=>{const d=v-104,x=38+i*76;const h=d*17*a(1,.25,.8);op(1,()=>box(x,d>0?220-h:220,56,Math.max(3,Math.abs(h)),d>0?G:d<0?BAD:D,6));txt((d>0?'+':'')+d,x+28,d>0?220-h-18:220+Math.abs(h)+20,21,d>0?G:d<0?BAD:D,700)});cap(o,'better up, worse down',I,370,23)});
 grp(2,3,()=>{[['bias','unchanged',G,.1],['variance','lower',G,.45]].forEach(([n,s,c,f],i)=>op(a(2,f),()=>{const y=110+i*130;txt(n,30,y,26,I,600,'left');txt(s,330,y,28,c,700,'right');line(30,y+45,330,y+45,U,2)}));op(a(2,.7),()=>cap(o,'if the baseline ignores the action',D,370,18))});
 grp(3,4,()=>{ttl(o,'The advantage');box(60,250,90,100,B,8);txt('V(s)',105,300,24,C.bg,700);txt('usual',105,375,19,B,600);box(210,250,90,100,B,8);const h=90*a(3,.35,.8);box(210,250-h,90,h,G,8);op(a(3,.5),()=>txt('A',255,250-h/2,34,C.bg,700));txt('this action',255,375,19,G,600);line(60,250,300,250,Y,2)});
 grp(4,5,()=>{nd(o,95,150,150,84,'actor',G,28);nd(o,265,150,150,84,'critic',Y,28);txt('acts',95,215,20,I,600);txt('judges',265,215,20,I,600);op(a(4,.45),()=>{o.arc(265,95,100,28,Y,4,a(4,.45));txt('advantage',180,50,20,Y,700)});nd(o,180,335,200,56,'world',B,24);arrow(95,235,140,300,D,3);arrow(220,300,265,235,D,3)})});

T('gae',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o,ch=(y,n)=>{for(let i=0;i<8;i++){const x=30+i*43;if(i)line(x-30,y,x-13,y,D,2);dot(o,x,y,13,i<=n?G:U)}};
 grp(0,1,()=>{ttl(o,'One step');ch(130,1);txt('real',55,175,18,G,600);nd(o,235,200,190,50,'critic’s guess',Y,20);cap(o,'low variance, maybe biased',I,320,22)});
 grp(1,2,()=>{ttl(o,'Full return');ch(130,8);txt('all real rewards',180,180,20,G,600);cap(o,'no bias, lots of noise',I,320,22)});
 grp(2,3,()=>{ttl(o,'Mix every horizon');for(let i=0;i<9;i++)op(a(2,.15+i*.06),()=>{const h=200*.72**i;box(30+i*34,300-h,28,h,`hsl(${350-i*22} 90% 78%)`,5)});txt('1 step',44,322,17,D);txt('longer →',280,322,17,D);cap(o,'each step further: × λ',Y,380,23)});
 grp(3,4,()=>{const n=7,q=p(3,.3,.9)*n;ttl(o,'One backward pass');for(let i=0;i<n;i++){const x=44+i*45;nd(o,x,160,38,44,'δ',B,24);op(clamp(q-(n-1-i)),()=>{nd(o,x,270,38,44,'A',G,23);arrow(x,186,x,244,D,2);if(i<n-1)arrow(x+24+19,300,x+4,300,Y,3)})}cap(o,'A = δ + γλ · next A',I,370,24)});
 grp(4,5,()=>{line(40,190,320,190,D,4);dot(o,40+280*.95*a(4,.35,1.4),190,16,Y);txt('λ = 0',40,235,21,R,700);txt('λ = 1',320,235,21,B,700);txt('TD',40,262,18,D);txt('Monte Carlo',290,262,18,D);op(a(4,.6),()=>txt('0.95',180,110,70,Y,300))})});

T('trpo',[],o=>{const{a,p,grp,op,txt,arrow,box,line,g}=o,hill=x=>x<235?330-190*Math.exp(-(((x-225)/95)**2)):330-190*Math.exp(-(((x-225)/95)**2))+Math.min(195,(x-235)*9);
 grp(0,1,()=>{g.beginPath();g.rect(0,0,360,420);g.save();g.clip();o.curve(hill,20,300,B,5);g.restore();const u=p(0,.05,.6),x=u<.75?lerp(50,205,u/.75):lerp(205,268,(u-.75)/.25);dot(o,x,Math.min(400,hill(x)-13),12,u>.9?BAD:R);txt('performance',70,90,18,D);op(a(0,.6),()=>cap(o,'bad policy → bad data',BAD,425,22))});
 grp(1,2,()=>{ttl(o,'Same step in weights');[['small change',95,.2],['huge change',265,1.7]].forEach(([s,x,d],i)=>op(a(1,.1+i*.35),()=>{bell(o,x-75,250,120,100,D,1,3);bell(o,x-75+d*28,250,120,100,i?BAD:G,1,4);txt(s,x,290,20,i?BAD:G,600);txt('Δθ = 0.1',x,110,20,Y,600)}));cap(o,'gray: old policy',D,370,17)});
 grp(2,3,()=>{ttl(o,'The trust region',Y);g.beginPath();g.ellipse(150,240,85,60,-.4,0,7);g.fillStyle='#ffd98a26';g.fill();g.strokeStyle=Y;g.lineWidth=3;g.stroke();dot(o,150,240,9,B);txt('old',150,270,18,B,600);arrow(150,240,216,200,G,6,a(2,.4));g.setLineDash([5,6]);line(216,200,318,120,D,2);g.setLineDash([]);dot(o,320,118,8,BAD);txt('too far',300,95,18,BAD,600);cap(o,'KL(old, new) ≤ δ',Y,390,24)});
 grp(3,4,()=>{ttl(o,'Importance sampling');bell(o,30,260,200,130,D);bell(o,110,260,220,120,G);txt('old: data',90,295,19,D,600);txt('new: wanted',250,295,19,G,600);op(a(3,.45),()=>cap(o,'weight = new / old',Y,370,26))});
 grp(4,5,()=>list(o,4,[['Reliable, well grounded',.05,G],['Second-order: heavy',.45,BAD]],140,110))});

const clipP=(o,k,sg)=>{const{a,p,op,txt,line}=o,X=r=>40+(r-.4)*235,Y0=v=>230-v*150*1;o.line(30,230,335,230,D,1.5);o.g.setLineDash([5,6]);[.8,1.2].forEach(r=>{line(X(r),90,X(r),340,D,1.5);txt(r.toFixed(1),X(r),362,18,I,600)});o.g.setLineDash([]);const f=x=>{const r=(x-40)/235+.4,c=clamp(r,.8,1.2);return sg>0?Y0((Math.min(r,c)-1)*1.2+.25):Y0((Math.min(-r,-c)+1)*1.2-.05)};const e=p(k,.12,.55)*290;if(e>4){o.op(.4,()=>o.curve(x=>{const r=(x-40)/235+.4;return sg>0?Y0((r-1)*1.2+.25):Y0((-r+1)*1.2-.05)},40,40+e,D,3));o.curve(f,40,40+e,sg>0?G:BAD,6)}txt('ratio new / old',185,392,18,D)};
T('ppo',[[0,1,250,String.raw`\rho=\frac{\color{#8fe0cf}\pi_{\text{new}}(a|s)}{\color{#b8a6c0}\pi_{\text{old}}(a|s)}`,40,.35]],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>{ttl(o,'The ratio');nd(o,95,120,120,54,'old: 20%',U,20,D);arrow(162,120,194,120,D,3);nd(o,265,120,120,54,'new: 26%',G,20);op(a(0,.7),()=>cap(o,'here: 1.3',Y,370,28))});
 grp(1,2,()=>{ttl(o,'Good action',G);clipP(o,1,1);op(a(1,.6),()=>txt('flat: no more gain',240,75,18,G,600))});
 grp(2,3,()=>{ttl(o,'Bad action',BAD);clipP(o,2,-1);op(a(2,.6),()=>txt('flat: no more gain',115,75,18,I,600))});
 grp(3,4,()=>{ttl(o,'min(clipped, unclipped)');[['went too far, good','stop pushing',G,.2],['went the wrong way','still corrected',Y,.55]].forEach(([s,r,c,f],i)=>op(a(3,f),()=>{const y=90+i*145;box(24,y,312,115,U,16);txt(s,180,y+38,20,I,600);txt(r,180,y+80,26,c,700)}))});
 grp(4,5,()=>{nd(o,180,90,220,60,'one batch of data',B,22);for(let i=0;i<4;i++)op(a(4,.1+i*.07),()=>{arrow(180,122,60+i*80,178,D,2.5);nd(o,60+i*80,205,64,46,'×'+(i+1),R,22)});txt('several epochs',180,255,20,I,600);op(a(4,.55),()=>{nd(o,95,340,140,60,'robots',Y,24);nd(o,265,340,140,60,'LLMs',G,24)})})});

T('ppodetails',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o;
 grp(0,1,()=>{ttl(o,'Same algorithm on paper');line(45,340,330,340,D,2);line(45,340,45,80,D,2);const e=p(0,.05,.6)*280;if(e>4){o.curve(x=>340-220*(1-Math.exp(-(x-45)/80))-6*Math.sin(x/7),45,45+e,G,5);o.curve(x=>340-70*(1-Math.exp(-(x-45)/110))-6*Math.sin(x/6),45,45+e,BAD,5)}txt('all the details',240,95,19,G,600);txt('only the clip',255,245,19,BAD,600);cap(o,'(illustration)',D,375,15)});
 grp(1,2,()=>{ttl(o,'Normalize');const s=a(1,.25,1.2);[['advantages',R],['observations',B],['rewards',Y]].forEach(([n,c],i)=>{const y=150+i*95;txt(n,24,y-20,19,c,600,'left');bell(o,lerp([10,150,60][i],150,s),y+30,lerp([300,90,220][i],150,s),60,c,1,4)})});
 grp(2,3,()=>{ttl(o,'Start neutral');bars(o,[.08,.72,.05,.15],24,230,150,150,BAD);bars(o,[.26,.25,.24,.25],186,230,150,150,G);txt('normal init',99,265,19,BAD,600);txt('tiny init',261,265,19,G,600);op(a(2,.5),()=>cap(o,'no early bias toward one action',I,345,19))});
 grp(3,4,()=>{[['parallel environments',.05],['small entropy bonus',.35],['clip the gradients',.55],['decay the learning rate',.75]].forEach(([s,f],i)=>op(a(3,f),()=>{const y=85+i*80;dot(o,42,y,13,G);txt('✓',42,y+1,17,C.bg,700);txt(s,70,y,23,I,600,'left')}))});
 grp(4,5,()=>[['KL old / new','small',.2,.15],['clip fraction','10 to 30%',.4,.4],['explained variance','near 1',.9,.65]].forEach(([n,r,v,f],i)=>op(a(4,f),()=>{const y=85+i*110;txt(n,24,y,21,I,600,'left');txt(r,336,y,18,G,600,'right');box(24,y+20,312,22,U,8);box(24,y+20,312*v,22,[Y,B,G][i],8)})))});

T('ddpg',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o,q=x=>330-170*Math.exp(-(((x-210)/60)**2))-50*Math.exp(-(((x-80)/40)**2));
 grp(0,1,()=>{ttl(o,'The actor climbs Q');o.curve(q,25,335,Y,5);const x=lerp(120,210,a(0,.4,2));dot(o,x,q(x)-13,12,G);txt('actor’s action',x,q(x)-42,18,G,600);txt('Q(s, a)',300,215,20,Y,600);txt('action →',180,365,18,D)});
 grp(1,2,()=>{ttl(o,'But it finds the errors',BAD);o.curve(q,25,335,G,3);o.curve(x=>q(x)-210*Math.exp(-(((x-300)/14)**2)),25,335,Y,4);const x=lerp(210,300,a(1,.45,1));dot(o,x,q(x)-210*Math.exp(-(((x-300)/14)**2))-13,12,BAD);txt('real Q',70,245,18,G,600);op(a(1,.6),()=>txt('fake peak',225,120,20,BAD,700))});
 grp(2,3,()=>{ttl(o,'1. Twin critics: take the min');[['critic 1',.85,Y],['critic 2',.6,B]].forEach(([n,v,c],i)=>{txt(n,24,110+i*95,20,c,600,'left');bar(o,24,126+i*95,290*v*a(2,.1+i*.1,.8),44,c)});op(a(2,.5),()=>{o.g.setLineDash([6,6]);line(24+174,95,24+174,320,G,3);o.g.setLineDash([]);txt('min',198,345,26,G,700)})});
 grp(3,4,()=>{ttl(o,'2. Delay the actor');for(let i=0;i<8;i++){const x=40+i*40;op(p(3,.05,.7)*8>i?1:.15,()=>{nd(o,x,160,32,60,'C',Y,20);if(i%2)nd(o,x,250,32,60,'A',G,20)})}txt('critic: every step',180,330,20,Y,600);txt('actor: every other step',180,365,20,G,600)});
 grp(4,5,()=>{ttl(o,'3. Smooth the target');const s=a(4,.35,1.2);o.curve(x=>300-lerp(200,75,s)*Math.exp(-(((x-180)/lerp(12,48,s))**2))-30*Math.sin(x/40)*.6,25,335,Y,5);op(s,()=>cap(o,'narrow peaks disappear',G,375,22))})});

T('sac',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o;
 grp(0,1,()=>{nd(o,180,120,250,76,'reward',Y,30);op(a(0,.25),()=>{txt('+',180,192,38,I,300);nd(o,180,265,250,76,'entropy',B,30)});op(a(0,.6),()=>cap(o,'succeed, but stay random',I,370,23))});
 grp(1,2,()=>{pts(o,40,215,1,1,R,{n:1,r:12});o.box(145,170,60,90,U,8);txt('wall',175,216,18,D);dot(o,322,215,12,Y);const f=(s,c,w)=>{o.g.beginPath();o.g.moveTo(52,215);o.g.bezierCurveTo(110,215+s*165,240,215+s*165,310,215);o.g.strokeStyle=c;o.g.lineWidth=w;o.g.stroke()};f(-1,G,5);op(a(1,.3),()=>f(1,G,5));txt('keep both routes',180,60,22,G,600);op(a(1,.6),()=>{line(150,75,200,125,BAD,6);line(200,75,150,125,BAD,6);cap(o,'one closes? use the other',I,390,21)})});
 grp(2,3,()=>{const u=.5-.5*Math.cos(o.t*1.4),al=.05+u*2.5;bars(o,sm([.4,1.2,.7,.1].map(z=>z*2.2/al)),40,280,280,190,B);txt('α '+(u>.5?'high':'low'),180,60,28,Y,600);line(60,345,300,345,U,6);dot(o,60+240*u,345,14,Y);cap(o,u>.5?'more random':'more decided',I,400,21)});
 grp(3,4,()=>list(o,3,[['Twin critics',.05,Y],['Stochastic actor',.3,G],['Reparameterization trick',.55,B]]));
 grp(4,5,()=>{[['PPO','cheap, parallel samples',B,.1],['SAC','expensive samples',R,.55]].forEach(([n,d,c,f],i)=>op(a(4,f),()=>{const y=80+i*160;box(24,y,312,130,c,18);txt(n,180,y+48,40,C.bg,700);txt(d,180,y+98,21,C.bg,600)}))})});

T('offline',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o,tq=x=>300-120*Math.exp(-(((x-130)/50)**2)),hq=x=>tq(x)-(x>180?.0105*(x-180)**2:0);
 const base=(k)=>{o.g.fillStyle='#8fd0ff22';o.g.fillRect(60,70,130,240);txt('data',125,92,19,B,600);for(let i=0;i<12;i++)dot(o,70+rnd(i)*110,tq(70+rnd(i)*110)+gn(i)*6,5,B);line(25,312,335,312,D,2);txt('actions',180,335,18,D)};
 grp(0,1,()=>{base();o.curve(tq,25,335,G,3);txt('real Q',60,240,17,G,600);op(a(0,.45),()=>{o.curve(hq,150,330,BAD,5);txt('max: here!',275,60,20,BAD,700)})});
 grp(1,2,()=>{base();o.curve(tq,25,335,G,3);o.curve(hq,150,330,BAD,5);op(a(1,.35),()=>cap(o,'nothing corrects it',BAD,390,26))});
 grp(2,3,()=>{ttl(o,'Stay close to the data');pts(o,180,210,45,45,B,{n:120});o.g.beginPath();o.g.arc(180,210,95,0,7);o.g.strokeStyle=Y;o.g.lineWidth=4;o.g.stroke();op(a(2,.4),()=>{arrow(180,210,245,165,G,6);dot(o,315,110,9,BAD);txt('unknown',300,85,18,BAD,600)});cap(o,'pessimism',Y,380,28)});
 grp(3,4,()=>{ttl(o,'CQL');base();const s=a(3,.3,1.4);o.curve(x=>lerp(hq(x),tq(x)+(x>185?.0004*(x-185)**2:0),s),25,330,Y,5);op(s,()=>{arrow(290,150,290,235,R,5);txt('push down',285,130,19,R,700)})});
 grp(4,5,()=>{ttl(o,'Stitching');const s=a(4,.45,1.2);line(40,330,180,220,B,5);line(180,220,330,300,'#5a7a92',4);line(40,120,180,220,'#8a7a55',4);line(180,220,320,100,Y,5);op(s,()=>{line(40,330,180,220,G,9);line(180,220,320,100,G,9)});dot(o,40,330,11,R);dot(o,320,100,13,Y);txt('goal',320,72,18,Y,600);dot(o,180,220,8,I);cap(o,'best half + best half',G,400,22)})});

T('iql',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o,D0=[.3,.45,.5,.62,.4,.85,.55,.35];
 grp(0,1,()=>{ttl(o,'IQL: only seen actions');D0.forEach((v,i)=>dot(o,45+i*38,310-v*220,10,v>.8?G:B));op(a(0,.45),()=>{o.g.setLineDash([6,6]);line(30,310-.78*220,335,310-.78*220,G,3);o.g.setLineDash([]);txt('high value among them',180,95,19,G,600)});line(30,318,335,318,D,2);cap(o,'actions in the data',D,345,18)});
 grp(1,2,()=>{ttl(o,'Expectile: a lopsided loss');const q=p(1,.05,.5)*290;if(q>4)o.curve(x=>{const u=(x-180)/45;return 330-(u>0?.9:.1)*u*u*24},35,Math.min(35+q,325),Y,6);line(180,90,180,335,D,1.5);op(a(1,.5),()=>{txt('too low:',270,365,18,D,600);txt('punished',270,390,20,R,700);txt('too high:',90,365,18,D,600);txt('almost free',90,390,20,G,700)})});
 grp(2,3,()=>{ttl(o,'Copy, with weights');D0.forEach((v,i)=>{const r=4+v**4*34*a(2,.2,1);dot(o,38+i*41,210,r,v>.8?G:B)});cap(o,'bigger = copied more',I,330,22)});
 grp(3,4,()=>{ttl(o,'Decision Transformer');const L=[['90',Y,'return'],['s',B,'state'],['a',G,'action']];for(let i=0;i<6;i++)op(a(3,.35+i*.07),()=>{const[l,c]=L[i%3];nd(o,42+i*55,170,48,58,i==3?'70':l,c,22)});L.forEach(([,c,n],i)=>txt(n,80+i*100,235,19,c,600));op(a(3,.7),()=>cap(o,'a trajectory is a sentence',I,330,22))});
 grp(4,5,()=>{nd(o,75,130,110,66,'“give me\n90”',Y,20);arrow(134,130,160,130,D,3);nd(o,225,130,120,66,'transformer',R,19);arrow(288,130,310,130,D,3);nd(o,332,130,40,50,'a',G,24);op(a(4,.4),()=>list(o,4,[['Weak at stitching',.4,BAD],['Fooled by lucky episodes',.65,BAD]],255,90))})});

T('imitation',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o,ex=x=>210-55*Math.sin((x-30)/65),dr=x=>ex(x)-.0017*(x-30)**2;
 grp(0,1,()=>{ttl(o,'Behavior cloning');nd(o,75,180,100,70,'state',B,24);arrow(130,180,156,180,D,4);nd(o,200,180,80,70,'net',R,24);arrow(245,180,268,180,D,4);nd(o,312,180,80,70,'action',G,20);cap(o,'copy the expert',I,320,25)});
 grp(1,2,()=>{ttl(o,'Drift',BAD);o.curve(ex,30,330,G,5);const e=p(1,.1,.85)*300;if(e>4)o.curve(dr,30,30+e,BAD,5);txt('expert',300,310,19,G,600);txt('copy',300,55,19,BAD,600);op(a(1,.5),()=>cap(o,'states never seen in training',I,390,20))});
 grp(2,3,()=>{o.line(45,340,330,340,D,2);o.line(45,340,45,80,D,2);txt('task length',190,368,17,D);txt('total error',45,62,17,D,500,'left');const e=p(2,.05,.6)*270;if(e>4){o.curve(x=>340-240*((x-45)/270)**2,45,45+e,BAD,6);o.curve(x=>340-70*(x-45)/270,45,45+e,G,5)}txt('T²',245,130,36,BAD,700);txt('T',318,248,30,G,700)});
 grp(3,4,()=>{ttl(o,'DAgger',G);const h=Math.floor(p(3,.02,.98)*3.99),P=[[180,105,'run my policy',R],[270,235,'ask the expert',Y],[180,365,'add the data',B],[90,235,'retrain',G]];P.forEach(([x,y,l,c],i)=>{const n=P[(i+1)%4],dx=n[0]-x,dy=n[1]-y;op(.5,()=>arrow(x+dx*.36,y+dy*.36,x+dx*.66,y+dy*.66,I,3));nd(o,x,y,150,54,l,h==i?c:U,19,h==i?C.bg:D)})});
 grp(4,5,()=>{nd(o,180,100,250,60,'needs an expert on call',U,20,BAD);op(a(4,.4),()=>{txt('one action at a time',24,200,18,D,600,'left');for(let i=0;i<12;i++)box(24+i*26,215,21,34,R,5);txt('chunks of actions',24,295,18,G,600,'left');for(let i=0;i<3;i++)box(24+i*104,310,99,34,G,6);cap(o,'12 decisions, or 3',I,390,22)})})});

T('irl',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o;
 grp(0,1,()=>{[['RL','reward','behavior',Y,G],['Inverse RL','behavior','reward',G,Y]].forEach(([t,x,y,c,d],i)=>op(a(0,i*.35),()=>{const Y0=115+i*160;txt(t,180,Y0-50,23,I,600);nd(o,85,Y0+15,130,66,x,c,24);arrow(154,Y0+15,204,Y0+15,D,5);nd(o,275,Y0+15,130,66,y,d,24)}))});
 grp(1,2,()=>{txt('reward = 0',180,130,48,Y,300);op(a(1,.35),()=>cap(o,'explains any behavior',BAD,230,26));op(a(1,.65),()=>cap(o,'so the data is not enough',I,310,21))});
 grp(2,3,()=>{ttl(o,'Maximum entropy',B);for(let i=0;i<9;i++){const h=230*Math.exp(-i*.55)*a(2,.35,1);box(30+i*34,320-h,28,h+2,i<2?G:B,5)}txt('good trajectories',85,350,18,G,600);txt('bad ones',290,350,18,D,600);cap(o,'exponentially more likely',I,400,20)});
 grp(3,4,()=>{ttl(o,'GAIL');nd(o,75,130,110,60,'expert',Y,23);nd(o,75,290,110,60,'agent',R,23);arrow(134,140,190,190,D,3);arrow(134,280,190,230,D,3);nd(o,255,210,140,76,'discriminator',B,19);txt('who is who?',255,150,18,B,600);op(a(3,.55),()=>{arrow(230,254,138,312,G,4);txt('fool it',210,325,22,G,700)})});
 grp(4,5,()=>{txt('human preferences',180,70,20,D,600);nd(o,95,130,140,66,'answer A',G,22);nd(o,265,130,140,66,'answer B',U,22,D);txt('>',180,131,34,Y,700);op(a(4,.35),()=>{arrow(180,175,180,215,D,3);nd(o,180,252,220,62,'reward model',Y,25)});op(a(4,.65),()=>{arrow(180,290,180,325,D,3);nd(o,180,360,220,58,'language model',R,24)})})});

T('curiosity',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o;
 grp(0,1,()=>{ttl(o,'Novelty = reward');for(let i=0;i<8;i++)for(let j=0;j<8;j++){const d=Math.hypot(i-7,j),e=p(0,.05,.9)*11;box(68+j*28,70+i*28,25,25,d<e-1?'#4a3a55':d<e+.3?Y:'#0c060f',4)}cap(o,'go where it’s new',Y,335,24)});
 grp(1,2,()=>{ttl(o,'Count the visits');[1,4,9,25,100].forEach((n,i)=>op(a(1,.1+i*.1),()=>{const h=220/Math.sqrt(n);box(34+i*62,310-h,48,h,Y,6);txt(n,58+i*62,332,19,I,600)}));txt('visits',180,360,17,D);cap(o,'bonus ∝ 1 / √visits',I,405,21)});
 grp(2,3,()=>{ttl(o,'Prediction error');pic(o,24,110,120,{bx:.3});pic(o,216,110,120,{bx:.8});txt('predicted',84,255,18,D,600);txt('real',276,255,18,D,600);txt('≠',180,172,46,R,600);op(a(2,.5),()=>cap(o,'surprised: must be new',Y,340,23))});
 grp(3,4,()=>{ttl(o,'The noisy TV',BAD);box(75,75,210,160,'#120915',14);for(let i=0;i<13;i++)for(let j=0;j<18;j++)box(84+j*10.7,84+i*11,10,10.4,`hsl(280 8% ${rnd(i*37+j*11+Math.floor(o.t*14)*5)*90}%)`,1);dot(o,180,300,22,R);dot(o,172,295,4,C.bg);dot(o,188,295,4,C.bg);cap(o,'never predictable, never boring',BAD,380,20)});
 grp(4,5,()=>{ttl(o,'RND',G);pic(o,20,170,80);arrow(105,195,142,150,D,3);arrow(105,225,142,270,D,3);nd(o,205,145,120,64,'random\nnetwork',U,20,I);txt('fixed',205,95,17,D,600);nd(o,205,275,120,64,'student',G,22);txt('learns',205,325,17,G,600);emb(o,305,110,5,B,4);emb(o,305,240,5,G,a(4,.5)>.5?4:9);op(a(4,.55),()=>cap(o,'gap = novelty',Y,395,25))})});

T('shaping',[],o=>{const{a,p,grp,op,txt,arrow,box,line,g}=o;
 grp(0,1,()=>{ttl(o,'Reward hacking',BAD);g.beginPath();g.ellipse(180,210,140,95,0,0,7);g.strokeStyle='#3b5f7d';g.lineWidth=46;g.stroke();const u=o.t*2.6;for(let i=0;i<3;i++){const an=i*2.1;dot(o,100+Math.cos(an)*20,135+Math.sin(an)*20,6,Y)}g.save();g.translate(100+Math.cos(u)*20,135+Math.sin(u)*20);g.rotate(u+1.57);box(-13,-7,26,14,R,7);g.restore();txt('finish',262,210,18,G,700);line(300,185,300,235,G,5);op(a(0,.5),()=>cap(o,'spins for bonuses, never finishes',BAD,385,20))});
 grp(1,2,()=>{ttl(o,'Potential shaping',G);grid(o,60,60,48,12,{num:1,ag:walk(p(1,.2,.95))});op(a(1,.35),()=>cap(o,'bonus = γΦ(next) − Φ(now)',Y,345,21));op(a(1,.65),()=>cap(o,'same optimal policy',G,390,22))});
 grp(2,3,()=>{const s=a(2,.25,1);dot(o,50,300,12,R);txt('A',300,90,30,Y,700);g.setLineDash([5,6]);line(50,300,290,105,D,2);g.setLineDash([]);line(50,300,lerp(50,260,s),lerp(300,290,s),R,5);op(s,()=>{dot(o,262,290,14,G);txt('B',262,325,28,G,700)});op(a(2,.5),()=>txt('missed A',235,60,20,BAD,700));op(a(2,.7),()=>cap(o,'but a perfect way to reach B',G,400,21))});
 grp(3,4,()=>{nd(o,180,110,270,70,'goal: A   →   failed',U,24,BAD);arrow(180,150,180,205,Y,5,a(3,.2));op(a(3,.3),()=>txt('relabel',215,178,19,Y,700,'left'));op(a(3,.4),()=>nd(o,180,250,270,70,'goal: B   →   success',G,24));op(a(3,.65),()=>cap(o,'every failure teaches',I,365,24))});
 grp(4,5,()=>{[['SAC, TD3, DQN','yes',G,.2],['PPO','no',BAD,.5]].forEach(([n,s,c,f],i)=>op(a(4,f),()=>{const y=120+i*120;box(24,y-40,312,84,U,14);txt(n,44,y+2,25,I,600,'left');txt(s,316,y+2,28,c,700,'right')}));cap(o,'HER needs off-policy',Y,370,23)})});

T('choose',[],o=>{const{a,p,grp,op,txt,box,line}=o,card=(k,h,c,L)=>{box(24,60,312,320,U,18);box(24,60,312,78,c,18);txt(h,180,100,24,C.bg,700);L.forEach(([s,d,f],i)=>op(a(k,f),()=>{txt(s,180,195+i*95,32,I,700);txt(d,180,228+i*95,18,D,600)}))};
 grp(0,1,()=>card(0,'Discrete actions',B,[['PPO','fast simulator',.3],['DQN, Rainbow','reuse the data',.6]]));
 grp(1,2,()=>card(1,'Continuous actions',Y,[['PPO','thousands of simulations',.2],['SAC, TD3','expensive samples',.6]]));
 grp(2,3,()=>card(2,'No interaction',R,[['CQL, IQL','mixed-quality data',.2],['Imitation','expert data',.6]]));
 grp(3,4,()=>[['tiny environment first',.2],['reward scale',.45],['episode endings',.55],['observations',.68]].forEach(([s,f],i)=>op(a(3,f),()=>{const y=85+i*80;dot(o,42,y,14,Y);txt(i+1,42,y+1,17,C.bg,700);txt(s,72,y,24,I,600,'left')})));
 grp(4,5,()=>{axes(o,'steps','score');const e=p(4,.05,.6)*280;for(let k=0;k<6;k++){const A=[230,60,95,40,130,75][k];if(e>4)o.op(k?.75:1,()=>o.curve(x=>338-A*(1-Math.exp(-(x-45)/90))-5*Math.sin(x/(6+k)),45,45+e,k?B:G,k?3:5))}txt('one lucky seed',220,85,20,G,700);txt('the others',280,185,18,B,600)})});
}
