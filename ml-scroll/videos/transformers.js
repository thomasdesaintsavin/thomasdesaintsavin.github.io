// Thème Transformers, série briques et assemblage. Une scène par vidéo, un groupe (grp) par temps fort.
{
const{gn,pic,emb,nd,pts,ttl,cap,bell}=SH,G='#8fe0cf',R=C.q,B=C.k,Y=C.v,U=C.up,I=C.ink,D=C.dim,BAD=C.bad;
const T=(id,tex,draw)=>SCENES['tf-'+id]={tex,draw};
const dot=(o,x,y,r,c)=>{o.g.beginPath();o.g.arc(x,y,r,0,7);o.g.fillStyle=c;o.g.fill()};
const ring=(o,x,y,r,c,w=2)=>{o.g.beginPath();o.g.arc(x,y,r,0,7);o.g.strokeStyle=c;o.g.lineWidth=w;o.g.stroke()};
const bar=(o,x,y,w,h,c,l,lc=I)=>{o.box(x,y,Math.max(3,w),h,c,6);if(l)o.txt(l,x+Math.max(3,w)+10,y+h/2+1,20,lc,700,'left')};
const axes=(o,lx,ly,x0=45,y0=340)=>{o.line(x0,y0,330,y0,D,2);o.line(x0,y0,x0,80,D,2);o.txt(lx,190,y0+28,17,D);o.txt(ly,x0,62,17,D,500,'left')};
const strip=(o,y,n,f,h=26)=>{const s=320/n;for(let i=0;i<n;i++){const r=f(i);if(r)o.op(r[1]??1,()=>o.box(20+i*s+1,y,s-2,h,r[0],4));}};
const hand=(o,x,y,r,an,c,w=5)=>{ring(o,x,y,r,U,2);o.arrow(x,y,x+Math.cos(an)*(r-6),y-Math.sin(an)*(r-6),c,w)};
const card=(o,k,h,c,L)=>{o.box(24,55,312,330,U,18);o.box(24,55,312,74,c,18);o.txt(h,180,93,25,C.bg,700);L.forEach(([s,f,d,cc],i)=>o.op(o.a(k,f),()=>{const y=170+i*(L.length>3?56:72);o.txt(s,44,y,21,cc||I,600,'left');if(d)o.txt(d,44,y+25,16,D,500,'left')}))};
const plus=(o,x,y,c=Y)=>{dot(o,x,y,15,c);o.txt('+',x,y+1,24,C.bg,700)};

T('embed',[],o=>{const{a,p,grp,op,txt,arrow,box}=o,W=['the','cat','sat','dog','car'];
 grp(0,1,()=>{const s=a(0,.35);nd(o,60,205,80,50,'cat',Y,24);W.forEach((w,i)=>{const h=i==1&&s>.5,y=95+i*46;txt(w,172,y+18,19,h?Y:D,600,'right');for(let j=0;j<6;j++){box(182+j*25,y,23,36,U,4);op((.2+.8*rnd(i*9+j))*(h||s<.5?1:.35),()=>box(182+j*25,y,23,36,h?Y:B,4))}});arrow(104,200,126,165,Y,3,s);cap(o,'token number → row',I,380,23)});
 grp(1,2,()=>{ttl(o,'Similar use, close vectors');const e=a(1,.05,2.2);[['cat',90,130,R],['dog',125,170,R],['horse',80,195,R],['Paris',265,120,B],['Rome',285,165,B],['run',210,300,Y],['walk',250,330,Y]].forEach(([w,x,y,c],i)=>{const X=lerp(60+rnd(i+3)*240,x,e),Z=lerp(100+rnd(i+30)*250,y,e);dot(o,X,Z,7,c);txt(w,X+13,Z,19,I,600,'left')})});
 grp(2,3,()=>{nd(o,180,70,170,50,'final vector',R,22);[['mat',.62],['sofa',.22],['roof',.11],['moon',.05]].forEach(([w,q],i)=>op(a(2,.25+i*.08),()=>{txt(w,95,150+i*58,22,i?I:Y,600,'right');bar(o,110,133+i*58,q*280*a(2,.3+i*.08,.8),34,i?B:Y,Math.round(q*100)+'%')}));cap(o,'closest = most probable',I,390,21)});
 grp(3,4,()=>{ttl(o,'Weight tying');nd(o,75,130,110,60,'input',B,23);nd(o,285,130,110,60,'output',R,23);arrow(75,164,140,225,D,3);arrow(285,164,220,225,D,3);nd(o,180,255,170,60,'one table',Y,26);op(a(3,.45),()=>{box(30,330,300,34,U,8);box(30,330,300*.31*a(3,.45,1),34,Y,8);txt('GPT-2 small: 31% of all parameters',180,390,18,I,600)})});
 grp(4,5,()=>{nd(o,95,160,130,130,'input\ntable',B,26);nd(o,265,160,130,130,'output\ntable',R,26);txt('≠',180,161,34,I,700);cap(o,'large models: often two tables',I,290,21);op(a(4,.45),()=>cap(o,'a tiny share of the total',D,335,20))})});

T('residual',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o;
 const hw=(q,al=1)=>{line(70,420,70,50,B,9);[340,230,120].forEach((y,i)=>{const s=a(0,.1+i*.15);op(s,()=>{line(70,y+40,190,y+40,D,2.5);arrow(190,y+40,190,y+20,D,2.5);nd(o,230,y,150,40,['attention','feed-forward','attention'][i],i%2?Y:R,19);line(230,y-20,230,y-36,D,2.5);arrow(230,y-36,90,y-36,D,2.5)});op(s,()=>plus(o,70,y-36))})};
 grp(0,1,()=>{hw();const y=420-((o.t*110)%370);dot(o,70,y,10,I)});
 grp(1,2,()=>{ttl(o,'A shared notebook');for(let i=0;i<8;i++)line(80,120+i*30,280,120+i*30,'#5a4766',2);box(66,86,228,262,B,12,3);[['subject: cat',R],['verb: past',Y],['place: kitchen',G]].forEach(([s,c],i)=>op(a(1,.2+i*.2),()=>txt(s,90,137+i*60,22,c,600,'left')));cap(o,'every layer reads and writes',I,392,21)});
 grp(2,3,()=>{ttl(o,'Gradient, going back');[['without',BAD,.62],['with shortcut',G,.96]].forEach(([n,c,q],r)=>{txt(n,24,92+r*165,20,c,600,'left');for(let i=0;i<9;i++)op(a(2,.1+r*.3+i*.03),()=>{const h=Math.max(3,95*q**i);box(300-i*34,215+r*165-h,28,h,c,5)})});txt('← deeper into the network',180,405,17,D)});
 grp(3,4,()=>{ttl(o,'One width for all');box(30,150,300,70,U,12);['attn','ffn','attn','ffn','attn','ffn'].forEach((s,i)=>op(a(3,.08+i*.06),()=>{box(32+i*49.6,152,47,66,[R,Y][i%2],8);txt(s,55+i*49.6,186,16,C.bg,700)}));cap(o,'a limited, shared space',I,280,23)})});

T('ffn',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o;
 const col=(x,n,c,s=22,y=210)=>{for(let i=0;i<n;i++)dot(o,x,y+(i-(n-1)/2)*s,7,c)};
 const net=(x,y,n,m,s1,s2)=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++)line(x,210+(i-(n-1)/2)*s1,y,210+(j-(m-1)/2)*s2,'#4a3a55',1)};
 grp(0,1,()=>{net(60,180,4,14,22,22);net(300,180,4,14,22,22);col(60,4,B);op(a(0,.25),()=>col(180,14,Y));op(a(0,.6),()=>col(300,4,B));txt('d',60,275,24,B,700);txt('4d',180,385,24,Y,700);txt('d',300,275,24,B,700);cap(o,'one token at a time',I,425,20)});
 grp(1,2,()=>{ttl(o,'A key-value memory');[['Eiffel Tower','Paris',.1],['to be or not','to be',.4],['if (x == 0)','{',.65]].forEach(([k,v,f],i)=>op(a(1,f),()=>{const y=120+i*90;nd(o,105,y,170,54,k,U,20,I);arrow(195,y,232,y,D,3);nd(o,285,y,96,54,v,Y,20)}));cap(o,'sees a pattern → writes something',I,395,19)});
 const ax=()=>{line(30,250,330,250,D,2);line(180,70,180,320,D,2)};
 grp(2,3,()=>{ax();const f=x=>(x-180)/38;o.curve(x=>250-38*Math.max(0,f(x)),50,330,B,5);op(a(2,.5),()=>o.curve(x=>{const z=f(x);return 250-38*z/(1+Math.exp(-1.7*z))},50,330,R,5));txt('ReLU',95,215,24,B,700);op(a(2,.5),()=>txt('GELU',95,300,24,R,700))});
 grp(3,4,()=>{ttl(o,'SwiGLU');for(let i=0;i<6;i++){const v=.35+.6*rnd(i+4),gt=[1,.1,.8,0,.9,.25][i],s=a(3,.45),y=100+i*42;op(v,()=>box(30,y,70,34,B,6));txt('×',122,y+18,22,D,700);op(.15+.85*gt,()=>box(145,y,70,34,Y,6));txt(gt.toFixed(1),180,y+18,17,gt>.5?C.bg:I,700);txt('=',238,y+18,22,D,700);op(Math.max(.06,v*gt)*s,()=>box(260,y,70,34,G,6))}txt('content',65,370,18,B,600);txt('gate',180,370,18,Y,600);txt('output',295,370,18,G,600)});
 grp(4,5,()=>{ttl(o,'Same number of parameters');txt('ReLU: 2 matrices × 4d',24,110,21,B,600,'left');for(let i=0;i<2;i++)box(24+i*124,130,120,56,B,8);op(a(4,.35),()=>{txt('SwiGLU: 3 matrices × 8/3 d',24,250,21,Y,600,'left');for(let i=0;i<3;i++)box(24+i*82.7,270,79,56,Y,8);cap(o,'2 × 4 = 3 × 8/3 = 8',I,385,24)})})});

const NV=[3.2,-.6,1.8,4.1,.4,2.6,-1.4,1.9];
const vals=(o,V,y0,s,c)=>{o.line(24,y0,336,y0,D,2);V.forEach((v,i)=>{const h=v*s;o.box(32+i*38,h>0?y0-h:y0,30,Math.max(2,Math.abs(h)),c,5)})};
T('norm',[],o=>{const{a,p,grp,op,txt,arrow,box}=o,m=NV.reduce((x,y)=>x+y)/8,sd=Math.sqrt(NV.reduce((x,y)=>x+(y-m)**2,0)/8),rms=Math.sqrt(NV.reduce((x,y)=>x+y*y,0)/8);
 grp(0,1,()=>{const c=a(0,.3,.9),s=a(0,.5,.9);ttl(o,'LayerNorm',B);vals(o,NV.map(v=>(v-m*c)*lerp(1,1.6/sd,s)),250,40,B);cap(o,s>.5?'÷ standard deviation':c>.5?'− mean':'one token’s vector',I,385,24)});
 grp(1,2,()=>{ttl(o,'BatchNorm on text?',BAD);[8,5,3,6].forEach((n,i)=>{for(let j=0;j<8;j++)box(40+j*36,95+i*50,32,40,j<n?B:'#241529',5)});op(a(1,.35),()=>box(182,88,36,204,BAD,8,4));op(a(1,.4),()=>cap(o,'different lengths, uneven statistics',BAD,335,19));op(a(1,.7),()=>cap(o,'and one token at a time to generate',I,380,18))});
 grp(2,3,()=>{const s=a(2,.35,.9);ttl(o,'RMSNorm',G);vals(o,NV.map(v=>v*lerp(1,1.6/rms,s)),260,40,G);cap(o,s>.5?'÷ root mean square, only':'the mean stays',I,385,23)});
 grp(3,4,()=>[['2017','LayerNorm',D,.05],['Llama, Qwen, DeepSeek','RMSNorm',G,.4]].forEach(([w,n,c,f],i)=>op(a(3,f),()=>{const y=95+i*150;box(24,y,312,120,U,16);txt(w,44,y+36,20,D,600,'left');txt(n,44,y+80,34,c,700,'left')})))});

const post=(o,x,isPre,al=1)=>{o.line(x,410,x,60,B,7);[0,1].forEach(i=>{const y=350-i*170;if(isPre){o.line(x,y+30,x+95,y+30,D,2.5);o.line(x+95,y+30,x+95,y+18,D,2.5);nd(o,x+95,y+2,90,34,'norm',G,18);o.line(x+95,y-16,x+95,y-28,D,2.5);nd(o,x+95,y-48,90,38,i?'FFN':'attn',i?Y:R,19);o.arrow(x+48,y-48,x+18,y-48,D,2.5);plus(o,x,y-48)}else{o.line(x,y+30,x+95,y+30,D,2.5);o.line(x+95,y+30,x+95,y+12,D,2.5);nd(o,x+95,y-8,90,38,i?'FFN':'attn',i?Y:R,19);o.arrow(x+48,y-8,x+18,y-8,D,2.5);plus(o,x,y-8);nd(o,x,y-52,90,34,'norm',BAD,18)}})};
T('prenorm',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o;
 grp(0,1,()=>{ttl(o,'Post-norm (2017)',BAD);post(o,120,0)});
 grp(1,2,()=>{ttl(o,'The path is cut');line(180,400,180,80,B,8);for(let i=0;i<5;i++)op(a(1,.05+i*.08),()=>nd(o,180,370-i*65,120,34,'norm',BAD,19));op(a(1,.5),()=>txt('needs warmup',180,435,21,I,600))});
 grp(2,3,()=>{ttl(o,'Pre-norm',G);post(o,120,1);dot(o,120,410-((o.t*110)%350),10,I)});
 grp(3,4,()=>{ttl(o,'The stream grows');for(let i=0;i<8;i++)op(a(3,.05+i*.05),()=>{const w=60+i*24;box(180-w/2,360-i*32,w,27,B,6)});op(a(3,.6),()=>nd(o,180,95,220,40,'final norm',G,22));cap(o,'depth ↑',D,410,19)});
 grp(4,5,()=>{ttl(o,'Gemma 3: both sides');[['norm',G],['attention',R],['norm',G]].forEach(([s,c],i)=>op(a(4,.1+i*.2),()=>{nd(o,215,330-i*85,170,54,s,c,25);arrow(215,330-i*85-30,215,330-i*85-54,D,3)}));line(70,400,70,70,B,8);line(70,385,215,385,D,3);arrow(215,385,215,362,D,3);arrow(215,105,92,105,D,3);plus(o,70,105)})});

T('pos',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o;
 grp(0,1,()=>{ttl(o,'Learned positions');for(let i=0;i<8;i++){const k=i<6;op(a(0,.05+i*.05),()=>{txt(i+1,42+i*39,105,19,k?I:BAD,600);if(k)emb(o,42+i*39,125,7,B,i+2,26);else{box(29+i*39,125,26,103,BAD,5,2.5);txt('?',42+i*39,177,26,BAD,700)}})}op(a(0,.6),()=>{line(256,95,256,318,BAD,3);txt('training length',256,342,18,BAD,600)})});
 const wv=(k0)=>[.35,.14,.055,.02].forEach((w,i)=>op(a(k0,.05+i*.1),()=>o.curve(x=>110+i*75-26*Math.sin((x-30)*w),30,330,[R,Y,G,B][i],4)));
 grp(1,2,()=>{ttl(o,'Sinusoids');wv(1);txt('position →',180,400,18,D)});
 grp(2,3,()=>{const t=o.t;[[2.4,'exact',R,65],[.5,'',Y,180],[.1,'rough area',B,295]].forEach(([s,l,c,x])=>{hand(o,x,190,50,1.57-t*s,c);txt(l,x,275,20,c,600)});cap(o,'fast to slow, like a clock',I,360,22)});
 grp(3,4,()=>{[['position 3','position 5',0],['position 803','position 805',1]].forEach(([l,r,i])=>op(a(3,.05+i*.25),()=>{const y=130+i*130;nd(o,85,y,130,50,'cat',B,23);nd(o,275,y,130,50,'sleeps',R,23);txt(l,85,y+42,17,D);txt(r,275,y+42,17,D)}));op(a(3,.6),()=>cap(o,'same distance: same relation',Y,370,22))});
 grp(4,5,()=>{hand(o,180,190,95,1.57-o.t*1.2,Y,8);cap(o,'RoPE',Y,340,40)})});

T('rope',[[2,3,360,String.raw`\text{score}=f(m-n)`,30,.5]],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>{const n=Math.floor(p(0,.25,.95)*5.99);hand(o,180,190,110,.3+n*.5,R,9);txt('position '+n,180,345,28,Y,700);txt('angle = '+n+' × θ',180,390,22,I,600)});
 const two=(k,off)=>{ring(o,180,200,115,U,2);const e=off;arrow(180,200,180+Math.cos(.3+e)*105,200-Math.sin(.3+e)*105,R,8);arrow(180,200,180+Math.cos(1.2+e)*105,200-Math.sin(1.2+e)*105,B,8);o.g.beginPath();o.g.arc(180,200,42,-(1.2+e),-(.3+e));o.g.strokeStyle=Y;o.g.lineWidth=5;o.g.stroke()};
 grp(1,2,()=>{two(1,Math.sin(o.t*.9)*1.4+1.4);txt('query',85,360,23,R,700);txt('key',275,360,23,B,700);cap(o,'turn both: same gap',Y,405,23)});
 grp(2,3,()=>{[['10','14',0],['900','904',1]].forEach(([l,r,i])=>op(a(2,.05+i*.2),()=>{const y=95+i*100;nd(o,85,y,110,52,l,R,25);nd(o,275,y,110,52,r,B,25);txt('gap 4',180,y,21,Y,700)}));op(a(2,.4),()=>cap(o,'same angle, same score',I,285,22))});
 grp(3,4,()=>{ttl(o,'Pairs of dimensions');[[2.6,R],[1,Y],[.35,G],[.08,B]].forEach(([s,c],i)=>hand(o,100+(i%2)*160,130+(i>>1)*140,55,1.57-o.t*s,c,6));cap(o,'fast: near        slow: far',I,385,21)});
 grp(4,5,()=>{[['Q',1,R],['K',1,B],['V',0,Y]].forEach(([s,y,c],i)=>{nd(o,75+i*105,110,80,70,s,c,34);txt(y?'rotated':'untouched',75+i*105,170,18,y?I:D,600)});op(a(4,.55),()=>{strip(o,260,16,i=>[i<11?G:BAD],34);txt('trained',130,325,20,G,600);txt('new angles',285,325,20,BAD,600)})})});

T('alibi',[],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>{ttl(o,'Penalty = distance');for(let i=0;i<8;i++){const q=a(0,.3+(7-i)*.03);const h=150,pen=(7-i)*18*q;box(28+i*39,280-h+pen,32,Math.max(3,h-pen),B,5);txt(i==7?'0':'−'+(7-i),44+i*39,305,18,i==7?D:R,600)}txt('current token',290,340,17,Y,600);cap(o,'farther → bigger penalty',I,390,21)});
 grp(1,2,()=>{axes(o,'distance','weight');[[.04,R,'steep'],[.014,Y,'medium'],[.004,B,'gentle']].forEach(([m,c,l],i)=>op(a(1,.1+i*.15),()=>{o.curve(x=>340-230*Math.exp(-(x-45)*m),45,330,c,5);if(l)txt(l,330,90+i*28,20,c,700,'right')}))});
 grp(2,3,()=>{ttl(o,'Beyond training length');strip(o,150,20,i=>[i<8?B:G,i<8?1:a(2,.2+i*.02)],50);txt('trained',84,225,20,B,600);txt('still stable',240,225,20,G,600);cap(o,'0 extra parameters',I,330,24)});
 grp(3,4,()=>{strip(o,150,20,i=>[i==1?Y:B,i==1?1:Math.max(.06,Math.exp(-(19-i)*.22))],50);txt('the answer',44,225,20,Y,600,'left');txt('now',330,225,20,I,600,'right');op(a(3,.5),()=>{o.arc(332,36,140,30,BAD,4,a(3,.5));cap(o,'penalized out of sight',BAD,320,24)})});
 grp(4,5,()=>{nd(o,180,140,260,80,'RoPE: most LLMs',Y,27);op(a(4,.3),()=>nd(o,180,260,260,80,'ALiBi: BLOOM, MPT',U,25,I))})});

T('yarn',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o;
 grp(0,1,()=>{axes(o,'length','quality');const e=p(0,.05,.6)*285;o.curve(x=>x<150?120:120+190*(1-Math.exp(-(x-150)/28)),45,45+e,BAD,5);o.g.setLineDash([5,6]);line(150,90,150,340,D,2);o.g.setLineDash([]);txt('8k',150,75,20,Y,700);txt('32k',315,75,20,I,700)});
 grp(1,2,()=>{ttl(o,'Squeeze the positions');strip(o,110,32,i=>[i<8?B:R],36);txt('32k positions',180,170,20,I,600);const s=a(1,.35,1),w=lerp(320,80,s);for(let i=0;i<32;i++)box(20+i*w/32,240,Math.max(1.2,w/32-1),36,i<8?B:R,2);txt('÷ 4',290,258,30,Y,700);txt('fits in 8k',60,305,20,I,600)});
 grp(2,3,()=>{ttl(o,'Fast pairs suffer',BAD);[['before',.9,0],['squeezed',.22,1]].forEach(([l,g,i])=>op(a(2,.05+i*.3),()=>{const x=95+i*170;ring(o,x,190,65,U,2);[0,1,2].forEach(k=>arrow(x,190,x+Math.cos(.5+k*g)*58,190-Math.sin(.5+k*g)*58,[R,Y,B][k],5));txt(l,x,285,21,i?BAD:I,600)}));cap(o,'3 neighbors, almost one angle',I,355,20)});
 grp(3,4,()=>{ttl(o,'YaRN');for(let i=0;i<9;i++)op(a(3,.05+i*.04),()=>{const s=i<3?1:i>5?.25:lerp(1,.25,(i-2)/4);box(30+i*34,300-200*s,28,200*s,i<3?R:i>5?B:Y,5)});txt('keep',80,330,21,R,700);txt('blend',184,330,21,Y,700);txt('squeeze',285,330,21,B,700);cap(o,'fast pairs → slow pairs',D,380,18)});
 grp(4,5,()=>{axes(o,'where the fact is','found');o.curve(x=>115+130*Math.exp(-(((x-190)/75)**4)),50,325,Y,5);op(a(4,.45),()=>txt('lost in the middle',190,285,23,BAD,700))})});

const heads=(o,k,n,ng,y)=>{const s=296/n;for(let i=0;i<n;i++){const X=32+i*s;o.box(X+2,y,s-4,44,R,6);const gi=Math.floor(i*ng/n),gx=32+(gi+.5)*296/ng;o.line(X+s/2,y+46,gx,y+116,'#6b5677',2)}for(let i=0;i<ng;i++){const w=Math.min(60,296/ng-4),x=32+(i+.5)*296/ng;o.box(x-w/2,y+118,w,36,B,6);o.box(x-w/2,y+158,w,36,Y,6)}};
T('gqa',[],o=>{const{a,p,grp,op,txt,box}=o;
 const lg=()=>{txt('queries',180,75,20,R,700);txt('keys',110,345,20,B,700);txt('values',250,345,20,Y,700)};
 grp(0,1,()=>{ttl(o,'Multi-head');lg();heads(o,0,8,8,100);cap(o,'32 heads → 32 pairs to store',I,395,20)});
 grp(1,2,()=>{ttl(o,'Multi-query (MQA)');lg();heads(o,1,8,1,100);cap(o,'32× less memory',G,395,24)});
 grp(2,3,()=>{ttl(o,'Grouped-query (GQA)');lg();heads(o,2,8,2,100);cap(o,'4× less, almost same quality',G,395,21)});
 grp(3,4,()=>{ttl(o,'What gets cached?');[['queries','used once',R,0],['keys','stored',B,1],['values','stored',Y,1]].forEach(([n,s,c,k],i)=>op(a(3,.08+i*.15),()=>{const y=95+i*90;box(24,y,312,72,U,14);txt(n,44,y+37,25,c,700,'left');txt(s,316,y+37,22,k?I:G,600,'right')}))});
 grp(4,5,()=>{ttl(o,'Convert a model');const s=a(4,.25,1.2);for(let i=0;i<4;i++)op(1-.0*s,()=>box(lerp(50+i*70,155,s),lerp(130,230,s),50,50,B,8));op(a(4,.55),()=>{txt('average',180,315,24,I,600);txt('then fine-tune',180,350,21,D,600)})})});

T('mla',[],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>{for(let i=0;i<8;i++){op(a(0,.55),()=>{box(24+i*39,70,35,34,B,6);box(24+i*39,110,35,34,Y,6)})}op(a(0,.5),()=>arrow(180,235,180,160,D,4));op(a(0,.55),()=>txt('rebuild',245,200,20,I,600));op(a(0,.2),()=>{box(145,245,70,46,G,8);txt('latent',235,269,22,G,700,'left')});arrow(180,350,180,300,D,4);nd(o,180,380,130,52,'token',U,22,I);op(a(0,.25),()=>txt('stored',125,269,20,I,600,'right'))});
 grp(1,2,()=>{ttl(o,'Numbers per token, per layer');txt('all heads',24,110,21,B,600,'left');box(24,130,312*a(1,.15,1),56,B,8);txt('32,768',180,159,25,C.bg,700);op(a(1,.55),()=>{txt('MLA',24,240,21,G,600,'left');box(24,260,6,56,G,3);txt('576',44,289,27,G,700,'left');cap(o,'57× less',Y,375,34)})});
 grp(2,3,()=>{const s=a(2,.45,1);['query','rebuild','latent'].forEach((n,i)=>{const x=[lerp(65,115,s),lerp(180,170,s),295][i];if(i<2&&s>.6)return;nd(o,x,170,i==1?105:95,70,n,[R,Y,G][i],21)});if(s>.6)op((s-.6)/.4,()=>nd(o,125,170,190,70,'query × rebuild',R,22));if(s>.6)txt('·',240,170,40,I,700);cap(o,'merged: no decompression',I,290,23)});
 grp(3,4,()=>{nd(o,60,120,90,64,'query',R,21);nd(o,180,120,110,64,'rotation',BAD,21);nd(o,300,120,90,64,'latent',G,21);txt('RoPE blocks the merge',180,185,20,BAD,600);op(a(3,.5),()=>{box(40,245,216,60,G,10);txt('512: content',148,276,22,C.bg,700);box(262,245,58,60,Y,10);txt('64',291,276,22,C.bg,700);txt('position',291,325,18,Y,600)})});
 grp(4,5,()=>[['tiny cache',G,.1],['quality ≥ full attention*',G,.35],['more complex code',BAD,.7]].forEach(([s,c,f],i)=>op(a(4,f),()=>{const y=85+i*95;box(24,y,312,72,U,14);txt(s,180,y+37,23,c,600);if(i==1)txt('* in DeepSeek’s tests',180,390,17,D)})))});

const band=(o,x,y,s,n,w,gl,al=1)=>o.mat(x,y,s,n,n,(i,j)=>[j>i?'#241529':i-j<w||(gl&&gl(i,j))?R:U,al]);
T('sliding',[],o=>{const{a,p,grp,op,txt,box,line}=o;
 grp(0,1,()=>{const w=lerp(14,3,a(0,.2,1));ttl(o,'Window of W tokens');band(o,68,75,16,14,Math.round(w));cap(o,'n²  →  n × W',Y,345,30);op(a(0,.7),()=>cap(o,'the cache stops growing',I,395,20))});
 grp(1,2,()=>{ttl(o,'Reach grows with depth');for(let l=0;l<5;l++)for(let i=0;i<9;i++){const on=8-i<=l*2;const Z=l;op(a(1,.05+l*.1),()=>dot(o,36+i*36,100+l*62,on?11:7,on?R:U))}txt('layer',180,400,18,D);for(let l=0;l<4;l++)op(a(1,.1+l*.1),()=>{for(let k=0;k<=2;k++)line(324,100+l*62,324-k*36,162+l*62,'#8a5566',2)})});
 grp(2,3,()=>{for(let i=0;i<7;i++)op(a(2,.05+i*.06),()=>{op(Math.max(.08,.62**i),()=>box(24+i*45,150,40,90,Y,8))});txt('fact',44,265,20,Y,600);txt('now',314,265,20,I,600);cap(o,'diluted at each hop',BAD,340,24)});
 grp(3,5,()=>{ttl(o,'Gemma 3');for(let i=0;i<12;i++)op(a(3,.05+i*.04),()=>{const gl=i%6==5;box(gl?40:90,365-i*25,gl?280:180,21,gl?Y:B,6)});txt('5 local',46,308,18,B,600);op(a(3,.5),()=>txt('1 global',180,410,22,Y,700));op(a(4,.1),()=>txt('cheap, with long memory',180,440,19,I,600))})});

T('sparse',[],o=>{const{a,p,grp,op,txt,arrow,box}=o,K=new Set([1,6,7,13,17,18,19]);
 grp(0,1,()=>{ttl(o,'Fixed pattern');band(o,68,75,16,14,2,(i,j)=>j<1||rnd(i*17+j*5)>.88);cap(o,'chosen before reading',BAD,350,23)});
 grp(1,2,()=>{ttl(o,'The indexer');const n=p(1,.35,.95)*20;for(let i=0;i<20;i++){const q=K.has(i)?.6+.4*rnd(i):.1+.25*rnd(i+3);box(20+i*16,290,14,34,U,3);if(i<n)box(20+i*16,280-150*q,14,150*q,Y,3)}txt('all past tokens',180,350,20,I,600);cap(o,'a quick score for each',Y,400,22)});
 grp(2,3,()=>{ttl(o,'Keep the top 2048');strip(o,240,20,i=>K.has(i)?[R]:[U],46);[...K].forEach((k,i)=>o.arc(332,28+k*16,232,20+(19-k)*3.8,R,3,a(2,.25+i*.05)));cap(o,'full attention, only on these',I,350,21)});
 grp(3,4,()=>{ttl(o,'DeepSeek V4');strip(o,95,24,()=>[B],30);const s=a(3,.2);op(s,()=>{arrow(180,130,180,160,D,3);strip(o,168,6,i=>[[1,4].includes(i)&&a(3,.4)>.5?R:G],34);txt('4 → 1, then select',180,225,22,G,700)});op(a(3,.6),()=>{strip(o,290,24,()=>[B],30);arrow(180,325,180,352,D,3);strip(o,360,2,()=>[Y],34);txt('128 → 1, read all',180,420,22,Y,700)})});
 grp(4,5,()=>{strip(o,170,20,i=>i==5?[Y]:K.has(i)?[R]:[U,.6],50);op(a(4,.25),()=>{box(97,162,22,66,BAD,6,4);txt('missed',108,255,22,BAD,700);cap(o,'never seen by the model',BAD,330,24)})})});

const rect=(o,x,y,w,h,c,l)=>{o.box(x-w/2,y-h/2,w,h,c,6);if(l)o.txt(l,x,y+1,22,C.bg,700)};
T('linear',[[1,2,330,String.raw`Q\,(K^\top V)`,34,.3]],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>{rect(o,60,110,40,130,R,'Q');rect(o,160,110,130,40,B,'K');txt('=',250,110,26,D,700);op(a(0,.3),()=>{rect(o,180,290,170,170,BAD);txt('n × n',180,290,34,C.bg,700);txt('softmax needs it',180,405,20,I,600)})});
 grp(1,2,()=>{rect(o,70,150,130,40,B,'K');rect(o,175,150,40,130,Y,'V');txt('=',230,150,26,D,700);op(a(1,.35),()=>{rect(o,285,150,44,44,G,'d²');txt('small',285,195,21,G,700)})});
 grp(2,3,()=>{const i=Math.floor(p(2,.02,.98)*9.99);strip(o,80,10,j=>[j==i?Y:B,j<=i?1:.25],44);arrow(36+i*32,128,180,195,Y,3);const S=i;o.mat(125,205,27.5,4,4,(r,c)=>[G,.2+.8*rnd(r*4+c+S*17)]);cap(o,'fixed-size memory',G,355,25);cap(o,'a recurrent network',D,395,20)});
 grp(3,4,()=>{const n=Math.floor(p(3,.05,.8)*7);['cat','Paris','1998','blue','Anna','seven','door'].forEach((w,i)=>{if(i<=n)op(.75,()=>txt(w,180+gn(i+2)*38,195+gn(i+40)*30,50,[R,B,Y,G][i%4],700))});cap(o,'memories interfere',BAD,330,25)});
 grp(4,5,()=>{ttl(o,'DeltaNet: replace the old');const s=a(4,.35),q=a(4,.55);nd(o,180,110,230,54,'capital →  ?',U,24,I);op(1-s,()=>nd(o,180,215,170,70,'Bonn',B,30));op(q,()=>nd(o,180,215,170,70,'Berlin',G,30));cap(o,q>.5?'write':s>.5?'erase':'old value',I,305,25);op(a(4,.75),()=>cap(o,'+ a gate to forget',Y,360,22))})});

T('flash',[],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>{nd(o,180,95,150,60,'compute',G,24);nd(o,180,320,260,100,'big slow memory',U,24,I);const u=(o.t*.8)%1;[-1,1].forEach(s=>{arrow(180+s*45,s<0?130:265,180+s*45,s<0?265:130,D,3)});rect(o,135,lerp(140,255,u),34,34,BAD);rect(o,225,lerp(255,140,u),34,34,BAD);txt('n × n',285,198,22,BAD,700);cap(o,'the traffic is the bottleneck',I,415,20)});
 grp(1,2,()=>{ttl(o,'Tile by tile');const n=Math.floor(p(1,.05,.95)*24.9);o.mat(40,85,44,5,5,(i,j)=>{const k=i*5+j;return[k==n?Y:k<n?'#4b6a63':U,1]});nd(o,310,160,70,60,'fast\nSRAM',Y,18);cap(o,'never write the full matrix',I,360,21)});
 grp(2,3,()=>{ttl(o,'Softmax on the fly');const L=[2,5,3,7,4,6],n=Math.floor(p(2,.1,.95)*5.99);L.forEach((v,i)=>op(i<=n?1:.25,()=>nd(o,45+i*54,140,46,52,v+'',i==n?Y:B,24)));txt('running max',24,240,22,D,600,'left');txt(Math.max(...L.slice(0,n+1)),330,240,30,Y,700,'right');txt('running sum',24,300,22,D,600,'left');txt((L.slice(0,n+1).reduce((s,v)=>s+Math.exp(v-Math.max(...L.slice(0,n+1))),0)).toFixed(2),330,300,30,G,700,'right');cap(o,'corrected when the max changes',I,375,19)});
 grp(3,4,()=>{axes(o,'length','extra memory');const e=p(3,.05,.7)*280;o.curve(x=>340-240*((x-45)/240)**2,45,45+Math.min(e,250),BAD,5);o.curve(x=>340-60*(x-45)/285,45,45+e,G,5);txt('n²',225,150,28,BAD,700);txt('n',310,255,28,G,700)});
 grp(4,5,()=>{txt('operations',180,100,24,D,600);txt('still n²',180,190,62,BAD,700);op(a(4,.5),()=>cap(o,'the wall moved, it’s not gone',I,310,22))})});

T('sinks',[],o=>{const{a,p,grp,op,txt,arrow,box}=o,W=['<s>','the','cat','sat','on','it'];
 const row=(P,y,c)=>P.forEach((q,i)=>{box(24+i*53,y-Math.max(3,q*210),46,Math.max(3,q*210),i?B:c,6);txt(W[i],47+i*53,y+20,19,I,600)});
 grp(0,1,()=>{ttl(o,'Weights must sum to 1');row([.17,.17,.16,.17,.16,.17],230,B);cap(o,'“nothing useful here”',Y,320,24);op(a(0,.6),()=>cap(o,'… but it must look somewhere',I,365,20))});
 grp(1,2,()=>{const s=a(1,.1,1);ttl(o,'The sink');row([lerp(.17,.9,s),...Array(5).fill(lerp(.166,.02,s))],330,Y);op(a(1,.4),()=>txt('first token = trash can',215,150,20,Y,600))});
 grp(2,3,()=>{axes(o,'text length','quality');const e=p(2,.05,.7)*285;o.curve(x=>x<140?125:125+200*(1-Math.exp(-(x-140)/16)),45,45+e,BAD,5);o.curve(x=>118+(x-45)*.03,45,45+e,G,5);txt('first tokens kept',225,98,20,G,700);txt('dropped',215,290,22,BAD,700)});
 grp(3,4,()=>{ttl(o,'Gated attention');nd(o,100,130,140,64,'attention',R,24);txt('×',192,130,30,I,700);const g=.5+.5*Math.sin(o.t*1.6);ring(o,265,130,40,Y,4);op(g,()=>dot(o,265,130,38,Y));txt(g.toFixed(1),265,131,26,g>.5?C.bg:I,700);arrow(180,185,180,250,D,4);op(.12+.88*g,()=>nd(o,180,290,200,64,'output',G,26));cap(o,'0 = “nothing for me”',I,385,23)});
 grp(4,5,()=>{ttl(o,'QK-norm');const s=a(4,.4,1);[[.4,1.6,R],[1.5,.6,B],[2.4,1.25,Y],[-.7,.8,G]].forEach(([an,l,c])=>{const L=lerp(l*85,85,s);arrow(180,215,180+Math.cos(an)*L,215-Math.sin(an)*L,c,6)});op(s,()=>ring(o,180,215,90,D,2));cap(o,'same length: bounded scores',I,385,21)})});

const SEL=[[3,9],[1,12],[6,14],[0,9],[5,10]];
T('moe',[],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 grp(0,1,()=>{const n=Math.floor(o.t/1.4)%5,S=SEL[n],u=a(0,.3);nd(o,180,400,130,46,'token',Y,22);arrow(180,374,180,345,D,3);nd(o,180,320,130,46,'router',R,23);for(let i=0;i<16;i++){const x=54+(i%4)*84,y=90+(i>>2)*50,on=S.includes(i)&&u>.5;box(x-36,y-19,72,38,on?G:U,8);txt('expert',x,y+1,16,on?C.bg:D,600);if(on)o.line(180,296,x,y+20,G,3)}});
 grp(1,2,()=>{ttl(o,'DeepSeek V3');const S=new Set([7,38,71,99,130,166,201,243]);for(let i=0;i<256;i++){const on=S.has(i)&&a(1,.2)>.5;box(36+(i%16)*18,75+(i>>4)*16.5,16,14.5,on?G:U,3)}txt('8 of 256',110,375,27,G,700);op(a(1,.6),()=>txt('+ 1 always on',255,375,21,Y,600))});
 grp(2,3,()=>{const s=a(2,.05,1);box(30,70,300,220,U,18);txt('671 billion',180,125,36,I,700);txt('in memory',180,160,20,D,600);op(a(2,.35),()=>{box(238,250,72,22,G,6);txt('37 billion per token',180,340,28,G,700)})});
 grp(3,4,()=>{ttl(o,'Not “math” or “poetry”');[['punctuation',.15],['numbers in code',.35],['verbs, past tense',.55]].forEach(([s,f],i)=>op(a(3,f),()=>nd(o,180,120+i*85,270,62,s,U,24,I)));cap(o,'usually finer patterns',Y,385,22)});
 grp(4,5,()=>[['all experts in memory',.1],['heavy network traffic',.4],['delicate router',.7]].forEach(([s,f],i)=>op(a(4,f),()=>{box(24,85+i*98,312,74,U,14);txt(s,180,123+i*98,24,BAD,600)})))});

T('routing',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o;
 const hist=(P,y,sc,hi)=>P.forEach((q,i)=>box(32+i*50,y-Math.max(3,q*sc),42,Math.max(3,q*sc),hi&&hi(i)?G:B,6));
 grp(0,1,()=>{ttl(o,'Top-k = 2');const P=[.2,.75,.1,.35,.9,.15],s=a(0,.4)>.5;P.forEach((q,i)=>{const on=s&&(i==1||i==4);op(s&&!on?.35:1,()=>box(32+i*50,280-q*190,42,q*190,on?G:B,6));txt('E'+(i+1),53+i*50,302,19,I,600)});op(a(0,.55),()=>cap(o,'0.45 × E2  +  0.55 × E5',Y,365,24))});
 grp(1,2,()=>{ttl(o,'The snowball',BAD);const e=p(1,.1,.85)*4,w=[1,1.12,.96,1.3,.9,1.05].map(v=>v**(1+e*5)),S=w.reduce((x,y)=>x+y);w.forEach((v,i)=>box(32+i*50,310-Math.max(3,v/S*225),42,Math.max(3,v/S*225),i==3?BAD:B,6));txt('load of each expert',180,340,18,D);cap(o,'chosen → trained → chosen',I,395,21)});
 grp(2,3,()=>{nd(o,180,120,260,72,'predict the text',G,25);txt('vs',180,190,26,D,700);nd(o,180,260,260,72,'balance the load',Y,25);cap(o,'two goals pulling apart',I,370,22)});
 grp(3,4,()=>{ttl(o,'One bias per expert');const e=a(3,.35,2.4);[.35,.6,.25,1,.45,.35].forEach((q,i)=>{const v=lerp(q,.5,e);box(32+i*50,290-v*180,42,v*180,B,6);const up=q<.5;if(Math.abs(q-.5)>.06)arrow(53+i*50,up?345:315,53+i*50,up?315:345,up?G:BAD,5)});cap(o,'idle ↑    overloaded ↓',I,390,22)});
 grp(4,5,()=>{[['who is selected?','score + bias',Y,.1],['weight in the mix?','score only',G,.5]].forEach(([q,r,c,f],i)=>op(a(4,f),()=>{const y=80+i*155;box(24,y,312,128,U,16);txt(q,180,y+40,22,I,600);txt(r,180,y+86,32,c,700)}))})});

T('hyper',[],o=>{const{a,p,grp,op,txt,arrow,box,line}=o,L4=[R,Y,G,B];
 grp(0,1,()=>{line(65,400,65,80,B,9);txt('classic',65,425,20,D,600);[330,230,130].forEach(y=>nd(o,65,y,64,32,'layer',U,17,I));op(a(0,.35),()=>{L4.forEach((c,i)=>{line(165+i*48,400,165+i*48,80,c,7)});[300,180].forEach(y=>{box(150,y-30,174,60,'#33223bf2',10);L4.forEach((c,i)=>L4.forEach((_,j)=>line(165+i*48,y+28,165+j*48,y-28,c,1.5+2*rnd(i*4+j+y))))});txt('4 lanes, mixed',237,425,20,I,600)})});
 grp(1,2,()=>{axes(o,'layers','signal size');const e=p(1,.1,.75)*250;o.curve(x=>330-12*Math.exp((x-45)/82),45,45+e,BAD,5);txt('× 1.05, × 1.05 …',150,115,20,I,600);op(a(1,.7),()=>txt('explodes',150,230,28,BAD,700))});
 const M=[[.5,.2,.2,.1],[.1,.6,.1,.2],[.3,.1,.5,.1],[.1,.1,.2,.6]];
 grp(2,3,()=>{ttl(o,'mHC');o.mat(50,75,54,4,4,(i,j)=>[Y,.2+M[i][j],M[i][j].toFixed(1)]);op(a(2,.45),()=>{for(let i=0;i<4;i++){txt('= 1',290,102+i*54,22,G,700);txt('1',77+i*54,310,22,G,700)}});cap(o,'positive, all sums = 1',I,370,23)});
 grp(3,4,()=>{const s=p(3,.1,.8);ttl(o,'Mixing = averaging');[.9,.2,.65,.4].forEach((v,i)=>{const w=lerp(v,.54,ease(s));box(48+i*70,320-w*220,54,w*220,L4[i],8)});line(30,320-.9*220,330,320-.9*220,D,2);txt('never above the max',180,365,21,I,600)});
 grp(4,5,()=>{ttl(o,'Sinkhorn');let A=[[4,1,1,2],[1,5,2,1],[3,1,6,1],[1,2,1,4]].map(r=>r.map(v=>v/6));const n=Math.floor(p(4,.1,.8)*6.99);for(let k=0;k<n;k++)A=k%2?A.map(r=>r.map((v,j)=>v/A.reduce((s,q)=>s+q[j],0))):A.map(r=>{const s=r.reduce((x,y)=>x+y);return r.map(v=>v/s)});o.mat(50,75,54,4,4,(i,j)=>[Y,clamp(.15+A[i][j]),A[i][j].toFixed(2)]);for(let i=0;i<4;i++){txt(A[i].reduce((x,y)=>x+y).toFixed(2),295,102+i*54,19,B,700);txt(A.reduce((s,q)=>s+q[i],0).toFixed(2),77+i*54,310,19,R,700)}cap(o,n%2?'normalize the rows':'normalize the columns',n%2?B:R,370,23)})});

T('mamba',[],o=>{const{a,p,grp,op,txt,arrow,box}=o,W=['Anna','went','to','the','old','house'];
 const run=(k,sel)=>{const n=Math.floor(p(k,.05,.98)*5.99);W.forEach((w,i)=>{const x=36+i*57.6;op(i<=n?1:.3,()=>{box(x-26,330,52,40,i==n?Y:U,8);txt(w,x,351,17,i==n?C.bg:I,600)});if(i<=n){const kp=sel?[1,.1,.05,.05,.35,.9][i]:.5;arrow(x,325,x,245,sel?(kp>.5?G:D):D,1.5+kp*6);emb(o,x,130,6,G,sel?[1,1,1,1,2,3][i]:i+1,18);if(i<n)arrow(x+20,175,x+36,175,D,2.5)}})};
 grp(0,1,()=>{ttl(o,'The state');run(0);cap(o,'keep a part + add the new',I,410,22)});
 grp(1,2,()=>{ttl(o,'Older SSMs: fixed rules');run(1);cap(o,'same rule for every word',BAD,410,22)});
 grp(2,3,()=>{ttl(o,'Mamba: selective',G);run(2,1);cap(o,'keeps the name, skips “the”',G,410,21)});
 grp(3,4,()=>{axes(o,'length','memory to generate');const e=p(3,.05,.7)*280;o.curve(x=>335-.8*(x-45),45,45+e,R,5);o.curve(x=>290,45,45+e,G,5);txt('attention cache',185,130,21,R,700);txt('Mamba state',255,315,21,G,700)});
 grp(4,5,()=>{ttl(o,'Copy this exact sentence?');[['attention','has every token',R,.1],['Mamba','has a summary',G,.4]].forEach(([n,s,c,f],i)=>op(a(4,f),()=>{const y=90+i*140;box(24,y,312,112,U,16);txt(n,44,y+36,26,c,700,'left');txt(s,44,y+76,22,I,600,'left');txt(i?'✗':'✓',310,y+56,36,i?BAD:G,700)}))})});

T('hybrid',[],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 const st=(k,hi)=>{for(let i=0;i<12;i++)op(a(k,i*.03),()=>{const f=i%4==3;op(hi==null||hi==f?1:.3,()=>{box(60,375-i*27,240,23,f?R:G,6);txt(f?'attention':'linear',180,387-i*27,16,C.bg,700)})})};
 grp(0,1,()=>{ttl(o,'3 : 1');st(0);cap(o,'Qwen3-Next, Kimi Linear',I,430,20)});
 grp(1,2,()=>{const s=p(1)>.45;ttl(o,s?'fetch exact details':'carry the general flow',s?R:G);st(1,s)});
 grp(2,3,()=>{axes(o,'more attention layers →','score');const e=p(2,.1,.7)*280;o.curve(x=>130-(x-45)*.03,45,45+e,B,5);o.curve(x=>310-170*(1-Math.exp(-(x-45)/90)),45,45+e,R,5);txt('language quality',150,100,20,B,700);txt('recall',285,195,22,R,700)});
 grp(3,4,()=>{ttl(o,'MiniMax');[['hybrid',G,.05],['full attention',R,.3],['sparse attention',Y,.7]].forEach(([s,c,f],i)=>op(a(3,f),()=>{nd(o,180,115+i*110,250,64,s,c,26);if(i)arrow(180,40+i*110,180,78+i*110,D,4)}))});
 grp(4,5,()=>{ttl(o,'What to test');[['average scores','not enough',D,.05],['long recall','find a precise fact',Y,.35],['multi-step reasoning','use several facts',Y,.6]].forEach(([n,s,c,f],i)=>op(a(4,f),()=>{const y=85+i*98;box(24,y,312,80,U,14);txt(n,44,y+28,24,c,700,'left');txt(s,44,y+57,18,I,500,'left')}))})});

const SN=['The','cat','sleeps','on','the','warm','red','sofa'];
T('dlm',[],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 const g=(y,vis)=>SN.forEach((w,i)=>{const x=60+(i%4)*80,Y0=y+(i>>2)*56,s=vis(i);box(x-37,Y0,74,44,s?(s==2?Y:B):U,8);txt(s?w:'___',x,Y0+23,20,s?C.bg:D,600)});
 grp(0,1,()=>{ttl(o,'Training');g(90,i=>[0,2,3,6].includes(i));arrow(180,205,180,235,D,3);op(a(0,.45),()=>g(245,i=>[0,2,3,6].includes(i)?1:2));cap(o,'hide, then guess',I,395,22)});
 grp(1,2,()=>{const n=Math.floor(p(1,.1,.95)*3.99),R0=[0,1,2,1,0,2,2,1];ttl(o,'Step '+n);g(130,i=>R0[i]<n-1?1:R0[i]<n?2:0);cap(o,'keep the confident ones',I,320,22)});
 grp(2,3,()=>{const q=p(2,.05,.7);ttl(o,'Tokens per step');txt('one by one',24,110,21,R,600,'left');for(let i=0;i<Math.floor(q*6);i++)box(24+i*18,130,15,34,R,4);txt('diffusion',24,225,21,G,600,'left');for(let i=0;i<Math.floor(q*6)*8&&i<48;i++)box(24+(i%17)*18,245+Math.floor(i/17)*40,15,34,G,4);cap(o,'≈ 1,000 tokens / second',Y,410,24)});
 grp(3,4,()=>{ttl(o,'The clash',BAD);[['New York',0],['Los Angeles',1]].forEach(([s,i])=>nd(o,180,100+i*66,230,50,s,G,24));op(a(3,.45),()=>{arrow(180,200,180,235,D,4);nd(o,180,275,230,60,'New Angeles',BAD,27);cap(o,'chosen at the same time',I,365,22)})});
 grp(4,5,()=>{ttl(o,'Block by block');const n=Math.floor(p(4,.05,.9)*4.99);for(let b=0;b<4;b++)for(let i=0;i<4;i++)box(26+b*79+i*18,150,16,60,b<n?B:b==n?Y:U,4);cap(o,'parallel inside, in order outside',I,280,20)})});

const BL=(o,hi)=>{const L=[['embedding',B],['RMSNorm',G],['attention + RoPE',R],['RMSNorm',G],['SwiGLU or MoE',Y],['RMSNorm',G],['output table',B]],Ys=[405,335,287,225,177,95,47];o.line(50,405,50,47,'#5a4766',6);L.forEach(([s,c],i)=>o.op(hi.includes(i)?1:.22,()=>nd(o,205,Ys[i],210,40,s,c,21)));[[311,262],[201,152]].forEach(([,y],i)=>o.op(hi.includes(i*2+2)?1:.25,()=>{o.line(205,y+4,205,y-1,D,3);o.arrow(205,y-1,68,y-1,D,3);plus(o,50,y)}));o.op(hi.length>5||hi.includes(1)||hi.includes(3)?1:.3,()=>{o.box(86,130,240,232,D,16,2);o.txt('× N',338,246,19,I,700)})};
T('block',[],o=>{const{a,p,grp,op,txt,box}=o;
 grp(0,1,()=>BL(o,[0]));
 grp(1,2,()=>BL(o,[1,2]));
 grp(2,3,()=>BL(o,[3,4]));
 grp(3,4,()=>BL(o,p(3)<.35?[0,1,2,3,4,5,6].slice(1,5):[5,6]));
 grp(4,5,()=>{txt('2017',95,55,25,D,700);txt('today',265,55,25,G,700);[['sinusoids','RoPE'],['LayerNorm','RMSNorm'],['post-norm','pre-norm'],['multi-head','GQA, MLA'],['ReLU','SwiGLU, MoE']].forEach(([x,y],i)=>op(a(4,.05+i*.08),()=>{const Z=100+i*62;box(20,Z,150,48,U,10);txt(x,95,Z+25,20,I,600);box(190,Z,150,48,G,10);txt(y,265,Z+25,20,C.bg,700)}))})});

T('families',[],o=>{const{a,p,grp,op,txt,arrow,box}=o;
 const m=(x,y,s,f)=>o.mat(x,y,s,6,6,(i,j)=>[f(i,j)?R:'#2a1a31',1]);
 grp(0,1,()=>{ttl(o,'Encoder: BERT',B);m(84,80,32,()=>1);cap(o,'sees everything',I,315,23);op(a(0,.45),()=>cap(o,'classify · search · compare',B,365,21))});
 grp(1,2,()=>{ttl(o,'Decoder: GPT',R);m(84,80,32,(i,j)=>j<=i);cap(o,'sees the past',I,315,23);op(a(1,.55),()=>cap(o,'generate',R,365,24))});
 grp(2,3,()=>{ttl(o,'Both: T5',Y);nd(o,90,200,120,130,'encoder',B,24);nd(o,270,200,120,130,'decoder',R,24);op(a(2,.55),()=>{arrow(154,200,204,200,Y,6);txt('cross-attention',180,300,21,Y,700)});txt('reads',90,110,20,D,600);txt('writes',270,110,20,D,600)});
 grp(3,4,()=>{ttl(o,'Why decoder-only won');['one simple objective','every token trains','any task = text to continue'].forEach((s,i)=>op(a(3,.15+i*.22),()=>{box(24,90+i*95,312,74,U,14);txt(s,180,128+i*95,23,I,600)}))});
 grp(4,5,()=>{[['Encoder','search, embeddings',B,.1],['Both','speech (Whisper), translation',Y,.5]].forEach(([n,s,c,f],i)=>op(a(4,f),()=>{const y=100+i*145;box(24,y,312,116,U,16);txt(n,44,y+38,28,c,700,'left');txt(s,44,y+80,18,I,600,'left')}))})});

T('compare',[],o=>{const{a,p,grp,op,txt,box}=o;
 grp(0,1,()=>{ttl(o,'The common base');['decoder-only','pre-norm + RMSNorm','RoPE','SwiGLU'].forEach((s,i)=>op(a(0,.2+i*.14),()=>nd(o,180,110+i*76,280,60,s,[B,G,R,Y][i],25)))});
 grp(1,2,()=>card(o,1,'Llama 3',B,[['Dense',.15,'8B to 405B'],['Grouped-query attention',.35],['Simple to deploy',.6,'',G]]));
 grp(2,3,()=>card(o,2,'Qwen3',Y,[['+ QK-norm',.1,'stable training'],['Small: dense',.45,'from 0.6B'],['Large: mixture of experts',.65,'up to 235B, 22B active']]));
 grp(3,4,()=>card(o,3,'DeepSeek V3',R,[['Latent attention',.25,'small cache'],['8 experts of 256',.55,'671B, 37B active']]));
 grp(4,5,()=>card(o,4,'DeepSeek V4',G,[['1 million tokens',.1],['Compressed attention',.25],['Hyper-connections',.5],['1.6T, 49B active',.7]]))});

T('choose',[],o=>{const{a,p,grp,op,txt,box}=o;
 grp(0,1,()=>card(o,0,'Safe defaults',G,[['Pre-norm + RMSNorm',.15],['RoPE',.35],['SwiGLU',.5]]));
 grp(1,2,()=>card(o,1,'On a phone: memory',B,[['Small and dense',.3],['Grouped queries',.55],['Tied embeddings',.75]]));
 grp(2,3,()=>card(o,2,'At scale: compute',Y,[['Mixture of experts',.4,'more quality per operation']]));
 grp(3,4,()=>card(o,3,'Long texts: attention',R,[['Latent attention',.4],['Sliding window',.52],['Sparse attention',.65],['Hybrid layers',.8]]));
 grp(4,5,()=>card(o,4,'Unstable training',BAD,[['QK-norm',.12],['Gated attention',.25],['Lower learning rate',.35],['One change at a time',.55,'',Y]]))});

T('count',[],o=>{const{a,p,grp,op,txt,box}=o;
 grp(0,1,()=>{ttl(o,'Llama 3 8B, one layer');[['attention',42,R,.3],['feed-forward',176,Y,.6]].forEach(([n,v,c,f],i)=>op(a(0,f),()=>{const y=120+i*130;txt(n,24,y,22,c,700,'left');bar(o,24,y+18,v*1.15*a(0,f,.8),54,c,v+' M')}))});
 grp(1,2,()=>{[['32 layers','7 B',G,.05],['2 embedding tables','1 B',B,.35]].forEach(([n,v,c,f],i)=>op(a(1,f),()=>{const y=80+i*95;txt(n,24,y+25,23,I,600,'left');txt(v,336,y+25,34,c,700,'right')}));op(a(1,.65),()=>{o.line(24,255,336,255,D,2);txt('total',24,305,25,I,700,'left');txt('8 B',336,305,50,Y,700,'right')})});
 grp(2,3,()=>{txt('8 billion × 2 bytes',180,130,28,I,600);op(a(2,.55),()=>{txt('16 GB',180,230,76,G,700);cap(o,'just to load it',D,310,22)})});
 grp(3,4,()=>{ttl(o,'To train: 16 bytes');[['weights',4,B],['gradients',4,R],['optimizer',8,Y]].reduce((x,[n,v,c],i)=>{const w=v*19.5;op(a(3,.2+i*.12),()=>{box(24+x,110,w-4,64,c,8);txt(n,24+x+w/2-2,143,14,C.bg,700)});return x+w},0);op(a(3,.65),()=>txt('128 GB',180,270,70,BAD,700));op(a(3,.72),()=>cap(o,'classic full fine-tuning',D,345,20))});
 grp(4,5,()=>{[['run one token','2 × N',G,.15],['train on it','6 × N',BAD,.45]].forEach(([n,v,c,f],i)=>op(a(4,f),()=>{const y=90+i*145;box(24,y,312,116,U,16);txt(n,44,y+36,22,I,600,'left');txt(v,316,y+76,46,c,700,'right')}));cap(o,'N = number of parameters',D,400,19)})});
}
