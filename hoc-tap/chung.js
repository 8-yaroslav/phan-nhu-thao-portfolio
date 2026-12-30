'use strict';
const el = id => document.getElementById(id);
const all = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const pad = n => String(n).padStart(2, '0');
const asList = v => Array.isArray(v) ? v.filter(Boolean) : [];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const vi = value => String(value ?? '').trim()
  .replace(/\bcms test\b\.?/gi, '').trim()
  .replace(/\besports\b/gi,'thể thao điện tử').replace(/\b(?:website|web site)\b/gi,'trang web')
  .replace(/một portfolio cá nhân/gi,'hồ sơ học tập cá nhân').replace(/\bportfolio\b/gi,'hồ sơ học tập')
  .replace(/\bprompt engineering\b/gi,'Kỹ thuật viết câu lệnh').replace(/\bprompts?\b/gi,'câu lệnh')
  .replace(/\binfographic\b/gi,'đồ họa thông tin').replace(/\bvideo\b/gi,'đoạn phim')
  .replace(/\bAI tạo sinh\b/g,'trí tuệ nhân tạo có khả năng tạo sinh').replace(/\bAI\b/g,'trí tuệ nhân tạo')
  .replace(/Google Docs/gi,'Google Tài liệu').replace(/đầu ra trí tuệ nhân tạo/gi,'đầu ra của trí tuệ nhân tạo')
  .replace(/\bModule(s?)\b/gi,'Chủ đề')
  .replace(/Digital Organization/gi,'Quản lý tệp').replace(/Academic Research/gi,'Nghiên cứu học thuật')
  .replace(/Online Collaboration/gi,'Hợp tác trực tuyến').replace(/Generative trí tuệ nhân tạo/gi,'Sáng tạo nội dung')
  .replace(/Responsible trí tuệ nhân tạo/gi,'Sử dụng trí tuệ nhân tạo có trách nhiệm')
  .replace(/(^|[.!?]\s+)(câu lệnh|trí tuệ nhân tạo|đồ họa thông tin)/g,(_,start,s)=>start+s[0].toUpperCase()+s.slice(1));
function tag(name, cls, text) {
  const node = document.createElement(name);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
}
async function loadData(name, fallback) {
  if (location.protocol === 'file:') return fallback;
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 6500);
  try {
    const res = await fetch('./data/'+name+'.json', {cache:'no-cache',signal:abort.signal});
    if (res.ok) return await res.json() || fallback;
  } catch { /* Có thể đọc bằng bản dự phòng khi mất mạng. */ }
  finally { clearTimeout(timer); }
  return fallback;
}
const menu=el('menu'), nav=el('nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open ? 'Đóng trình đơn' : 'Mở trình đơn');
  nav.classList.toggle('is-open',open);
}
menu.onclick=()=>setMenu(!nav.classList.contains('is-open'));
document.addEventListener('click', e=>{ if (!menu.contains(e.target)) setMenu(false); });
document.addEventListener('focusin', e=>{ if (!e.target.closest('.mast')) setMenu(false); });
document.addEventListener('keydown', e=>{
  if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false);menu.focus(); }
});
const links = all('a[href^="#"]',nav).map(a=>[a,el(a.hash.slice(1))]).filter(v=>v[1]);
const meter=el('progress'), up=el('back-top');
let frame=0;
function refresh() {
  frame=0;
  const end=document.documentElement.scrollHeight - innerHeight;
  const p=end>0? Math.max(0,Math.min(scrollY/end,1)):0;
  meter.style.transform='scaleX('+p+')';
  meter.parentElement.setAttribute('aria-valuenow',String(Math.round(p*100)));
  up.hidden = scrollY < Math.min(430,innerHeight*.56);
  if (links.length) {
    const current=links.filter(([,s])=>s.getBoundingClientRect().top<Math.max(110,innerHeight*.31)).at(-1) || links[0];
    for (const pair of links) {
      if (pair===current) pair[0].setAttribute('aria-current','location');
      else pair[0].removeAttribute('aria-current');
    }
  }
}
function queueRefresh() { if (!frame) frame=requestAnimationFrame(refresh); }
addEventListener('scroll',queueRefresh,{passive:true});
addEventListener('resize',()=>{setMenu(false);queueRefresh();});
addEventListener('load',queueRefresh);
if ('ResizeObserver' in window) new ResizeObserver(queueRefresh).observe(document.body);
up.onclick=()=>{
  if (location.hash) history.replaceState(null,'',location.href.split('#')[0]);
  document.querySelector('.brand').focus({preventScroll:true});
  window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
};
refresh();
const observer='IntersectionObserver' in window? new IntersectionObserver(entries=>{
  for (const entry of entries) if (entry.isIntersecting) {
    entry.target.classList.remove('waiting');
    observer.unobserve(entry.target);
  }
},{rootMargin:'0px 0px -4% 0px',threshold:0}) : null;
function reveal(root=document) {
  if (!observer || reduced.matches) return;
  all('[data-in]',root).forEach(node=>{
    if (node.getBoundingClientRect().top < innerHeight*.94) return;
    node.classList.add('waiting');
    observer.observe(node);
  });
}
reduced.addEventListener('change',()=> {
  if (reduced.matches) all('.waiting').forEach(node=>node.classList.remove('waiting'));
});
