{
const $=s=>document.querySelector(s),DOMS=['Algèbre linéaire','Probabilités et information','Stats, inférence, sampling','Optimisation','Stratégie selon les données','Supervisé classique','Non supervisé','Bayésien et graphiques','Bases du deep learning','Toutes les loss','Architectures classiques','Self-supervised','Distillation et compression','Transformers','Pré-entraînement et systèmes','Post-training et fine-tuning','Inférence et agents','Interprétabilité et sûreté','Vision','Multimodal et audio','Modèles génératifs','Diffusion et flow matching','World models et JEPA','RL','Multi-agent et jeux','Robotique et contrôle','SLAM et robot learning','Graphes, géométrie, transport','Séries, causalité, reco','Théorie','Culture G des modèles','Entretien et recherche'];
const BLOCS=[['Fondations',0,4],['ML classique',4,8],['Deep learning',8,13],['Transformers et LLM',13,18],['Vision, génératif, world models',18,23],['Décision et robotique',23,27],['Spécialités et recherche',27,32]];
// chaque vidéo joue une partie des 10 temps forts de sa scène : les autres sont repliés avant, à zéro seconde, ou après la fin
for(const v of DATA){const L=v.k[v.k.length-1];v.S=[];for(let k=10;k>=0;k--){const i=v.k.indexOf(k);v.S[k]=i===0?-.4:i>0?v.starts[i]:k>L?v.duree+(k===L+1?0:1000*(k-L)):k<v.k[0]?k-1000:v.S[k+1]}}
const PREM=s=>DATA.find(v=>v.scene===s);
const BY=Object.fromEntries(DATA.map(v=>[v.id,v])),au=$('#au'),feed=$('#feed'),dlg=$('#dlg');
let sv={}; try{sv=JSON.parse(localStorage.getItem('mlscroll')||'{}')}catch{}
sv={etat:{},rate:1,...sv}; const save=()=>{try{localStorage.setItem('mlscroll',JSON.stringify(sv))}catch{}};
let mode='random',cur=null,items=[],last=null,on=false,blobs={},clock=0,lastT=0,lastN=0;
const MODES=[['random','Aléatoire'],['revoir','À revoir'],['d13','Transformers'],['doms','Domaines']];
const pool=()=>mode==='revoir'?DATA.filter(v=>sv.etat[v.id]==='revoir'):mode==='random'?DATA:DATA.filter(v=>'d'+(v.dom-1)===mode);
function batch(){let p=[...pool()];if(mode==='random'){p=p.flatMap(v=>sv.etat[v.id]==='revoir'?[v,v]:[v]);for(let i=p.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[p[i],p[j]]=[p[j],p[i]]}for(let i=0;i<p.length;i++){const b=i?p[i-1].id:last;if(p[i].id===b){const j=p.findIndex((q,k)=>k>i&&q.id!==b);if(j>0)[p[i],p[j]]=[p[j],p[i]]}}}if(p.length)last=p[p.length-1].id;return p}
const I={ok:'<path d="M4 12l5 6L20 6"/>',re:'<path d="M4 12a8 8 0 1 1 3 6M4 12V6M4 12h6"/>',fi:'<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>'};
function add(v){const e=document.createElement('section');e.className='vid';
 e.innerHTML=`<div class="stage"><canvas></canvas><div class="pause"><svg width="30" height="30" viewBox="0 0 24 24" fill="#1a0f1f"><path d="M7 4l14 8-14 8z"/></svg></div></div><div class="foot"><div><div class="cap"></div><p class="ti">${v.titre}</p><span class="dom">${DOMS[v.dom-1]}</span></div><div class="rail"><button data-e="ok"><svg viewBox="0 0 24 24">${I.ok}</svg>Acquis</button><button data-e="revoir"><svg viewBox="0 0 24 24">${I.re}</svg>À revoir</button><button data-f><svg viewBox="0 0 24 24">${I.fi}</svg>Fiche</button><button data-r></button></div></div><input class="seek" type="range" min="0" max="${v.duree}" step=".1" value="0" aria-label="Position dans la vidéo">`;
 const it={v,e,cv:e.querySelector('canvas'),tex:[],cap:e.querySelector('.cap'),seek:e.querySelector('.seek')},st=e.querySelector('.stage');
 for(const x of SCENES[v.scene].tex){if(!v.k.includes(x[0]))continue;const d=document.createElement('div');d.className='tex';if(window.katex)katex.render(x[3],d,{throwOnError:false,displayMode:false});st.append(d);it.tex.push([d,x])}
 st.onclick=()=>toggle();it.seek.oninput=()=>{seek(+it.seek.value)};
 e.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{sv.etat[v.id]=sv.etat[v.id]===b.dataset.e?null:b.dataset.e;save();marks()});
 e.querySelector('[data-f]').onclick=()=>fiche(v);
 e.querySelector('[data-r]').onclick=()=>{sv.rate={1:1.25,1.25:1.5,1.5:1}[sv.rate]||1;au.playbackRate=sv.rate;save();marks()};
 // phrases du sous-titre, minutées au prorata des caractères
 it.sub=[];v.beats.forEach((b,i)=>{b=b.replace(/\bd k\b/g,'dₖ').replace(/K V\b/g,'K/V').replace(/« /g,'«\u00a0').replace(/ ([»?:!])/g,'\u00a0$1');const s=b.match(/[^.?!:]+(?:[.?!:]+(?=\s|$)|[.?!:]+\S*|$)/g).map(x=>x.trim()).filter(Boolean),m=[];for(const x of s){const l=m.length-1;if(l>=0&&(m[l].length<14||x.length<8)&&(m[l]+x).length<95)m[l]+=' '+x;else m.push(x)}const T=m.join('').length,E=i<v.beats.length-1?v.starts[i+1]:v.duree;let t=v.starts[i];for(const x of m){it.sub.push([t,x]);t+=(E-.3-v.starts[i])*x.length/T}});
 feed.append(e);items.push(it);io.observe(e)}
function marks(){for(const it of items){it.e.querySelectorAll('[data-e]').forEach(b=>b.setAttribute('aria-pressed',sv.etat[it.v.id]===b.dataset.e));it.e.querySelector('[data-r]').innerHTML=`<b>${String(sv.rate).replace('.',',')}×</b>vitesse`}}
const io=new IntersectionObserver(es=>{for(const x of es)if(x.isIntersecting)go(items.find(i=>i.e===x.target))},{root:feed,threshold:.6});
const url=id=>blobs[id]||`audio/${id}.mp3`;
function load(id){if(!blobs[id]){blobs[id]=url(id);fetch(blobs[id]).then(r=>r.ok?r.blob():0).then(b=>{if(b)blobs[id]=URL.createObjectURL(b)}).catch(()=>{})}}
function go(it){if(!it||it===cur)return;cur=it;au.pause();au.src=url(it.v.id);au.playbackRate=au.defaultPlaybackRate=sv.rate;clock=0;it.e.classList.toggle('paused',on===false);if(on)play();const i=items.indexOf(it);if(i>=items.length-2){batch().forEach(add);marks()}if(items[i+1])load(items[i+1].v.id)}
function play(){const it=cur;au.play().then(()=>it.e.classList.remove('paused')).catch(e=>{if(e.name!=='AbortError'&&it===cur)it.e.classList.add('paused')})}
function toggle(){on=true;if(au.paused)play();else{au.pause();cur.e.classList.add('paused')}}
function seek(t){au.currentTime=t;clock=t}
au.onended=()=>{seek(0);play()};
function setMode(m){mode=m;items.forEach(i=>io.unobserve(i.e));items=[];cur=null;last=null;au.pause();feed.innerHTML='';feed.scrollTop=0;
 $('#modes').innerHTML=MODES.map(([k,l])=>`<button data-m="${k}" aria-pressed="${k===m}">${l}</button>`).join('');
 $('#modes').querySelectorAll('button').forEach(b=>b.onclick=()=>b.dataset.m==='doms'?doms():setMode(b.dataset.m));
 const p=batch();if(!p.length){feed.innerHTML='<div class="vide"><p>Rien à revoir pour l\'instant. Touche « À revoir » sur une vidéo et elle arrive ici.</p><button class="big">Scroller au hasard</button></div>';feed.querySelector('button').onclick=()=>setMode('random');return}
 p.forEach(add);marks()}
function open(h){dlg.innerHTML='<button class="x">Fermer</button>'+h;dlg.querySelector('.x').onclick=()=>dlg.close();dlg.showModal();dlg.scrollTop=0}
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
let was=false;function hold(){was=on&&!au.paused;if(was)au.pause()}dlg.onclose=()=>{if(was&&cur)play();was=false};
function fiche(v){hold();const f=FICHES[v.scene];open(`<h2>${v.titre}</h2><p>${f.idee}</p><div class="f"></div><h3>Avantages</h3><ul>${f.plus.map(x=>`<li>${x}</li>`).join('')}</ul><h3>Limites</h3><ul>${f.moins.map(x=>`<li>${x}</li>`).join('')}</ul><h3>Autre question piège</h3><p>${f.piege}</p><h3>Liens</h3>${f.liens.map(([id,x])=>id?`<button class="lk" data-id="${PREM(id).id}"><b>${PREM(id).titre}</b><br>${x}</button>`:`<p class="lk">${x}</p>`).join('')}`);
 if(window.katex)katex.render(f.formule,dlg.querySelector('.f'),{throwOnError:false});
 dlg.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{was=false;dlg.close();const i=items.indexOf(cur);add(BY[b.dataset.id]);const n=items.pop();items.splice(i+1,0,n);cur.e.after(n.e);marks();n.e.scrollIntoView({behavior:'smooth'})})}
function doms(){hold();open('<h2>32 domaines</h2><p>Un seul est ouvert pour le pilote.</p>'+BLOCS.map(([n,a,b])=>`<h4>${n}</h4>`+DOMS.slice(a,b).map((d,i)=>{const c=DATA.filter(v=>v.dom===a+i+1).length;return c?`<button class="do on" data-d="d${a+i}"><span>${d}</span><span>${c} vidéos</span></button>`:`<div class="do"><span>${d}</span><span>à venir</span></div>`}).join('')).join(''));
 dlg.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{was=false;dlg.close();setMode(b.dataset.d)})}
function render(it,t){const c=it.cv,w=c.clientWidth,h=c.clientHeight,d=Math.min(3,devicePixelRatio||1);if(!w||!h)return;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
 const g=c.getContext('2d'),s=Math.min(w/360,h/460),X=(w-360*s)/2,Y=(h-460*s)/2,v=it.v;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.setTransform(d*s,0,0,d*s,X*d,Y*d);
 const o=kit(g,t,v.S.slice(0,10),v.S[10]);SCENES[v.scene].draw(o);
 for(const[e,x]of it.tex){const S=v.S,a=S[x[0]]+(x[5]||0)*(S[x[0]+1]-S[x[0]]);e.style.top=Y+x[2]*s+'px';e.style.fontSize=x[4]*s+'px';e.style.opacity=t>=a-(x[0]||x[5]?0:1)&&t<S[x[1]]-.3?1:0}
 let q='';for(const[a,b]of it.sub)if(t>=a-.05)q=b;if(it.cap.textContent!==q)it.cap.textContent=q;
 if(document.activeElement!==it.seek||!au.paused)it.seek.value=t}
function loop(n){if(cur){let t=au.currentTime;if(!au.paused){if(t===lastT)t=clock+(n-lastN)/1000*au.playbackRate,t=Math.min(t,lastT+.3);else lastT=t;clock=t}lastN=n;render(cur,t);const i=items.indexOf(cur);for(const k of[i-1,i+1])if(items[k]&&!items[k].drawn){items[k].drawn=1;render(items[k],0)}}requestAnimationFrame(loop)}
addEventListener('keydown',e=>{if(dlg.open||e.target.matches('button,input')||!on)return;const i=items.indexOf(cur);if(e.key===' '){e.preventDefault();toggle()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();items[i+(e.key==='ArrowDown'?1:-1)]?.e.scrollIntoView({behavior:'smooth'})}});
addEventListener('visibilitychange',()=>{if(document.hidden&&cur&&!au.paused){au.pause();cur.e.classList.add('paused')}});
addEventListener('resize',()=>items.forEach(i=>i.drawn=0));
$('#go').onclick=()=>{$('#start').remove();on=true;if(cur)play()};
{let s='';for(let i=0;i<7;i++)for(let j=0;j<=i;j++)s+=`<rect x="${20+j*40}" y="${10+i*40}" width="37" height="37" rx="6" fill="${i===j?'#ff8fa3':j===1?'#ffd98a':'#8fd0ff'}" opacity="${(.2+.8*rnd(i*7+j*3)).toFixed(2)}"/>`;$('#deco').innerHTML=s}
setMode('random');requestAnimationFrame(loop);
window.__t=(id,t)=>{const it=items.find(i=>i.v.id===id);render(it,t);return it}; // aperçu d'une image précise
}
