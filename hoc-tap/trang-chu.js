'use strict';
// Một cột cho mỗi bài. Màu thể hiện bài có vận dụng kỹ năng, không chấm điểm năng lực.
const skills=[
 ['Tổ chức thông tin',[1,2,4]],
 ['Kiểm chứng nguồn',[2,5,6]],
 ['Viết câu lệnh',[3,5,6]],
 ['Phối hợp nhóm',[4]],
 ['Sáng tạo nội dung',[4,5]],
 ['Trách nhiệm số',[5,6]]
];
function chooseSkill(i) {
  all('#skill-chart button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  const dest=el('connections');
  dest.replaceChildren(tag('span',null,'Xem bài liên quan'));
  skills[i][1].forEach(n=>{
    const a=tag('a',null,'Bài '+pad(n));
    a.href='projects.html#bai-'+n;
    a.setAttribute('aria-label','Bài '+n+'. '+baiGoc[n-1].title);
    dest.append(a);
  });
}
const axis=tag('div','bar axis');
axis.setAttribute('aria-hidden','true');
const scale=tag('span','blocks');
for(let i=1;i<=6;i++) scale.append(tag('span',null,pad(i)));
axis.append(tag('span',null,'Bài tập'),scale,tag('b',null,'Tổng'));
el('skill-chart').append(axis);
skills.forEach(([name,nums],index)=>{
  const btn=tag('button','bar');
  const blocks=tag('span','blocks');
  for (let n=1;n<=6;n++) blocks.append(tag('i',nums.includes(n)?'filled':''));
  btn.append(tag('span',null,name),blocks,tag('b',null,nums.length+'/6'));
  btn.setAttribute('aria-label',name+', có trong bài '+nums.join(', '));
  btn.onclick=()=>chooseSkill(index);
  el('skill-chart').append(btn);
});
chooseSkill(0);
const toolsByMode={
 used:[
  ['Trello','Theo dõi công việc','board'],['Google Tài liệu','Soạn thảo chung','doc'],
  ['Google Drive','Lưu và chia sẻ tệp','folder'],['Gemini','Lên dàn ý','star'],
  ['Microsoft Designer','Tạo hình minh họa','pic'],['Canva','Dàn trang','pen'],
  ['GitHub','Quản lý mã nguồn','branch'],['Decap CMS','Cập nhật nội dung','layout']
 ],
 new:[['HTML','Cấu trúc trang','code'],['CSS','Bố cục và màu sắc','style'],['JavaScript','Tương tác trên trang','js']]
};
const pictos={
 board:'M3 3h18v18H3zM8 7v10m7-10v5',doc:'M5 2h10l4 4v16H5zM9 10h6m-6 4h6m-6 4h4',
 folder:'M2 5h7l2 3h11v12H2zM2 10h20',star:'M12 2Q13 11 22 12 13 13 12 22 11 13 2 12 11 11 12 2Z',
 pic:'M3 4h18v16H3zM3 17l5-5 4 4 4-5 5 6M9 8h.1',pen:'M3 21l2-6L17 3l4 4L9 19zM14 6l4 4',
 branch:'M6 8v9m12-9c0 7-12 2-12 9M6 3a2.5 2.5 0 1 0 .01 0M6 17a2.5 2.5 0 1 0 .01 0M18 3a2.5 2.5 0 1 0 .01 0',
 layout:'M3 3h18v18H3zM3 9h18M10 9v12',code:'M7 6l-5 6 5 6m10-12 5 6-5 6M14 3l-4 18',
 style:'M4 3h16l-1 17-7 2-7-2zM8 8h8l-1 8-3 1-3-1M9 12h6',js:'M13 2 4 14h7l-1 8 10-13h-8Z'
};
function showTools(mode){
  all('[data-mode]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mode===mode)));
  el('tool-list').replaceChildren(...toolsByMode[mode].map(([name,desc,key])=>{
    const li=tag('li');
    li.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+pictos[key]+'"/></svg>';
    li.append(tag('strong',null,name),tag('span',null,desc));
    return li;
  }));
}
all('[data-mode]').forEach(button=>button.onclick=()=>showTools(button.dataset.mode));
showTools('used');
function intro(site) {
  const content=(key)=>vi(typeof site[key]==='string' && site[key].trim() || hoSoGoc[key]);
  el('about-text').replaceChildren(...content('about').split(/\n\s*\n/).map(p=>tag('p',null,p.trim())));
  const parts = content('reflection').split(/\n+/).filter(p=>p.trim());
  const keys=/(kỹ năng cần thiết|tự học|tư duy phản biện|hồ sơ học tập cá nhân|chủ động tìm kiếm giải pháp|năng lực số|kiểm chứng thông tin)/gi;
  el('reflection-text').replaceChildren(...parts.map(part=>{
    const p=tag('p');
    p.dataset.in='';
    part.trim().split(keys).forEach((s,i)=>p.append(i%2?tag('mark',null,s):s));
    return p;
  }));
  if (site.quote && typeof site.quote==='string') document.querySelector('blockquote').textContent='“'+vi(site.quote)+'”';
  reveal(el('reflection-text'));
  queueRefresh();
}
intro(hoSoGoc);
reveal();
loadData('site',hoSoGoc).then(site=>{
  if(site!==hoSoGoc) intro(site);
  const target=el(location.hash.slice(1));
  if (target && target!==document.body && Math.abs(target.getBoundingClientRect().top)<220) target.scrollIntoView({behavior:'instant'});
});
