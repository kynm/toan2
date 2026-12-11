import {mountCalendar} from './modules/calendar/ui.js';
const app=document.querySelector('#app');
const homeButton=document.querySelector('#home');
let manifest;
function route(){
  if(location.pathname==='/calendar')mountCalendar(app,manifest);
  else{app.innerHTML='<section class="panel hero"><p class="eyebrow">HỌC TOÁN 2</p><h1>Chào nhà toán học nhí! 🌈</h1><p>Chọn một chủ đề để khám phá, luyện tập và nhận sao.</p></section><h2>Chủ đề học tập</h2><div class="grid" id="topics"></div>';const b=document.createElement('button');b.className='tile';b.innerHTML='<span class="tile-icon">📅</span><strong>Bé khám phá lịch</strong><small>Vương quốc thời gian · 10 bài học</small>';b.onclick=()=>navigate('/calendar');app.querySelector('#topics').append(b);}
}
function navigate(path){history.pushState({},'',path);route()}
homeButton.onclick=()=>navigate('/');window.addEventListener('popstate',route);
try{const ids=await fetch('/modules/index.json').then(r=>r.json());manifest=await fetch(`/modules/${ids[0]}/manifest.json`).then(r=>r.json());route()}catch{app.textContent='Không tải được bài học. Hãy tải lại trang hoặc kiểm tra kết nối.'}
if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
