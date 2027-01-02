'use strict';
(()=>{
const q=s=>document.querySelector(s), $=el;
const fx=$('effects'), hero=q('.ocean'), guide=$('scientist'), small=$('sidekick'), menuBar=q('.mast'), end=$('secret'), world=q('.world'), stage=q('.camera'), plot=q('.plot'), report=$('report');
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const svg=what=>'<svg aria-hidden="true" viewBox="0 0 640 540"><use href="#'+what+'"/></svg>';
let noteTimeout;
function toast(message){
  $('notice').textContent=message;
  $('notice').classList.add('visible');
  clearTimeout(noteTimeout);
  noteTimeout=setTimeout(()=>$('notice').classList.remove('visible'),2450);
}
function transient(node,ms,parent=fx){
  parent.append(node);
  setTimeout(()=>node.remove(),ms);
  return node;
}
function place(node,x,y){node.style.left=x+'px';node.style.top=y+'px';return node}
function animate(node,frames,duration){
  if(node?.animate && !reduced.matches) node.animate(frames,{duration,easing:'ease-in-out'});
}

// Chỉ chia sẻ số đếm giữa hai trang trong cùng một thẻ. Không gửi lên máy chủ.
const sessionKey='vnu1001-canyon:v2:'+new URL('.',location.href).pathname;
const isFile=location.protocol==='file:';
const prefix='vnu1001:chuyen-trang:';
const controls=[guide,small].filter(Boolean);
const taskDialog=$('detail');
const counts={time:0,open:new Set(),pokes:0,nose:0,melt:0,select:0,seconds:Array(6).fill(0)};
function readCounts(fresh=false){
 let raw=null;
 try{
   if(fresh) sessionStorage.removeItem(sessionKey);
   else raw=sessionStorage.getItem(sessionKey);
 }catch{}
 // Một số trình duyệt không cho các tệp cục bộ chia sẻ sessionStorage.
 if(isFile && window.name.startsWith(prefix)){
   if(!fresh)raw=window.name.slice(prefix.length);
   window.name='';
 }
 let saved;
 try{saved=JSON.parse(raw)}catch{}
 const number=v=>Number.isFinite(v)&&v>=0?v:0;
 for(const k of ['time','pokes','nose','melt','select'])counts[k]=number(saved?.[k]);
 counts.open=new Set(Array.isArray(saved?.open)?saved.open.filter(i=>Number.isInteger(i)&&i>=0&&i<6):[]);
 counts.seconds=Array.from({length:6},(_,i)=>number(saved?.seconds?.[i]));
}
function saveCounts(){
 const raw=JSON.stringify({...counts,open:[...counts.open]});
 try{sessionStorage.setItem(sessionKey,raw)}catch{}
 return raw;
}
readCounts(performance.getEntriesByType('navigation')[0]?.type==='reload');
if(isFile)document.addEventListener('click', e=>{
 const link=e.target.closest('a[href]');
 if(!link || e.defaultPrevented || link.target || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || window.name)return;
 const next=new URL(link.href);
 if(next.protocol==='file:' && next.pathname!==location.pathname &&
    ['index.html','projects.html'].some(name=>new URL(name,location.href).pathname===next.pathname)){
   tick();
   window.name=prefix+saveCounts();
 }
});
let active=-1, last=performance.now(), running=!document.hidden;
function tick(){
 const now=performance.now();
 if(running){
   const seconds=(now-last)/1000;
   counts.time+=seconds;
   if(active>=0 && active<6) counts.seconds[active]+=seconds;
 }
 last=now;
}
function run(state){tick();running=state}
document.addEventListener('visibilitychange',()=>{
 run(!document.hidden&&!report?.open);
 if(document.hidden)saveCounts();
 if(oceanAudio&&soundOn) (document.hidden?oceanAudio.suspend():oceanAudio.resume()).catch(()=>{});
});
window.addEventListener('pagehide',()=>{run(false);saveCounts()});
window.addEventListener('pageshow',e=>{
 if(e.persisted){
   readCounts();
   last=performance.now();
   if(active>=0 && active<6)counts.open.add(active);
 }
 run(!document.hidden&&!report?.open);
});
function viewItem(i){
 tick(); active=i;
 if(i>=0 && i<6)counts.open.add(i);
 hideHint();
}
document.addEventListener('mo-bai',e=>viewItem(e.detail));
taskDialog?.addEventListener('close',()=>{if(!taskDialog.open)viewItem(-1)});
const clock=(n,long=false)=>{
 if(n>0 && n<1 && !long)return '< 1 giây';
 const t=Math.floor(n);
 return pad(Math.floor(t/60))+(long?' phút ':':')+pad(t%60)+(long?' giây':'');
};
function populate(){
 const c=counts;
 const score=2*c.open.size+c.pokes+c.nose+c.melt+c.select;
 $('duration').textContent=clock(c.time,true);
 $('opened').textContent=c.open.size+'/6';
 $('pokes').textContent=c.pokes;
 $('curious').textContent=score>=15?'Đáng quan ngại':score>=9?'Rất tò mò':score>=4?'Bắt đầu tò mò':'Còn giữ kẽ';
 $('score').textContent='Tổng cộng '+score+' điểm. Ngoài các bài tập và những lần chọc Canyon, bạn đã đánh thức gấu '+c.nose+' lần, tìm thấy hình ẩn '+c.select+' lần và làm tan '+c.melt+' mảng băng.';
 const maximum=Math.max(...c.seconds);
 $('duration-chart').replaceChildren(...c.seconds.map((time,i)=>{
   const row=tag('div'),bar=tag('span'),fill=tag('i');
   fill.style.width=(maximum?100*time/maximum:0)+'%';
   bar.append(fill);
   row.append(tag('div','','Bài '+pad(i+1)),bar,tag('b','',clock(time)));
   row.title=baiGoc[i].title;
   return row;
 }));
 const leaders=c.seconds.flatMap((n,i)=>Math.floor(n)===Math.floor(maximum)?[pad(i+1)]:[]);
 const workTime=c.seconds.reduce((a,b)=>a+b,0);
 $('insight').textContent=!c.open.size?'Cá thể này đã tới tận đây mà chưa mở bài nào. Tôi xin ghi nhận khả năng cuộn trang.':
 maximum<1?'Đã có lượt mở bài, nhưng chưa bài nào được mở trọn một giây.':
 (leaders.length===1?'Bài '+leaders[0]+' được mở lâu nhất. ':'Các bài '+leaders.join(', ')+' cùng được mở lâu nhất. ')+
 'Bạn dành khoảng '+Math.round(100*workTime/Math.max(.001,c.time))+'% thời gian trên trang để xem bài tập.';
}
if(report){
$('see-report').onclick=()=>{
 run(false);
 populate();
 report.showModal();
 q('#report .paper').scrollTop=0;
};
$('close-report').onclick=()=>report.close();
report.onclose=()=>run(!document.hidden);
report.addEventListener('click',e=>{
 if(e.target===report && !within(e,report))report.close();
});
function within(e,node){
 const r=node.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
}
$('again').onclick=()=>{
 report.close();
 if(reduced.matches){end.scrollIntoView();return}
 const start=end.getBoundingClientRect().top+scrollY;
 window.scrollTo({top:start,behavior:'instant'});
 requestAnimationFrame(()=>requestAnimationFrame(()=>replay(start)));
};
let playback;
function replay(start){
 const time=performance.now();
 function glide(now){
  const p=clamp((now-time)/3900);
  window.scrollTo({top:start+(end.offsetHeight-stage.offsetHeight)*(p*p*(3-2*p)),behavior:'instant'});
  if(p<1)playback=requestAnimationFrame(glide);
 }
 playback=requestAnimationFrame(glide);
}
['wheel','touchstart','keydown','pointerdown'].forEach(type=>addEventListener(type,()=>cancelAnimationFrame(playback),{passive:true}));
$('save-report').onclick=()=>{
 const sections=['BÀI TẬP 07 · BÁO CÁO QUAN SÁT CÁ THỂ 01','Phan Như Thảo · VNU1001','',
  ...all('#numbers>div').map(row=>row.firstElementChild.textContent+' — '+row.lastElementChild.textContent),
  '','Thời gian mở từng bài',...counts.seconds.map((t,i)=>'Bài '+pad(i+1)+' — '+clock(t)),
  '',$('insight').textContent,'','Kết luận sơ bộ',q('.signed').previousElementSibling.textContent,'Nghiên cứu viên Canyon','',
  ...all('#methods p, .privacy').map(n=>n.textContent)];
 const blob=new Blob(['\ufeff',sections.join('\r\n')],{type:'text/plain;charset=utf-8'});
 const link=tag('a');
 link.href=URL.createObjectURL(blob);link.download='Canyon-Bai-tap-07.txt';
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
};

}
// Mỗi đầu mối là tùy chọn. Không buộc người xem mở bài theo thứ tự.
const hints=hero ? [
 ['Dưới chữ ký của Thảo có một chấm nhỏ. Chạm thử xem nó có chớp mắt không.', '#nose', 'Tìm chấm nhỏ'],
 ['Bôi chọn vài chữ trong lời giới thiệu. Tôi có vẽ linh tinh ở lề.', '#about-text', 'Đến lời giới thiệu'],
 ['Giữ yên trên lớp băng một giây. Nếu tôi đến vá chậm, cứ nhấn nút bông tuyết.', '#ice-target', 'Thử làm tan băng'],
 matchMedia('(pointer:coarse)').matches ? ['Chạm vào tôi vài lần liên tiếp. Tôi có nhiều điều muốn nói, đến lần thứ bảy mới tiện nói.', '#home', 'Về mặt nước'] :
 ['Thử di chuột thật nhanh qua mặt nước. Sàn trơn. Tôi nhắc một lần thôi đấy.', '#home', 'Về mặt nước'],
 ['Đọc đến chữ “Hết” thì cuộn thêm một chút. Tôi chưa cất sổ.', '#reflection', 'Đến tổng kết']
] : [
 ['Chọn một số từ 01 đến 06 rồi chạm vào hình để mở bài. Trên điện thoại, thử vuốt ngang hình.', '#timeline', 'Chọn bài'],
 ['Muốn xem theo chủ đề? Chọn một bộ lọc ngay trên danh sách bài tập.', '#coursework', 'Đến danh sách'],
 ['Mở một bài rồi chạm vào ảnh minh chứng để xem rõ hơn. Tôi kiểm tra từng điểm ảnh.', '#coursework', 'Xem bài tập'],
 ['Nhấn giữ một khoảng trống trên trang trong một giây. Đừng lo, tôi sẽ vá lại.', '#projects', 'Thử trên băng'],
 ['Đã xem xong? Quay về phần tổng kết rồi cuộn tiếp đến khi hết đường. Tôi vẫn còn việc.', 'index.html#reflection', 'Đến tổng kết']
];
let hintIndex=0,hintTop=0;
function hideHint(){
 $('bubble').hidden=true;
 controls.forEach(n=>n.setAttribute('aria-expanded','false'));
}
function speak(message,item){
 const bubble=$('bubble'),jump=$('memo-go');
 hintTop=scrollY;
 bubble.hidden=false;
 bubble.classList.toggle('front',small.hidden);
 $('hint').textContent=message;
 $('which').textContent=item?'Gợi ý '+(hints.indexOf(item)+1)+' / '+hints.length:'';
 jump.hidden=!item;
 if(item){
  jump.href=item[1];
  jump.textContent=item[2];
 }
 controls.forEach(n=>n.setAttribute('aria-expanded','true'));
}
function point(){
 const item=hints[hintIndex];
 hintIndex=(hintIndex+1)%hints.length;
 speak(item[0],item);
}

function poke(event){
 counts.pokes++;
 animate(this,[{scale:'1'},{scale:'.93'},{scale:'1.04'},{scale:'1'}],450);
 if(counts.pokes===7)speak('Bảy lần rồi. Trong sổ của tôi có một cột riêng cho việc này.');
 else if(counts.pokes===17)speak('Mười bảy lần. Đến cây bút cũng muốn xin nghỉ.');
 else point();
 if(event.detail===0)$('quiet').focus({preventScroll:true});
}
controls.forEach(node=>node.onclick=poke);
$('another').onclick=point;
$('quiet').onclick=()=>closeMemo(true);
$('memo-go').onclick=()=>hideHint();
function closeMemo(restore){
 const control = small.hidden ? guide : small;
 hideHint();
 if(restore)control?.focus({preventScroll:true});
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('bubble').hidden)closeMemo($('bubble').contains(e.target));
 if(e.key==='Tab' && e.target.closest('.afterword') && !e.shiftKey && e.target===all('.afterword a').at(-1)){
   e.preventDefault();
   window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'});
   update(); $('see-report').focus({preventScroll:true});
 }
});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#bubble,#scientist,#sidekick'))hideHint()});
if($('nose')){
let wakeTimer, lastWake=-5000;
function wake(){
 const node=$('nose').parentElement;
 if(performance.now()-lastWake>1700)counts.nose++;
 lastWake=performance.now();
 node.classList.add('awake');clearTimeout(wakeTimer);
 wakeTimer=setTimeout(()=>node.classList.remove('awake'),3600);
}
$('nose').onpointerenter=wake;
$('nose').onclick=()=>{wake();speak('Suỵt. Cái mũi đó to hơn vẻ ngoài của nó đấy.')};
}
setInterval(()=>{
 if(document.hidden || q('dialog[open]') || reduced.matches || document.body.classList.contains('ending'))return;
 $('blink').classList.add('eyes');
 setTimeout(()=>$('blink').classList.remove('eyes'),2750);
},15300);
let lastPoint, skid=-2600, lookFrame;
function move(e){
 if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>(press.marker?18:10))cancelHold();
 if(reduced.matches||q('dialog[open]')||e.pointerType==='touch')return;
 const now=performance.now(),x=e.clientX,y=e.clientY;
 if(lastPoint&&now-skid>3500){
   const distance=Math.hypot(x-lastPoint.x,y-lastPoint.y);
   if(distance>33 && distance/Math.max(9,now-lastPoint.t)>2.45 && now-lastPoint.t<125){
     skid=now;
     const d=x>lastPoint.x?1:-1;
     animate(small.hidden?guide:small,[{transform:'none'},{transform:'translateX('+d*14+'%) rotate('+d*19+'deg)',offset:.24},{transform:'translateX('+d*7+'%) rotate('+(-d*8)+'deg)',offset:.48},{transform:'rotate('+d*3+'deg)'},{transform:'none'}],1050);
   }
 }
 lastPoint={x,y,t:now};
 if(hero&&!lookFrame&&small.hidden&&scrollY<hero.offsetHeight)lookFrame=requestAnimationFrame(()=>{
  lookFrame=0;
  if(!lastPoint)return;
  const r=guide.getBoundingClientRect();
  const m=q('.muzzle');
  m.style.setProperty('--lookX',clamp(9*(lastPoint.x-r.left-r.width*.47)/r.width,-6,6)+'px');
  m.style.setProperty('--lookY',clamp(7*(lastPoint.y-r.top-r.height*.31)/r.height,-5,6)+'px');
 });
}
document.addEventListener('pointermove',move,{passive:true});
document.addEventListener('pointerleave',()=>{lastPoint=null});
function echo(e){
 if(reduced.matches||e.pointerType==='touch'||e.target.closest('a,button')||performance.now()-lastRipple<155)return;
 lastRipple=performance.now();
 const ripple=tag('span','echo');
 place(ripple,e.clientX,e.clientY-hero.getBoundingClientRect().top);
 transient(ripple,1300,hero);
}
let lastRipple=-200;
hero?.addEventListener('pointermove',echo,{passive:true});

// Vệt tan tại điểm giữ. Để thao tác chọn chữ, cuộn và các nút hoạt động tự nhiên.
const secrets=['Ghi chú số 1. Con người tỏa nhiệt qua con trỏ.','Có thứ gì bên dưới đang thở.','Chỗ này vừa được vá sáng nay.','Tôi đếm được sáu bài. Sao lại có bảy ô?','Tuyết không có lông. Khoan đã…'];
let press=null,arm,meltTimer,repairTimers=new Set();
function later(fn,delay){
 const t=setTimeout(()=>{repairTimers.delete(t);fn()},delay);
 repairTimers.add(t);
}
function cancelHold(){
 clearTimeout(arm);clearTimeout(meltTimer);
 if(press?.node && !press.node.classList.contains('melted'))press.node.remove();
 if(press?.marker)press.marker.classList.remove('warming');
 press=null;
}
function repair(node){
 if(!node.isConnected)return;
 const r=node.getBoundingClientRect();
 if(r.bottom<-90||r.top>innerHeight+90){node.remove();return}
 if(!reduced.matches){
   const bear=tag('div','crew');bear.innerHTML=svg('canyon');
   transient(place(bear,Math.max(-36,r.left+r.width*.5-135),scrollY+r.top+r.height*.5-77),3650);
 }
 later(()=>node.classList.add('repaired'),reduced.matches?10:2400);
 later(()=>node.remove(),reduced.matches?50:3800);
}
const marker=$('ice-target');
let recentHold=0;
function startHold(e){
 cancelHold();
 if(!e.isPrimary || e.button!==0 || !e.target.closest('main'))return;
 const target=e.target.closest('#ice-target');
 if(!target && e.target.closest('button,a,input,select,summary,dialog,#secret,.card'))return;
 holdAt(e.clientX,e.clientY,target);
}
function holdAt(x,y,target){
 if(target){
   window.getSelection()?.removeAllRanges();
   recentHold=0;
   target.classList.add('warming');
 }
 press={x,y,marker:target};
 arm=setTimeout(()=>{
   if(window.getSelection()?.isCollapsed===false){cancelHold();return}
   const node=tag('div','pool');
   node.append(tag('span','',secrets[counts.melt%secrets.length]));
   fx.append(node);
   press.node=node;
   const radius=node.offsetWidth/2;
   place(node,clamp(x-radius,5,document.documentElement.clientWidth-radius*2-5),scrollY+clamp(y-radius,6,innerHeight-radius*2-8));
   node.classList.add('heating');
   meltTimer=setTimeout(()=>{
     node.classList.add('melted');
     counts.melt++;
     press=null;
     if(target){
       recentHold=Date.now();
       target.classList.remove('warming');
       $('notice').textContent=node.textContent;
     }
     later(()=>repair(node),4700);
   },830);
 },170);
}
marker?.addEventListener('click',e=>{
 if(e.detail===0){
  cancelHold();
  const r=marker.getBoundingClientRect();
  holdAt(r.left+r.width/2,r.top+r.height/2,marker);
 }else if(Date.now()-recentHold>1400){
  toast('Giữ yên đến khi băng tan nhé.');
 }
});
document.addEventListener('pointerdown',startHold,{passive:true});
document.addEventListener('contextmenu',e=>{
 if(press?.node && e.pointerType==='touch' && !e.target.closest('p,h1,h2,h3,h4'))e.preventDefault();
});
['pointercancel','pointerup','dragstart'].forEach(type=>document.addEventListener(type,cancelHold,{passive:true}));
window.addEventListener('blur',cancelHold);
const sketches=[
 'M19 40Q48 8 92 37L116 23 115 53 92 37Q56 67 19 40Zm22-14q14 12 2 24m-10-15h1m20-10 14-10 8 13m-9 4 9 6-10 5M15 24q-6-5 0-7t0 7',
 'M22 58q-3-27 8-32C22 11 42 6 45 19q17-7 40 0c8-14 24-7 17 8 8 7 11 17 10 31M44 36h1m40-1h1m-28 4q8-6 15 0l-7 5Zm7 6v6m-5 0h11M9 59h111',
 'M15 46q4-27 36-21c-3-15 17-16 24 2l18 3 15-13-3 19 12 12-20-3q-10 19-40 10l3-9q-5 13-14 13l-5-8q-13 5-26-5zm16-10h1m10-1h1M16 47l9-2m10-5-9 5m-8 7-9 2'
];
let selecting=false;
document.addEventListener('selectionchange',()=>{
 const s=window.getSelection();
 if(!s||s.isCollapsed||!s.rangeCount){selecting=false;q('.doodle')?.remove();return}
 cancelHold();
 if(q('dialog[open]')||!s.anchorNode?.parentElement?.closest('main'))return;
 if(!selecting){selecting=true;counts.select++}
 const r=s.getRangeAt(0).getBoundingClientRect();
 const draw=q('.doodle')||tag('div','doodle');
 if(!draw.isConnected){
  draw.innerHTML='<svg viewBox="0 0 132 72"><path d="'+sketches[(counts.select-1)%sketches.length]+'"/></svg>';
  fx.append(draw);
 }
 place(draw,clamp(r.right-105,12,innerWidth-150),clamp(r.top>150?r.top-70:r.bottom+4,76,innerHeight-80));
});
$('freeze').onclick=()=>{
 cancelHold();hideHint();window.getSelection()?.removeAllRanges();
 fx.replaceChildren();repairTimers.forEach(clearTimeout);repairTimers.clear();
 $('nose')?.parentElement.classList.remove('awake');
 $('blink').classList.remove('eyes');
 document.body.classList.add('refreeze');
 setTimeout(()=>document.body.classList.remove('refreeze'),1150);
 toast('Đã đóng băng lại. Canyon được nghỉ một lát.');
};


// Thu nhỏ từ tờ cuối đến cả bộ hồ sơ nằm trên lưng gấu.
if(end)for(let i=1;i<=6;i++){
 const img=tag('img');img.alt='';img.loading='lazy';img.src='hoc-tap/bieu-tuong/bai-'+i+'.png';
 q('.mini-works').append(img);
}
let courseEnd, measureFrame=0, printedAt=-1, printed=0, dropAt=-1;
function stepEffects(top){
 if(reduced.matches||document.hidden||courseEnd<innerHeight*.75||top<60)return;
 if(Math.abs(top-printedAt)>116){
   const left=(Math.sin(printed*.84)*.8+2.7)+(printed%2?1.14:0);
   const paw=tag('div','print');
   paw.innerHTML='<svg viewBox="0 0 32 34"><use href="#pad"/></svg>';
   paw.style.rotate=(printed%2?-168:165)+'deg';
   place(paw,innerWidth*left/100,top+innerHeight*.76);
   transient(paw,5400);printedAt=top;printed++;
   if(fx.querySelectorAll('.print').length>8)q('.print').remove();
 }
 if(Math.abs(top-dropAt)>190){
   const drop=tag('i','drop');
   transient(place(drop,innerWidth*(.86+Math.random()*.12),innerHeight*(.08+.5*Math.random())),2100);
   dropAt=top;
   if(fx.querySelectorAll('.drop').length>6)q('.drop').remove();
 }
}
let underway=false,previous=0;
function update(){
 measureFrame=0;
 const top=scrollY;
 if(!$('bubble').hidden && Math.abs(top-hintTop)>58)hideHint();
 if(!end){
   small.hidden=false;
   courseEnd=Infinity;
   if(top!==previous){
     stepEffects(top);previous=top;
     q('.doodle')?.remove();
   }
   return;
 }
 const rect=end.getBoundingClientRect();
 courseEnd=rect.top;
 const height=stage.offsetHeight;
 const isEnding=rect.top<height*.3;
 const isAway=top>Math.min(96,hero.offsetHeight*.12);
 if(small.hidden===isAway){small.hidden=!isAway;hideHint()}
 menuBar.classList.toggle('frosted',top>hero.offsetHeight*.25);
 document.body.classList.toggle('ending',isEnding);
 if(underway!==isEnding){hideHint();underway=isEnding}
 if(previous!==top){
   stepEffects(top);previous=top;
   if(q('.doodle'))q('.doodle').remove();
 }
 if(rect.top>innerHeight+10)return;
 const p=reduced.matches?1:clamp(-rect.top/Math.max(1,rect.height-height));
 const t=clamp(p/.86);
 const z=t*t*(3-2*t), w=world.offsetWidth, h=world.offsetHeight;
 const maxScale=Math.max((stage.offsetWidth+4)/(.25*w),(height+3)/(.138*h));
 const zoom=Math.exp(Math.log(maxScale)*(1-z));
 // Giữ tâm tờ cuối cố định khi bắt đầu lùi.
 const x=-.5*w+.115*w*(1-z), y=-.5*h+(.15*height-.181*h)*(1-z);
 world.style.transform='translate('+x+'px,'+y+'px) scale('+zoom+')';
 world.classList.add('ready');
 const out=p>.85;
 world.classList.toggle('away',out);
 stage.classList.toggle('out',out);
 if(out && plot.hidden && !report?.open){tick();populate();}
 const bend=clamp((z-.68)/.32);
 world.style.setProperty('--bend',bend.toFixed(3));
 world.style.setProperty('--cap',String(clamp(stage.offsetWidth/height*.9,.24,1)*(1-z)+z));
 plot.hidden=!out;
}
const queue=()=>{if(!measureFrame) measureFrame=requestAnimationFrame(update)};
addEventListener('scroll',()=>{cancelHold();queue()},{passive:true});
addEventListener('resize',queue);
addEventListener('load',queue);
reduced.addEventListener('change',queue);
if('ResizeObserver' in window)new ResizeObserver(queue).observe(document.body);
if(taskDialog?.open)viewItem(shown);
update();
if(hero)for(let i=0;i<21;i++){
 const star=tag('i');
 star.style.cssText='left:'+((23+i*47.41)%98)+'%;top:'+((7+i*19.27)%98)+'%;--delay:'+(-i*.83)+'s;--sz:'+(i%5===0?22:6+i%8)+'px';
 q('.gleams').append(star);
}
// Tiếng sóng tạo tại chỗ, chỉ phát khi người xem bật.
let oceanAudio,soundOn=false;
if($('sound'))$('sound').onclick=async()=>{
 try{
  if(!oceanAudio){
   const ctx=new (window.AudioContext||window.webkitAudioContext)();
   const buffer=ctx.createBuffer(2,ctx.sampleRate*7,ctx.sampleRate);
   for(let c=0;c<2;c++){
    const data=buffer.getChannelData(c);
    let last=0;
    for(let k=0;k<data.length;k++){
     const rnd=Math.random()*2-1;
     last=last*.991+rnd*.038;
     data[k]=last+rnd*.045;
    }
   }
   const sound=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),level=ctx.createGain();
   filter.type='lowpass';filter.frequency.value=1020;
   level.gain.value=.12;
   sound.buffer=buffer;sound.loop=true;
   sound.connect(filter).connect(level).connect(ctx.destination);sound.start();
   for(const [f,v,link] of [[.135,.071,level.gain],[.073,.027,level.gain],[.13,490,filter.frequency]]){
    const lfo=ctx.createOscillator(),amp=ctx.createGain();
    lfo.frequency.value=f;amp.gain.value=v;lfo.connect(amp).connect(link);lfo.start();
   }
   oceanAudio=ctx;
  }
  if(soundOn)await oceanAudio.suspend();else await oceanAudio.resume();
  soundOn=!soundOn;
  $('sound').setAttribute('aria-pressed',String(soundOn));
  $('sound-name').textContent=soundOn?'Âm thanh bật':'Âm thanh tắt';
 }catch{toast('Trình duyệt này chưa phát được tiếng sóng.')}
};
})();
