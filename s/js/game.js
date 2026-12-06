const TOTAL=12,TIME=20;
const G={active:false,list:[],i:0,score:0,ok:0,bad:0,spent:0,left:TIME,tm:null,locked:false,order:[],seen:new Set(),
start(){let p=QUESTIONS.filter(q=>!G.seen.has(q.id));if(p.length<TOTAL){G.seen.clear();p=[...QUESTIONS]}
 p=p.sort(()=>Math.random()-.5).slice(0,TOTAL).sort((a,b)=>a.d-b.d);p.forEach(q=>G.seen.add(q.id));
 Object.assign(G,{list:p,i:0,score:0,ok:0,bad:0,spent:0,active:true});G.load()},
load(){const q=G.list[G.i];G.order=[0,1,2,3].sort(()=>Math.random()-.5);G.left=TIME;G.locked=false;const e=$('#qt');e.classList.remove('rev');void e.offsetWidth;e.classList.add('rev');G.render();clearInterval(G.tm);
 G.tm=setInterval(()=>{G.left--;G.ring();if(G.left<=5&&G.left>0)sfx.tick();if(G.left<=0)G.answer(-1)},1000)},
ring(){$('#tl').textContent=G.left;const f=$('#rf');f.style.strokeDashoffset=119.4*(1-G.left/TIME);f.classList.toggle('low',G.left<=5)},
L(){return lang==='hy'?0:1},
render(){if(!G.active)return;const q=G.list[G.i],L=G.L();
 $('#qn').textContent=`${G.i+1}/${TOTAL}`;$('#sc').textContent=G.score;$('#ok').textContent=G.ok;$('#bad').textContent=G.bad;G.ring();
 $('#pg').style.width=(G.i/TOTAL*100)+'%';$('#cat').textContent=t('cat')[q.c]+' • '+'★'.repeat(q.d);$('#qt').textContent=q.q[L];
 $('#ans').innerHTML='';G.order.forEach((oi,pos)=>{const b=document.createElement('button');b.innerHTML=`<b>${'ABCD'[pos]}</b>`;b.append(q.a[L][oi]);b.onclick=()=>G.answer(pos);if(G.locked){b.disabled=true;if(oi===q.k)b.className='ok'}$('#ans').append(b)})},
answer(pos){if(G.locked)return;G.locked=true;clearInterval(G.tm);const q=G.list[G.i],L=G.L(),btns=$$('#ans button');
 const good=pos>=0&&G.order[pos]===q.k;G.spent+=TIME-G.left;btns.forEach((b,p)=>{b.disabled=true;if(G.order[p]===q.k)b.classList.add('ok')});
 if(good){G.ok++;G.score+=100+G.left*2;sfx.ok()}else{G.bad++;btns[pos]&&btns[pos].classList.add('no');sfx.no();$('#info').textContent=(pos<0?t('late'):'')+t('right')+q.a[L][q.k]}
 $('#sc').textContent=G.score;$('#ok').textContent=G.ok;$('#bad').textContent=G.bad;$('#pg').style.width=((G.i+1)/TOTAL*100)+'%';
 setTimeout(()=>{$('#info').textContent='';G.i++;G.i>=TOTAL?G.end():G.load()},good?1500:2600)},
rank(){const k=G.ok;return k>=11?1:k>=9?2:k>=7?3:k>=5?4:5}, // 11-12 gold, 9-10 silver, 7-8 bronze, 5-6 4th, 0-4 5th
end(){G.active=false;clearInterval(G.tm);const r=G.rank(),n=P.name;show('result');music(false);
 $('#medal').innerHTML=r<=3?['🥇','🥈','🥉'][r-1]:`<span class="n">${r}</span>`;
 $('#rn').textContent=t('pl')[r-1]+t('place')+' — '+t('md')[r-1];$('#win').textContent=r===1?t('win')(n):t('nice')(n);
 $('#stats').innerHTML=`<span>${P.name} ${P.surname}</span><span>${t('score')}: <b>${G.score}</b></span><span>✔ ${t('okc')}: <b>${G.ok}</b></span><span>✖ ${t('badc')}: <b>${G.bad}</b></span><span>${t('time')}: <b>${(G.spent/TOTAL).toFixed(1)} ${t('sec')}</b></span>`;
 if(r<=3){sfx.win();for(let i=0;i<70;i++){const c=document.createElement('i');c.className='cf';c.style.cssText=`left:${Math.random()*100}vw;background:hsl(${Math.random()*60+20},90%,55%);animation-duration:${2+Math.random()*3}s;animation-delay:${Math.random()}s`;document.body.append(c);setTimeout(()=>c.remove(),6500)}}}};
