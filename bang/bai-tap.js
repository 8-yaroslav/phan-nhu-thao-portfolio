const duPhong={
  "coursework": [
    {
      "subject": "Học phần 01 · Tổ chức dữ liệu",
      "title": "Thao tác cơ bản với tệp tin và thư mục",
      "summary": "Thiết lập cấu trúc thư mục tối ưu và quy tắc đặt tên tệp tin, kèm minh chứng trực quan.",
      "content": "BÀI TẬP 1 — MỤC 1.4\n\n1. MỤC TIÊU\nTrình bày cấu trúc thư mục tối ưu và quy tắc đặt tên tệp đã thiết lập.\n\n2. NỘI DUNG THỰC HIỆN\n- Sơ đồ cấu trúc thư mục.\n- Quy tắc đặt tên tệp.\n- Nguyên tắc phân loại và lưu trữ dữ liệu.",
      "logo": "/phan-nhu-thao-portfolio/uploads/—pngtree—folder-vector-icon_3725290.png",
      "id": "bai-1"
    },
    {
      "subject": "Học phần 02 · Nghiên cứu học thuật",
      "title": "Tìm kiếm và đánh giá thông tin học thuật",
      "summary": "Thực hành tìm kiếm bằng toán tử nâng cao và đánh giá độ tin cậy của các nguồn học thuật.",
      "content": "BÀI TẬP 2 — MỤC 2.4\n\n1. MỤC TIÊU\nTìm kiếm và đánh giá thông tin học thuật có hệ thống.\n\n2. NỘI DUNG THỰC HIỆN\n- Các từ khóa tìm kiếm.\n- Toán tử tìm kiếm nâng cao.\n- Kết quả tìm kiếm.\n- Bảng đánh giá nguồn tin.",
      "logo": "/phan-nhu-thao-portfolio/uploads/noun_searchbar_6727629_-700.png",
      "id": "bai-2"
    },
    {
      "subject": "Học phần 03 · Kỹ thuật viết câu lệnh",
      "title": "Viết Prompt hiệu quả cho các tác vụ học tập",
      "summary": "So sánh Prompt ban đầu và Prompt cải tiến, phân tích sự khác biệt trong kết quả đầu ra của AI.",
      "content": "BÀI TẬP 2 — MỤC 3.4\n\n1. MỤC TIÊU\nBiết cách xây dựng Prompt rõ ràng và phù hợp với tác vụ học tập.\n\n2. NỘI DUNG THỰC HIỆN\n- Tác vụ được lựa chọn.\n- Prompt ban đầu.\n- Hạn chế của Prompt ban đầu.\n- Prompt cải tiến.\n- So sánh kết quả đầu ra AI.",
      "logo": "/phan-nhu-thao-portfolio/uploads/noun_prompt_8486884_-700.png",
      "id": "bai-3"
    },
    {
      "subject": "Học phần 04 · Hợp tác trực tuyến",
      "title": "Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
      "summary": "Trình bày công cụ quản lý dự án, phân công nhiệm vụ và minh chứng phối hợp trực tuyến.",
      "content": "BÀI TẬP 3 — MỤC 4.4\n\n1. MỤC TIÊU\nỨng dụng công cụ trực tuyến trong quản lý và phối hợp dự án nhóm.\n\n2. NỘI DUNG THỰC HIỆN\n- Công cụ được lựa chọn.\n- Cách tổ chức dự án.\n- Phân công nhiệm vụ.\n- Theo dõi tiến độ.\n- Phương thức phối hợp trực tuyến.",
      "logo": "/phan-nhu-thao-portfolio/uploads/noun_teamwork_8116426_-700.png",
      "id": "bai-4"
    },
    {
      "subject": "Học phần 05 · AI tạo sinh",
      "title": "Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung",
      "summary": "Trưng bày sản phẩm nội dung số hoàn thiện được hỗ trợ bởi công cụ AI tạo sinh.",
      "content": "BÀI TẬP 2 — MỤC 5.4\n\n1. MỤC TIÊU\nỨng dụng AI tạo sinh vào quá trình sáng tạo nội dung số.\n\n2. NỘI DUNG THỰC HIỆN\n- Ý tưởng và mục đích sản phẩm.\n- Công cụ AI sử dụng.\n- Quy trình thực hiện.\n- Quá trình chỉnh sửa và hoàn thiện.",
      "logo": "/phan-nhu-thao-portfolio/uploads/—pngtree—friendly-ai-assistant-robot-icon_21334634.png",
      "id": "bai-5"
    },
    {
      "subject": "Học phần 06 · AI có trách nhiệm",
      "title": "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu",
      "summary": "Xây dựng bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm dựa trên các nghiên cứu đã thực hiện.",
      "content": "BÀI TẬP 4 — MỤC 6.4\n\n1. MỤC TIÊU\nNhận thức được trách nhiệm và giới hạn khi sử dụng AI trong học tập, nghiên cứu.\n\n2. NỘI DUNG THỰC HIỆN\n- Tổng hợp các nghiên cứu liên quan.\n- Phân tích những vấn đề đạo đức và rủi ro.\n- Xây dựng bộ nguyên tắc cá nhân.\n- Đề xuất cách kiểm chứng thông tin do AI cung cấp.",
      "logo": "/phan-nhu-thao-portfolio/uploads/noun_aiethics_8368408_-700.png",
      "id": "bai-6"
    }
  ]
}
;
'use strict';
const detail=el('detail'), lightbox=el('lightbox'), inner=el('dialog-inner');
const timeline=el('timeline'), cards=el('cards');
let entries=[], current=0, shown=0, photos=[], photoIndex=0, filter='';
// Chấp nhận đường dẫn của GitHub Pages, đường dẫn tương đối và liên kết web.
function media(value) {
  if (value && typeof value==='object') value=value.image || value.src || value.url || value.file;
  if (typeof value!=='string' || !value.trim()) return '';
  let path=value.trim().replace(/^\/?(?:phan-nhu-thao-portfolio\/)?uploads\//,'./uploads/');
  try {
    const u=new URL(path,document.baseURI);
    if (['https:','http:'].includes(u.protocol)) return u.href;
    if (location.protocol==='file:' && u.protocol==='file:' && u.href.startsWith(new URL('./',document.baseURI).href)) return u.href;
  } catch { /* Bỏ qua đường dẫn sai. */ }
  return '';
}
function getPhotos(item) {
  const list=[...asList(item.images),...asList(item.steps).flatMap(s=>asList(s.images))];
  return [...new Set(list.map(media).filter(Boolean))];
}
function normalize(data) {
  const live=asList(Array.isArray(data)?data:(data?.coursework || data?.items)).filter(v=>typeof v==='object');
  const named=new Map(live.filter(i=>i.id).map(i=>[String(i.id),i]));
  const rows=baiGoc.map((base,i)=>{
    const custom=named.get(base.id) || {};
    const item={...base,...custom};
    // Chỉ thay các giá trị mẫu của trang ban đầu, giữ nội dung đã biên tập trong CMS.
    if(!custom.subject || custom.subject===base.pattern) item.subject=base.subject;
    if(!custom.title || custom.title===base.oldTitle) item.title=base.title;
    if(!custom.summary || custom.summary===base.originalSummary) item.summary=base.summary;
    const fingerprint=Array.from(String(custom.content||'')).reduce((v,s)=>(v*31+s.codePointAt(0))>>>0,0);
    if(fingerprint===base.blankCode)item.content='';
    return item;
  });
  live.forEach(v=>{ if(!baiGoc.some(b=>b.id===v.id)) rows.push(v); });
  return rows.map((v,i)=>({
    ...v, id:String(v.id||'bai-'+(i+1)), title:vi(v.title)||'Bài '+pad(i+1),
    subject:vi(v.subject)||'Bài tập khác', summary:vi(v.summary), module_ref:vi(v.module_ref),
    photos:getPhotos(v)
  }));
}
// Giữ đúng sáu hình gốc khi mở bản tải về và khi triển khai trong thư mục con.
function illustration(item,i,lazy=false) {
  const frame=tag('span','picture');
  const logo=media(item.logo);
  const baseIndex=bieuTuongGoc.findIndex(src=>media(src)===logo);
  const original=baseIndex>=0?baseIndex:i;
  const candidates=[];
  if(!logo && original>=bieuTuongGoc.length && item.photos[0]) candidates.push({src:item.photos[0],type:'evidence'});
  if(logo && baseIndex<0) candidates.push({src:logo,type:'user-logo'});
  if(original<bieuTuongGoc.length) {
    candidates.push({src:'hoc-tap/bieu-tuong/bai-'+(original+1)+'.png',type:'old-logo'});
  }
  function draw() {
    const candidate=candidates.shift();
    if(!candidate){
      frame.replaceChildren(tag('span','generic',pad(i+1)));
      return;
    }
    const {src,type}=candidate;
    const img=tag('img',type);
    img.alt=(type==='evidence'?'Minh chứng cho bài ':'Biểu tượng bài ')+(i+1);
    if(type==='old-logo') {
      img.style.filter='url(#blueprint)';
      img.dataset.logo=String(original+1);
    }
    if(lazy) img.loading='lazy';
    img.onload=()=>img.classList.add('ready');
    img.onerror=draw;
    frame.replaceChildren(img);
    img.src=src;
  }
  draw();
  return frame;
}
function buildTimeline(){
  const steps=entries.slice(0,6);
  const rail=tag('span','rail');
  rail.setAttribute('aria-hidden','true');
  timeline.replaceChildren(rail);
  steps.forEach((item,i)=>{
    const button=tag('button','stop');
    button.append(tag('span','node',pad(i+1)),tag('span','station',item.subject));
    button.setAttribute('aria-label','Chọn bài '+(i+1)+', '+item.title);
    button.onclick=()=>select(i);
    button.onkeydown=e=>{
      let target={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:steps.length-1}[e.key];
      if(target===undefined) return;
      e.preventDefault();
      select(target);
      all('.stop',timeline)[current].focus();
    };
    timeline.append(button);
  });
}
function select(i){
  const count=Math.min(6,entries.length);
  current=(i+count)%count;
  const item=entries[current];
  all('.stop',timeline).forEach((b,j)=>{
    b.setAttribute('aria-pressed',String(j===current));
    b.classList.toggle('before',j<current);
  });
  timeline.style.setProperty('--progress',String(current/(count-1)));
  const box=tag('div','slide-in');
  box.append(tag('h2',null,item.title),tag('p',null,item.summary));
  el('focus-text').replaceChildren(box);
  el('counter').textContent=pad(current+1)+' / '+pad(count);
  el('focus-image').replaceChildren(illustration(item,current));
  el('focus-open').textContent='Mở bài '+pad(current+1);
}
el('prev').onclick=()=>select(current-1);
el('next').onclick=()=>select(current+1);
el('focus-open').onclick=el('focus-image').onclick=()=>openItem(current);
function swipe(target,next) {
  let x=0,y=0;
  target.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;},{passive:true});
  target.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-x, dy=e.changedTouches[0].clientY-y;
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.4) next(dx<0?1:-1);
  },{passive:true});
}
swipe(el('feature'),offset=>select(current+offset));
function drawCards(){
  const grid=document.createDocumentFragment();
  entries.forEach((item,i)=>{
    if(filter && filter!==item.subject) return;
    const card=tag('article','card');
    card.dataset.in='';
    const face=tag('div','face');
    face.append(illustration(item,i,true),tag('span','index','Bài '+pad(i+1)));
    const badge=el('hoso-'+item.id)?.dataset.label;
    if(badge||item.photos.length)face.append(tag('span','has-img',badge || item.photos.length+' ảnh minh chứng'));
    const body=tag('div','card-copy');
    const open=tag('button','read','Xem chi tiết');
    open.setAttribute('aria-label','Xem chi tiết bài '+(i+1)+'. '+item.title);
    open.setAttribute('aria-haspopup','dialog');
    open.onclick=()=>openItem(i);
    body.append(tag('div','eyebrow',item.subject),tag('h3',null,item.title),tag('p',null,item.summary),open);
    card.append(face,body);
    grid.append(card);
  });
  if(observer) all('.waiting',cards).forEach(node=>observer.unobserve(node));
  cards.replaceChildren(grid);
  reveal(cards);
}
function drawFilters(){
  const options=['',...new Set(entries.map(i=>i.subject))];
  el('filters').replaceChildren(...options.map(value=>{
    const b=tag('button',null,value || 'Tất cả');
    b.setAttribute('aria-pressed',String(filter===value));
    b.onclick=()=>{
      filter=value;
      all('#filters button').forEach(node=>node.setAttribute('aria-pressed',String(node===b)));
      drawCards();
    };
    return b;
  }));
}
function section(title,...content) {
  const nodes=content.filter(Boolean);
  if(!nodes.length) return;
  const block=tag('section','detail-section');
  block.append(tag('h3',null,title),...nodes);
  el('dialog-body').append(block);
}
function paragraph(value,cls='') {
  return vi(value)?tag('p',cls,vi(value)):null;
}
function notes(items) {
  const list=tag('ul','notes');
  for (const value of items) if(vi(value)) list.append(tag('li',null,vi(value)));
  return list.childElementCount?list:null;
}
// Các bản đầu của sáu bài còn dòng hướng dẫn điền mẫu. Giữ lại phần người viết đã nhập.
function contentBlock(raw) {
  if(!vi(raw))return;
  const chunks=raw.trim().split(/\n\s*\n/);
  const template=/^BÀI TẬP \d+\s*—\s*MỤC \d+\.\d+$/i.test(chunks[0].trim()) && /\[Điền nội dung của bạn\]|\[Thêm ảnh chụp|\[Đính kèm hình ảnh/i.test(raw);
  if(!template){section('Nội dung thực hiện',paragraph(raw));return;}
  const out=[];
  chunks.slice(1).forEach(chunk=>{
    const [title,...rest]=chunk.trim().split(/\r?\n/);
    if(!/^\d+\. /.test(title)){out.push(paragraph(chunk));return;}
    const lines=rest.map(s=>s.trim()).filter(s=>s && !/^\[(Thêm ảnh chụp|Điền nội dung của bạn|Đính kèm hình ảnh|Bộ nguyên tắc cá nhân)/i.test(s));
    if(!lines.length) return;
    if(/^1\. MỤC TIÊU/i.test(title) && chunks.some(c=>c.startsWith('2. NỘI DUNG'))) {
      out.push(paragraph(lines.join(' ')));return;
    }
    if(!/^2\. NỘI DUNG/i.test(title))out.push(tag('h4',null,vi(title)));
    if(lines.every(s=>s.startsWith('- ')))out.push(notes(lines.map(s=>s.slice(2))));
    else out.push(paragraph(lines.join('\n')));
  });
  section('Nội dung thực hiện',...out);
}
function pairs(items,cls='pairs') {
  const grid=tag('div',cls);
  for(const [label,text,more] of items){
    if(!vi(label)&&!vi(text)&&!vi(more)) continue;
    const cell=tag('div');
    if(vi(label))cell.append(tag('h4',null,vi(label)));
    if(vi(text))cell.append(paragraph(text));
    if(vi(more))cell.append(paragraph(more,'outcome'));
    grid.append(cell);
  }
  return grid.childElementCount?grid:null;
}
function table(rows){
  if(!rows.length)return null;
  const wrap=tag('div','scroll-table'),t=tag('table');
  const fields=[['source','Nguồn'],['group','Nhóm'],['score','Điểm'],['tier','Mức đánh giá']].filter(([key])=>rows.some(r=>vi(r[key])));
  if(!fields.length)return null;
  const header=t.createTHead().insertRow(),body=t.createTBody();
  fields.forEach(([,title])=>header.append(tag('th',null,title)));
  rows.forEach(r=>{const tr=body.insertRow();fields.forEach(([key])=>tr.append(tag('td',null,vi(r[key])||'–')));});
  wrap.tabIndex=0;wrap.append(t);return wrap;
}
function gallery(urls) {
  const panel=tag('div','gallery');
  for(const url of urls) {
    const index=photos.indexOf(url);
    const b=tag('button'), image=tag('img');
    image.alt='Minh chứng '+(index+1);image.loading='lazy';
    image.onerror=()=>b.replaceChildren('Không tải được ảnh '+(index+1));
    image.src=url;b.append(image);
    b.setAttribute('aria-label','Phóng to ảnh minh chứng '+(index+1));
    b.onclick=()=>showPhoto(index);
    panel.append(b);
  }
  return panel.childElementCount?panel:null;
}
// Mỗi bài có phần trình bày riêng và vẫn nhận nội dung bổ sung qua dữ liệu của trang.
let photoNames=[];
function fillStudy(item){
  const original=el('hoso-'+item.id);
  if(!original)return;
  const body=el('dialog-body');
  body.append(original.content.cloneNode(true));
  all('[data-fig]',body).forEach((button,i)=>{
    const title=button.querySelector('.cap').textContent;
    photoNames.push(title);
    photos.push(button.dataset.fig);
    button.setAttribute('aria-label','Xem ảnh '+title);
    button.onclick=()=>showPhoto(i);
  });
  all('.switches',body).forEach(row=>{
    const choices=all('button',row);
    const panes=all(':scope > [data-pane]',row.parentElement);
    choices.forEach((button,i)=>{
      button.onclick=()=>{
        choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
        panes.forEach((pane,j)=>pane.hidden=i!==j);
        updateRead();
      };
    });
  });
  if(el('op')){
    el('op').onchange=el('revision').onchange=()=>{
      el('example').textContent='VNU1001_B01_S'+el('op').value+'_A01_v'+el('revision').value+'.png';
    };
  }
  if(el('sources')){
    const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d').trim();
    const rows=all('#sources tbody tr');
    el('find-ref').oninput=el('tier').onchange=()=>{
      const phrase=fold(el('find-ref').value);
      const level=el('tier').value;
      let count=0;
      for(const row of rows){
        row.hidden=Boolean((level && row.dataset.tier!==level)||!fold(row.firstElementChild.textContent).includes(phrase));
        if(!row.hidden)count++;
      }
      el('matches').textContent=count?count+' / '+rows.length+' nguồn':'Không có nguồn phù hợp';
    };
  }
}
function buildContents(){
  const entries=all('#dialog-body .chapter, #dialog-body .detail-section');
  const jump=el('jump');
  jump.replaceChildren(new Option('Mục lục',''),new Option('Đầu bài','top'));
  entries.forEach((part,j)=>{
    const title=part.querySelector('h3').lastChild.textContent;
    jump.add(new Option(pad(j+1)+' · '+title,j));
    part.tabIndex=-1;
  });
  jump.onchange=()=>{
    if(!jump.value)return;
    const part=entries[Number(jump.value)];
    const offset=part?inner.scrollTop+part.getBoundingClientRect().top-inner.getBoundingClientRect().top-6:0;
    inner.scrollTo({top:Math.max(0,offset),behavior:reduced.matches?'instant':'smooth'});
    (part||inner).focus({preventScroll:true});
    jump.value='';
  };
}

function showPhoto(index) {
  photoIndex=(index+photos.length)%photos.length;
  const image=el('light-image');
  image.src=photos[photoIndex];
  image.alt=photoNames[photoIndex]||'Ảnh minh chứng '+(photoIndex+1);
  el('caption').textContent=image.alt;
  image.classList.remove('zoomed');
  image.parentElement.scrollTo(0,0);
  el('original').href=image.src;
  el('photo-count').textContent='Ảnh '+(photoIndex+1)+' / '+photos.length;
  el('prev-image').hidden=el('next-image').hidden=photos.length===1;
  if(!lightbox.open)lightbox.showModal();
}
el('close-photo').onclick=()=>lightbox.close();
el('prev-image').onclick=()=>showPhoto(photoIndex-1);
el('next-image').onclick=()=>showPhoto(photoIndex+1);
el('light-image').onclick=()=>el('light-image').classList.toggle('zoomed');
swipe(el('light-image'),offset=>{if(!el('light-image').classList.contains('zoomed'))showPhoto(photoIndex+offset);});
lightbox.onkeydown=e=>{
  if(e.key==='ArrowRight')showPhoto(photoIndex+1);
  if(e.key==='ArrowLeft')showPhoto(photoIndex-1);
};
function openItem(i,linked=false) {
  shown=i;
  document.dispatchEvent(new CustomEvent('mo-bai',{detail:i}));
  const item=entries[i];
  if(i<6)select(i);
  photos=[];photoNames=[];
  el('dialog-ref').textContent='Bài '+pad(i+1)+(item.module_ref?'  /  '+item.module_ref:'');
  el('dialog-title').textContent=item.title;
  el('dialog-summary').textContent=item.summary;
  el('dialog-body').replaceChildren();
  fillStudy(item);
  photos.push(...item.photos);
  section('Ảnh minh chứng bổ sung',gallery(item.photos));
  const files=asList(item.attachments).map(file=>{
    const url=media(file?.file || file);
    if(!url) return null;
    const link=tag('a','file',vi(file.name)||'Mở tệp sản phẩm');
    link.href=url;link.target='_blank';link.rel='noopener noreferrer';
    return link;
  });
  section('Tệp đính kèm',...files);
  section('Mục tiêu',paragraph(item.objective));
  section('Yêu cầu',paragraph(item.requirements));
  section('Điểm chính',notes(asList(item.highlights).map(v=>v.highlight||v)));
  contentBlock(item.content);
  section('Công cụ sử dụng',pairs(asList(item.tools).map(v=>[v.name|| (typeof v==='string'?v:''),v.purpose,v.reason]),'tool-rows'));
  const steps=tag('ol','steps');
  asList(item.steps).forEach((s,j)=>{
    const li=tag('li');
    li.append(tag('h4',null,vi(s.step_title)||'Bước '+(j+1)));
    if(s.description)li.append(paragraph(s.description));
    if(s.outcome)li.append(paragraph(s.outcome,'outcome'));
    const images=gallery(asList(s.images).map(media).filter(Boolean));
    if(images)li.append(images);
    steps.append(li);
  });
  if(steps.childElementCount)section('Quy trình thực hiện',steps);
  section('Kết quả',paragraph(item.result));
  const info=item.infographic||{};
  section('Tóm tắt trực quan',pairs(asList(info.items).map(v=>[v.title,v.text])),table(asList(info.rows)));
  const ev=item.evaluation||{};
  section('Tự đánh giá',pairs([['Điểm đạt được',ev.achievements],['Điểm mạnh',ev.strengths],['Hạn chế',ev.limitations],['Hướng cải thiện',ev.improvements]].filter(v=>vi(v[1]))));
  buildContents();
  el('read-next').textContent=i===entries.length-1?'Về bài đầu tiên':'Bài tiếp theo';
  if(!linked){
    const hash='#'+encodeURIComponent(item.id);
    if(!detail.open)history.pushState({fromList:true},'',hash);
    else history.replaceState(history.state,'',hash);
  }
  if(!detail.open)detail.showModal();
  inner.scrollTop=0;
  el('close-detail').focus({preventScroll:true});
  updateRead();
}
function closeItem(){
  if(history.state?.fromList) history.back();
  else {
    detail.close();
    history.replaceState(null,'',location.href.split('#')[0]);
  }
}
function followHash() {
  let hash;
  try{hash=decodeURIComponent(location.hash.slice(1));}catch{hash='';}
  const idx=entries.findIndex(v=>v.id===hash);
  if(lightbox.open)lightbox.close();
  if(idx>=0) {
    if(!detail.open && window.scrollY < innerHeight*.65)el('projects').scrollIntoView({behavior:'instant'});
    openItem(idx,true);
  }
  else if(detail.open)detail.close();
}
el('close-detail').onclick=el('close-bottom').onclick=closeItem;
el('read-next').onclick=()=>openItem((shown+1)%entries.length);
detail.oncancel=e=>{e.preventDefault();closeItem();};
[lightbox,detail].forEach(d=>d.onclick=e=>{
  if(e.target!==d)return;
  const rect=d.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom) {
    if(d===detail)closeItem();else lightbox.close();
  }
});
function updateRead(){
  const max=inner.scrollHeight-inner.clientHeight;
  document.querySelector('.dialog-progress').style.transform='scaleX('+(max>0?Math.min(1,inner.scrollTop/max):0)+')';
}
inner.onscroll=updateRead;
if('ResizeObserver' in window)new ResizeObserver(updateRead).observe(el('dialog-body'));
async function start(){
  const source=await loadData('coursework',duPhong);
  entries=normalize(source);
  buildTimeline();
  drawFilters();
  drawCards();
  select(0);
  reveal();
  followHash();
  const sectionTarget=el(location.hash.slice(1));
  if(sectionTarget && sectionTarget!==document.body && !detail.open) sectionTarget.scrollIntoView({behavior:'instant'});
  addEventListener('hashchange',followHash);
  queueRefresh();
}
start();
