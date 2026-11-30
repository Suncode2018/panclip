const $=id=>document.getElementById(id);
let state={schema:1,active:null,projects:[]}, queue=Promise.resolve();
const fields=['name','audience','facts','avoid','cta','script'];
const current=()=>state.projects.find(p=>p.id===state.active);
function blank(){return {id:crypto.randomUUID(),name:'',audience:'',facts:'',avoid:'',cta:'',script:'',versions:[]};}
function save(){const snapshot=structuredClone(state);$('status').textContent='กำลังบันทึก…';queue=queue.catch(()=>{}).then(()=>chrome.storage.local.set({panclip:snapshot}));queue.then(()=>$('status').textContent='บันทึกแล้วในเครื่อง',()=>$('status').textContent='บันทึกไม่สำเร็จ กรุณาส่งออกเพื่อสำรองข้อมูล');return queue;}
function options(el,items){el.replaceChildren(...items.map(([value,text])=>{const o=document.createElement('option');o.value=value;o.textContent=text;return o;}));}
function render(){options($('projects'),state.projects.map(p=>[p.id,p.name||'โปรเจกต์ใหม่']));$('projects').value=state.active;const p=current();$('referencePreview').hidden=!p.reference;$('referencePreview').src=p.reference||'';$('reference').value='';fields.forEach(k=>$(k).value=p[k]);$('previewTitle').textContent=p.name||'ชื่อสินค้า';$('previewFact').textContent=p.facts||'เพิ่มจุดเด่นของสินค้าเพื่อเริ่มร่างคลิป';document.querySelector('.live-dot').textContent='● DRAFT';options($('versions'),p.versions.map((v,i)=>[String(i),v.at]));}
function create(){const p=blank();state.projects.push(p);state.active=p.id;render();save();}
fields.forEach(k=>$(k).addEventListener('input',()=>{current()[k]=$(k).value;if(k==='name')$('projects').selectedOptions[0].textContent=$(k).value||'โปรเจกต์ใหม่';save();}));
['name','facts','script'].forEach(k=>$(k).addEventListener('input',()=>{if(k==='name')$('previewTitle').textContent=$(k).value||'ชื่อสินค้า';if(k==='facts')$('previewFact').textContent=$(k).value||'เพิ่มจุดเด่นของสินค้าเพื่อเริ่มร่างคลิป';if(k==='script')document.querySelector('.live-dot').textContent='● DRAFT · แก้ไขแล้ว';}));
document.querySelectorAll('.nav').forEach((b,i)=>b.onclick=()=>{document.querySelectorAll('.nav').forEach(n=>n.classList.remove('active'));b.classList.add('active');(i===2?$('storyPanel'):$('briefPanel')).scrollIntoView({behavior:'smooth',block:'start'});});
$('new').onclick=create;
$('projects').onchange=()=>{state.active=$('projects').value;render();save();};
$('generate').onclick=()=>{const p=current();if(!p.name.trim()||!p.facts.trim()){ $('status').textContent='กรอกชื่อสินค้าและข้อเท็จจริงก่อน';return;}if(p.script&&!confirm('แทนสคริปต์ปัจจุบันด้วยแม่แบบใหม่?'))return;p.script=`# ${p.name}\n\nกลุ่มเป้าหมาย: ${p.audience}\n\n## ฉาก 1 — เปิดเรื่อง\nแนะนำ ${p.name}\n\n## ฉาก 2 — นำเสนอสินค้า\n${p.facts}\n\n## ฉาก 3 — เชิญชวน\n${p.cta}\n\nข้อห้ามกล่าวอ้าง: ${p.avoid}\n\n[โครงร่างจากแม่แบบ — กรุณาตรวจและแก้ก่อนใช้]`;render();save();};
$('version').onclick=()=>{const p=current();p.versions.unshift({at:new Date().toLocaleString('th-TH'),script:p.script});p.versions=p.versions.slice(0,30);render();save();};
$('restore').onclick=()=>{const v=current().versions[Number($('versions').value)];if(v&&confirm('คืนสคริปต์จากเวอร์ชันที่เลือก?')){current().script=v.script;render();save();}};
$('duplicate').onclick=()=>{const p=structuredClone(current());p.id=crypto.randomUUID();p.name+=' (สำเนา)';state.projects.push(p);state.active=p.id;render();save();};
$('delete').onclick=()=>{if(!confirm('ลบโปรเจกต์และประวัติทั้งหมดของโปรเจกต์นี้?'))return;state.projects=state.projects.filter(p=>p.id!==state.active);if(!state.projects.length)create();else{state.active=state.projects[0].id;render();save();}};
$('clear').onclick=()=>{if(confirm('ลบข้อมูลทุกโปรเจกต์? ไม่สามารถย้อนกลับได้')){state={schema:1,active:null,projects:[]};create();}};
$('export').onclick=()=>{const p=current();const url=URL.createObjectURL(new Blob([p.script||p.facts],{type:'text/markdown;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=(p.name.replace(/[<>:"/\\|?*\x00-\x1f]/g,'_').slice(0,80)||'PanClip')+'.md';document.body.append(a);a.click();a.remove();$('status').textContent='ส่งคำขอดาวน์โหลดแล้ว โปรดตรวจใน Downloads';setTimeout(()=>URL.revokeObjectURL(url),1000);};
(async()=>{try{const saved=(await chrome.storage.local.get('panclip')).panclip;if(saved){if(saved.schema!==1||!Array.isArray(saved.projects))throw Error('schema');state=saved;}if(!state.projects.length)create();else{if(!current())state.active=state.projects[0].id;render();}}catch{document.querySelectorAll('input,textarea,button,select').forEach(e=>e.disabled=true);$('status').textContent='อ่านข้อมูลไม่ได้ หยุดการบันทึกเพื่อป้องกันข้อมูลเดิมถูกทับ';}})();


$('reference').onchange=async()=>{
 const project=current(),file=$('reference').files[0];if(!file)return;
 if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>1048576){$('status').textContent='ใช้ PNG/JPEG/WebP ขนาดไม่เกิน 1 MB';return;}
 const reader=new FileReader();reader.onerror=()=>$('status').textContent='อ่านรูปไม่สำเร็จ';
 reader.onload=()=>{if(!state.projects.includes(project))return;project.reference=reader.result;if(current()===project)render();save();};reader.readAsDataURL(file);
};
$('removeReference').onclick=()=>{current().reference='';render();save();};
