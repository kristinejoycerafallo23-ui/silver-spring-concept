// Content you can edit: [name, description]
const S=[['Companionship','Conversation, walks and someone to share the day with, in the comfort of home.'],
['Personal care','Respectful help with bathing, dressing, grooming and moving around safely.'],
['Live-in care','A caregiver at home day and night, for steady support.'],
['Hourly care','A few hours at a time, on the days you need an extra hand.'],
['Hospital to home','Support with meals, rest and daily routines while your loved one recovers.'],
['Respite care','Time for you to rest, while someone kind steps in.'],
['Meals and housekeeping','Home-cooked meals, laundry and a tidy home.'],
['Medication reminders','A friendly prompt, so medication stays on schedule.'],
['Errands and appointments','Groceries, medicine pickup and company at appointments.']];
const T=['Palos Heights','Palos Hills','Palos Park','Worth','Bridgeview'];
const $=i=>document.getElementById(i),opt=(v,t)=>`<option value="${v}">${t}</option>`,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fill=(id,h)=>{if($(id))$(id).innerHTML=h};
['s1','f1'].forEach(k=>fill(k,S.map((x,i)=>opt(i,x[0])).join('')));['s3','f3'].forEach(k=>fill(k,T.map(t=>opt(t,t)).join('')));
if($('s1')){$('s1').onchange=()=>$('ans').textContent=S[$('s1').value][1];$('s1').onchange()}

// Pop-up form
const d=$('d'),F=d.querySelector('form'),K=d.querySelector('.ok');let seen=0;try{seen=+sessionStorage.seen||0}catch(e){}
const open=(i,t)=>{seen=1;try{sessionStorage.seen=1}catch(e){}F.hidden=false;K.hidden=true;$('f1').value=i??($('s1')?$('s1').value:0);$('f3').value=t??($('s3')?$('s3').value:T[0]);d.showModal()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)open(b.dataset.i,b.dataset.t);if(e.target===d||e.target.closest('.cl,[data-x]'))d.close()});
F.onsubmit=e=>{e.preventDefault();F.reset();F.hidden=true;K.hidden=false};
setTimeout(()=>{if(!seen&&!location.search.includes('nopop'))open()},25000); // opens by itself after 25 seconds

document.querySelectorAll('.demo').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.reset();f.querySelector('.sent').hidden=false});
document.addEventListener('click',e=>{const m=document.querySelector('.menu');if(m.open&&(!m.contains(e.target)||e.target.closest('a')))m.open=false});

// A day with your caregiver: [time, title, text, background]
const D=[['8:00','A gentle start','A steady hand getting out of bed, then help with washing and dressing.','#2B5DBB'],
['9:00','Breakfast, the usual way','A favorite breakfast, a tidy kitchen and a friendly reminder to take medication.','#204CA6'],
['11:30','Ready for therapy','Coat on, walker ready. Silver Spring Transit can take care of the ride.','#1A3E8C'],
['3:00','Good company','Photos, stories and an afternoon walk with someone who enjoys the conversation.','#112C69']];
let dayT=()=>null;
if($('day')){const ap=$('ap'),day=$('day'),stops=[.05,.35,.65,.95],AL=ap.getTotalLength(),at=t=>{const p=ap.getPointAtLength(t*AL);return[p.x/1200,p.y/180]};
$('tx').innerHTML=D.map(x=>`<article><b>${x[0]}</b><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join('');
$('arc').insertAdjacentHTML('beforeend',D.map((x,i)=>{const[a,b]=at(stops[i]);return`<button style="left:${a*100}%;top:${b*100}%" data-k="${i}">${x[0]} ${i<3?'am':'pm'}</button>`}).join(''));
const prog=()=>{const q=day.getBoundingClientRect();return Math.min(1,Math.max(0,(95-q.top)/(q.height-innerHeight+95)))};
let cur=-1;const step=()=>{const k=Math.min(3,Math.floor(prog()*4));if(k===cur)return;cur=k;$('st').style.background=D[k][3];for(const g of[$('ph').children,$('tx').children,$('arc').querySelectorAll('button')])[...g].forEach((n,i)=>n.classList.toggle('on',i===k))};
addEventListener('scroll',step,{passive:true});step();
$('arc').onclick=e=>{const b=e.target.closest('button');if(b)scrollTo({top:day.offsetTop+(day.offsetHeight-innerHeight)*(+b.dataset.k+.5)/4})};
dayT=()=>{const H=innerHeight,q=day.getBoundingClientRect();if(!(q.top<H*.45&&q.bottom>H*.75))return null;const a=$('arc').getBoundingClientRect(),p=prog()*4,i=Math.min(3,Math.floor(p)),f=p-i,j=Math.min(3,i+1),t=stops[i]+(stops[j]-stops[i])*Math.max(0,(f-.55)/.45),[u,v]=at(t);return{x:a.left+u*a.width,y:a.top+v*a.height-24}}}

// Butterfly: flies with the visitor, rests beside each heading, then completes the logo
const mark=$('mark');
if(still){mark.classList.add('on');$('b').style.display='none'}
else{const b=$('b'),L=b.querySelector('.wl'),R=b.querySelector('.wr'),perch=[...document.querySelectorAll('[data-perch]')];
let x=innerWidth*.98,y=-60,ang=0,ph=0,last=0;
const spot=()=>{const H=innerHeight,m=mark.getBoundingClientRect();if(m.top<H*.74)return{x:m.left+m.width/2,y:m.top+m.height*.42,end:1};
 const w=dayT();if(w)return w;
 let o,bd=1e9;for(const e of perch){const c=e.getBoundingClientRect();if(!c.width)continue;const[u,v]=e.dataset.perch.split(',').map(Number),py=c.top+c.height*v,k=Math.abs(py-H*.42);if(k<bd){bd=k;o={x:Math.min(innerWidth-48,c.left+c.width*u),y:py}}}return o||{x:innerWidth*.9,y:H*.3}};
const tick=t=>{requestAnimationFrame(tick);if(document.hidden)return;const dt=Math.min(40,t-last)/16.7;last=t;const s=spot(),dx=s.x-x,dy=s.y-y,ds=Math.hypot(dx,dy);
 x+=dx*.045*dt;y+=dy*.045*dt;const go=Math.min(1,ds/170);ph+=(.03+go*.32)*dt;
 const flap=go>.08?36+32*Math.sin(ph*2):24+16*Math.sin(ph);ang+=(Math.max(-26,Math.min(26,dx*.12))-ang)*.1*dt;
 if(s.end&&ds<24)mark.classList.add('on');if(!s.end)mark.classList.remove('on');
 b.style.opacity=mark.classList.contains('on')?0:1;
 b.style.transform=`translate(${x-b.offsetWidth/2+Math.sin(ph*.9)*go*14}px,${y-b.offsetHeight/2+Math.cos(ph*1.3)*go*14}px) rotate(${ang}deg)`;
 L.style.transform=`rotateY(${flap}deg)`;R.style.transform=`rotateY(${-flap}deg)`};requestAnimationFrame(tick)}
