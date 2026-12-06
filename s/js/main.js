const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let lang='hy',P={name:'',surname:'',gender:'girl'};
const t=k=>TR[lang][k];
const IMG={girl:'assets/images/girl.jpg',boy:'assets/images/boy.jpg'};
const A={ctx:null,vol:.5,mute:false,music:true,timer:null};
function tone(f,d=.15,type='sine',when=0,v=1){if(A.mute||A.vol<=0)return;try{A.ctx=A.ctx||new(window.AudioContext||window.webkitAudioContext)();const c=A.ctx,o=c.createOscillator(),g=c.createGain(),s=c.currentTime+when;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.25*A.vol*v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(c.destination);o.start(s);o.stop(s+d)}catch(e){}}
const sfx={ok:()=>[523,659,784].forEach((f,i)=>tone(f,.25,'triangle',i*.1)),no:()=>[220,165].forEach((f,i)=>tone(f,.3,'sawtooth',i*.15)),win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,.35,'triangle',i*.15)),tick:()=>tone(880,.05,'square',0,.4)};
function music(on){clearInterval(A.timer);if(!on||!A.music)return;let n=0;const sc=[220,262,330,392,330,262];A.timer=setInterval(()=>tone(sc[n++%6],.45,'sine',0,.5),450)}
function save(){try{localStorage.setItem('smartest',JSON.stringify({lang,P}))}catch(e){}}
function show(id){$$('.screen').forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo(0,0)}
function setLang(l){lang=l;document.documentElement.lang=l;$$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));$$('.lg').forEach(b=>b.classList.toggle('on',b.dataset.l===l));G.render();if(!G.active&&$('#result').classList.contains('active'))G.end();save()}
function setGender(g){P.gender=g;$$('.gb').forEach(b=>b.classList.toggle('on',b.dataset.g===g));$$('.card').forEach(c=>c.classList.toggle('sel',c.dataset.g===g));save()}
try{const d=JSON.parse(localStorage.getItem('smartest'));if(d){lang=d.lang||'hy';P=d.P||P}}catch(e){}
$('#fName').value=P.name;$('#fSur').value=P.surname;setLang(lang);setGender(P.gender);
$('#startBtn').onclick=()=>{music(true);show('choose')};
$$('.card').forEach(c=>c.onclick=()=>{setGender(c.dataset.g);setTimeout(()=>show('register'),350)});
$$('.gb').forEach(b=>b.onclick=()=>setGender(b.dataset.g));
$$('.lg').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
$('#goBtn').onclick=()=>{const n=$('#fName').value.trim(),s=$('#fSur').value.trim();if(!n||!s){$('#err').textContent=t('need');return}
 $('#err').textContent='';P.name=n;P.surname=s;save();$('#pn').textContent=n+' '+s;$('#av').src=IMG[P.gender];show('game');music(true);G.start()};
$('#againBtn').onclick=()=>{$('#pn').textContent=P.name+' '+P.surname;show('game');music(true);G.start()};
$('#menuBtn').onclick=()=>{G.active=false;clearInterval(G.tm);show('intro')};
$('#muteBtn').onclick=()=>{A.mute=!A.mute;$('#muteBtn').textContent=A.mute?'🔇':'🔊';music(!A.mute)};
$('#vol').oninput=e=>A.vol=+e.target.value;
$('#musicBtn').onclick=()=>{A.music=!A.music;$('#musicBtn').style.opacity=A.music?1:.4;music(A.music&&!$('#intro').classList.contains('active'))};
document.addEventListener('keydown',e=>{if(!G.active||G.locked||!$('#game').classList.contains('active'))return;const p='abcd'.indexOf(e.key.toLowerCase());const n='1234'.indexOf(e.key);const k=p>=0?p:n;if(k>=0)G.answer(k)});
