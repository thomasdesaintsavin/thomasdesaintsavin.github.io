{
const $=s=>document.querySelector(s),au=$('#au'),feed=$('#feed'),dlg=$('#dlg'),ic=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
// say = [intro, temps forts..., conclusion]. S[k] = début du temps fort k de la scène ; les temps forts non utilisés sont repliés.
for(const v of DATA){const n=v.k.length,L=v.k[n-1];v.c0=v.starts[1]-.15;v.c1=v.starts[n+1]-.1;v.S=[];
 for(let k=10;k>=0;k--){const i=v.k.indexOf(k);v.S[k]=i>=0?v.starts[i+1]:k>L?v.c1+(k===L+1?.3:1000*(k-L)):k<v.k[0]?k-1000:v.S[k+1]}}
const BY=Object.fromEntries(DATA.map(v=>[v.id,v])),of=t=>DATA.filter(v=>v.theme===t);
let sv={};try{sv=JSON.parse(localStorage.getItem('mlscroll2')||'{}')}catch{}
sv={mark:{},seen:{},rate:1,...sv};const save=()=>{try{localStorage.setItem('mlscroll2',JSON.stringify(sv))}catch{}};
let mode=null,cur=null,items=[],last=null,on=false,blobs={},clock=0,lastT=-1,lastN=0;

/* ---------- accueil ---------- */
function home(){const rev=DATA.filter(v=>sv.mark[v.id]==='review').length;
 const card=t=>{const n=of(t.id).length,s=of(t.id).filter(v=>sv.seen[v.id]).length;return n?`<button class="card on" style="--c:${t.color}" data-t="${t.id}">${ic(t.icon)}<b>${t.name}</b><small>${n} videos${s?`, ${s} watched`:''}</small><div class="bar"><i style="width:${s/n*100}%"></i></div></button>`:`<button class="card" style="--c:${t.color}" data-p="${t.id}">${ic(t.icon)}<b>${t.name}</b><small>Coming soon</small></button>`};
 $('#hc').innerHTML=`<button class="go" data-t="shuffle"><span><b>Shuffle everything</b>${DATA.length} videos, all themes mixed</span>${ic('M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3')}</button>${rev?`<button class="rev" data-t="review">Review later <span>${rev}</span></button>`:''}`+
 BLOCKS.map(([b,,ts])=>{const l=ts.map(x=>THEMES[x[0]]);return l.length?`<h2>${b}</h2><div class="grid">${l.map(card).join('')}</div>`:''}).join('');
 $('#hc').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>enter(b.dataset.t));
 $('#hc').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const t=THEMES[b.dataset.p];sheet(`<h3>${t.name}</h3><p>Planned videos</p><div style="margin-top:12px">${t.plan.map((x,i)=>`<div class="lk"><i>${i+1}</i><span>${x}</span></div>`).join('')}</div>`)})}
function leave(){au.pause();cur=null;items.forEach(i=>io.unobserve(i.e));items=[];feed.innerHTML='';mode=null;$('#watch').hidden=true;$('#home').hidden=false;home()}

/* ---------- fil ---------- */
const pool=()=>mode==='review'?DATA.filter(v=>sv.mark[v.id]==='review'):mode==='shuffle'?DATA:of(mode);
function batch(){const p=[...pool()];if(mode==='shuffle'){for(let i=p.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[p[i],p[j]]=[p[j],p[i]]}if(p.length>1&&p[0].id===last)p.push(p.shift())}if(p.length)last=p[p.length-1].id;return p}
function enter(m,first,tap=true){mode=m;on=tap;$('#home').hidden=true;$('#watch').hidden=false;items.forEach(i=>io.unobserve(i.e));items=[];cur=null;last=null;feed.innerHTML='';feed.scrollTop=0;
 if(location.hash!=='#'+m)location.hash=m;
 $('#tt').innerHTML=(m==='shuffle'?'Shuffle':m==='review'?'Review later':THEMES[m].name)+ic('M5 9l7 7 7-7');
 const p=batch();if(!p.length){$('#cnt').textContent='';feed.innerHTML='<p class="none">Nothing to review. Tap “Review” under a video to find it here.</p>';return}
 p.forEach(add);marks();let i=0;if(first)i=p.findIndex(v=>v.id===first);else if(THEMES[m]){i=p.findIndex(v=>!sv.seen[v.id]);if(i<0)i=0}
 if(i>0)feed.scrollTop=items[i].e.offsetTop-feed.offsetTop;go(items[Math.max(0,i)])}
function add(v){const e=document.createElement('section');e.className='vid';
 e.innerHTML=`<div class="stage"><canvas></canvas><div class="pause"><svg width="30" height="30" viewBox="0 0 24 24" fill="#1a0f1f"><path d="M7 4l14 8-14 8z"/></svg></div></div><div class="foot"><p>${v.title}</p><span>${THEMES[v.theme].name}</span><div class="row"><button data-e="ok">Got it</button><button data-e="review">Review</button><button data-f>Notes</button><button data-r></button></div></div><input class="seek" type="range" min="0" max="${v.dur}" step=".1" value="0" aria-label="Position">`;
 const it={v,e,cv:e.querySelector('canvas'),tex:[],seek:e.querySelector('.seek')},st=e.querySelector('.stage');
 const tx=(l,o)=>{const d=document.createElement('div');d.className='tex';if(window.katex)katex.render(l,d,{throwOnError:false});st.append(d);it.tex.push({d,...o})};
 for(const[k0,k1,y,l,z,f=0]of SCENES[v.scene].tex)if(v.k.includes(k0))tx(l,{y,z,a:v.S[k0]+f*(v.S[k0+1]-v.S[k0]),b:Math.min(v.S[k1]-.3,v.c1-.2)});
 if(v.tex)tx(v.tex,{y:395,z:v.tex.length>43?21:27,a:v.c1+.9,b:1e9});
 st.onclick=toggle;it.seek.oninput=()=>{au.currentTime=clock=+it.seek.value;lastT=-1};
 e.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{sv.mark[v.id]=sv.mark[v.id]===b.dataset.e?null:b.dataset.e;save();marks()});
 e.querySelector('[data-f]').onclick=()=>notes(v);
 e.querySelector('[data-r]').onclick=()=>{sv.rate={1:1.25,1.25:1.5,1.5:1}[sv.rate]||1;au.playbackRate=sv.rate;save();marks()};
 feed.append(e);items.push(it);io.observe(e)}
function marks(){for(const it of items){it.e.querySelectorAll('[data-e]').forEach(b=>b.setAttribute('aria-pressed',sv.mark[it.v.id]===b.dataset.e));it.e.querySelector('[data-r]').textContent=sv.rate+'×'}}
const io=new IntersectionObserver(es=>{for(const x of es)if(x.isIntersecting)go(items.find(i=>i.e===x.target))},{root:feed,threshold:.6});
const url=id=>blobs[id]||`audio/${id}.mp3?v=2`;
function load(id){if(!blobs[id]){blobs[id]=url(id);fetch(blobs[id]).then(r=>r.ok?r.blob():0).then(b=>{if(b)blobs[id]=URL.createObjectURL(b)}).catch(()=>{})}}
function go(it){if(!it||it===cur)return;cur=it;au.pause();au.src=url(it.v.id);au.defaultPlaybackRate=au.playbackRate=sv.rate;clock=0;lastT=-1;it.e.classList.toggle('paused',!on);if(on)play();
 const l=pool(),n=l.findIndex(v=>v.id===it.v.id);$('#cnt').textContent=mode==='shuffle'?'':`${n+1} / ${l.length}`;
 let i=items.indexOf(it);if(i>=items.length-2){batch().forEach(add);marks()}if(items[i+1])load(items[i+1].v.id)}
function play(){const it=cur;au.play().then(()=>it.e.classList.remove('paused')).catch(e=>{if(e.name!=='AbortError'&&it===cur)it.e.classList.add('paused')})}
function toggle(){on=true;if(au.paused)play();else{au.pause();cur.e.classList.add('paused')}}
au.onended=()=>{au.currentTime=clock=0;lastT=-1;if(cur)play()};

/* ---------- panneaux ---------- */
let was=false;
function sheet(h){was=!!cur&&!au.paused;if(was)au.pause();dlg.innerHTML='<button class="x">Close</button>'+h;dlg.querySelector('.x').onclick=()=>dlg.close();dlg.showModal();dlg.scrollTop=0}
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.onclose=()=>{if(was&&cur)play();was=false};
const jump=id=>{was=false;dlg.close();enter(BY[id].theme,id)};
const vids=l=>l.map((v,i)=>`<button class="lk" data-id="${v.id}"><i>${i+1}</i><span>${v.title}</span><em>${sv.mark[v.id]==='review'?'Review':sv.mark[v.id]==='ok'?'Got it':sv.seen[v.id]?'Watched':''}</em></button>`).join('');
const wire=()=>dlg.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>jump(b.dataset.id));
$('#tt').onclick=()=>{const t=THEMES[mode];if(t){sheet(`<h3>${t.name}</h3>${vids(of(mode))}<h4>Coming next</h4>${t.plan.map(x=>`<div class="lk"><span>${x}</span></div>`).join('')}`)}else sheet(`<h3>All videos</h3>${vids(pool())}`);wire()};
function notes(v){const n=NOTES[v.scene];sheet(`<h3>${v.title}</h3><p>${n.idea}</p><div class="f"></div><h4>Strengths</h4><ul>${n.pro.map(x=>`<li>${x}</li>`).join('')}</ul><h4>Limits</h4><ul>${n.con.map(x=>`<li>${x}</li>`).join('')}</ul><h4>Interview question</h4><p><b>${n.q[0]}</b><br>${n.q[1]}</p>${n.src?`<h4>Paper</h4><p><a href="https://arxiv.org/abs/${n.src[1]}" target="_blank" rel="noopener">${n.src[0]}</a></p>`:''}<h4>Related</h4>${n.links.map(([id,x])=>`<button class="lk" data-id="${id}"><span><b>${BY[id].title}</b>${x?`<br>${x}`:""}</span></button>`).join('')}`);
 if(window.katex)katex.render(n.f,dlg.querySelector('.f'),{throwOnError:false});wire()}

/* ---------- dessin ---------- */
const E=(t,a,l=.5)=>ease(clamp((t-a)/l));
function render(it,t){const c=it.cv,w=c.clientWidth,h=c.clientHeight,d=Math.min(3,devicePixelRatio||1);if(!w||!h)return;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
 const g=c.getContext('2d'),s=Math.min(w/360,h/460),X=(w-360*s)/2,Y=(h-460*s)/2,v=it.v,T=THEMES[v.theme];g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.setTransform(d*s,0,0,d*s,X*d,Y*d);
 const o=kit(g,t,v.S.slice(0,10),v.S[10]),{op,para,txt,box}=o;
 op(1-E(t,v.c0-.3,.3),()=>{ // intro : thème, titre, sujet
  g.save();g.translate(28,70);g.scale(3,3);g.strokeStyle=T.color;g.lineWidth=1.8;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(T.icon));g.restore();
  txt(T.name,28,182,20,T.color,600,'left');const H=para(v.title,28,226,310,v.title.split(' ').some(q=>q.length>14)?36:42,C.ink,300);op(E(t,1.2,.6),()=>para(v.hook,28,226+H+10,300,21,C.dim,400,'left',1.3))});
 const m=Math.min(E(t,v.c0,.35),1-E(t,v.c1-.25,.25));if(m>.002){g.save();g.globalAlpha=m;SCENES[v.scene].draw(o);g.restore()}
 op(E(t,v.c1,.35),()=>{ // conclusion : l'essentiel
  box(28,40,122,34,C.v,17);txt('Remember',89,58,18,C.bg,700);let y=128;v.recap.forEach((r,i)=>op(E(t,v.c1+.3+i*.55,.5),()=>{g.save();box(28,y-15,8,30,[C.q,C.k,C.v][i],4);y+=para(r,50,y,285,27,C.ink,500,'left',1.2)+22;g.restore()}))});
 for(const x of it.tex){x.d.style.top=Y+x.y*s+'px';x.d.style.fontSize=x.z*s+'px';x.d.style.opacity=t>=x.a&&t<x.b?1:0}
 if(document.activeElement!==it.seek||!au.paused)it.seek.value=t}
function loop(n){if(cur){let t=au.currentTime;if(!au.paused){if(t===lastT)t=Math.min(clock+(n-lastN)/1000*au.playbackRate,lastT+.3);else lastT=t;clock=t}lastN=n;render(cur,t);if(t>cur.v.dur*.6&&!sv.seen[cur.v.id]){sv.seen[cur.v.id]=1;save()}const i=items.indexOf(cur);for(const k of[i-1,i+1])if(items[k]&&!items[k].drawn){items[k].drawn=1;render(items[k],0)}}requestAnimationFrame(loop)}
addEventListener('keydown',e=>{if(!cur||dlg.open||e.target.matches('button,input'))return;const i=items.indexOf(cur);if(e.key===' '){e.preventDefault();toggle()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();items[i+(e.key==='ArrowDown'?1:-1)]?.e.scrollIntoView({behavior:'smooth'})}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cur&&!au.paused){au.pause();cur.e.classList.add('paused')}});
addEventListener('resize',()=>items.forEach(i=>i.drawn=0));
function route(){const h=location.hash.slice(1);if(h===(mode||''))return;if(h==='shuffle'||h==='review'||(THEMES[h]&&of(h).length))enter(h,null,on);else leave()}
$('#back').onclick=()=>{leave();history.replaceState(null,'',location.pathname+location.search)};addEventListener('hashchange',route);
home();route();if(document.fonts)document.fonts.load('300 42px "Inter Tight"').then(()=>items.forEach(i=>i.drawn=0));requestAnimationFrame(loop);
window.__t=(id,t)=>{const it=items.find(i=>i.v.id===id);render(it,t);return it}; // aperçu d'une image précise
}
