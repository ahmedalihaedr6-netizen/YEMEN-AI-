const $ = s => document.querySelector(s);
const views = {chat:$('#chatView'),images:$('#imagesView'),video:$('#videoView'),voice:$('#voiceView')};
function showView(name){
  Object.values(views).forEach(v=>v.classList.remove('active'));
  views[name].classList.add('active');
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===name));
  $('#sidebar').classList.remove('open');
}
document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));
$('#menuBtn').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
function addMessage(text,who){
  const box=document.createElement('div'); box.className='message '+who;
  const label=document.createElement('div');label.className='who';label.textContent=who==='user'?'أنت':'YEMEN AI';
  const body=document.createElement('div');body.textContent=text;
  box.append(label,body);$('#messages').append(box);box.scrollIntoView({behavior:'smooth',block:'end'});
}
function demoReply(text){
  const t=text.toLowerCase();
  if(t.includes('فيديو')) return 'فكرة جميلة! أستطيع مساعدتك الآن في كتابة سيناريو ووصف احترافي للفيديو. توليد ملف فيديو فعلي سيُضاف بعد ربط خدمة توليد مناسبة.';
  if(t.includes('صورة')) return 'يمكننا صياغة وصف دقيق للصورة التي تريدها. إنشاء الصورة مباشرة يحتاج ربط مولّد صور في المرحلة القادمة.';
  if(t.includes('درس')||t.includes('اشرح')) return 'بكل سرور. اكتب اسم الدرس أو أرسل السؤال، وسأساعدك في فهمه خطوة بخطوة. تذكّر أن هذه النسخة تستخدم ردوداً تجريبية وليست نموذجاً لغوياً متصلاً.';
  return 'وصلت رسالتك! هذه واجهة YEMEN AI الأولية. في الخطوة القادمة سنربطها بنموذج ذكاء اصطناعي حقيقي حتى تصبح الردود ذكية ومبنية على سؤالك، بدلاً من الردود التجريبية الحالية.';
}
function send(text){
  const clean=text.trim();if(!clean)return;
  $('#welcome').style.display='none';addMessage(clean,'user');$('#prompt').value='';
  setTimeout(()=>addMessage(demoReply(clean),'bot'),450);
}
$('#chatForm').addEventListener('submit',e=>{e.preventDefault();send($('#prompt').value)});
$('#prompt').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send(e.target.value)}});
document.querySelectorAll('.suggestion').forEach(b=>b.addEventListener('click',()=>send(b.dataset.prompt)));
$('#newChat').addEventListener('click',()=>{$('#messages').innerHTML='';$('#welcome').style.display='block';showView('chat')});
