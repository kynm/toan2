import {weekdays,todayInVietnam,getWeekday,getDaysInMonth,getCalendarGrid,addDays,formatDate,sameDate} from './date.js';
import {generateQuestion} from './questions.js';
import {loadProgress,saveProgress,recordAttempt,stars} from './progress.js';
import {chapters,lessonDetails,chapterForLesson} from './curriculum.js';

const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const shortDate = date => `${date.day}/${date.month}/${date.year}`;
const weekdayOf = date => weekdays[getWeekday(date.year,date.month,date.day)];

export function mountCalendar(root,manifest) {
  const progress = loadProgress();
  const today = todayInVietnam();
  const state = {view:'home',chapter:0,lesson:0,stage:0,selected:today,year:today.year,month:today.month,week:getWeekday(today.year,today.month,today.day),modelMonth:today.month,sound:progress.sound,quiz:null};

  function stopSpeech() { if ('speechSynthesis' in window) speechSynthesis.cancel(); }
  function speak(message) {
    if (!state.sound || !('speechSynthesis' in window)) return;
    stopSpeech();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = 'vi-VN'; utterance.rate = .84;
    utterance.voice = speechSynthesis.getVoices().find(voice => voice.lang.toLowerCase().startsWith('vi')) || null;
    speechSynthesis.speak(utterance);
  }
  function persist() {
    saveProgress(progress);
    document.querySelector('#stars').textContent = `⭐ ${stars(progress)}`;
  }
  function navigate(view, values={}) {
    stopSpeech();
    if (view==='calendar' && state.view!=='calendar') {
      state.selected=todayInVietnam(); state.year=state.selected.year; state.month=state.selected.month;
    }
    Object.assign(state,{view,...values}); render(); window.scrollTo(0,0);
  }
  function nav() {
    const items=[['home','Hành trình','⌂'],['calendar','Xem lịch','▦'],['notes','Ghi nhớ','✦'],['practice','Luyện tập','✓']];
    return `<nav class="kingdom-nav" aria-label="Điều hướng Bé khám phá lịch">${items.map(([view,label,icon])=>`<button class="${state.view===view?'current':''}" data-action="navigate" data-view="${view}" ${state.view===view?'aria-current="page"':''}><span aria-hidden="true">${icon}</span>${label}</button>`).join('')}<button class="sound-toggle" data-action="sound" aria-label="${state.sound?'Tắt':'Bật'} giọng nói">${state.sound?'🔊':'🔇'}</button></nav>`;
  }
  function pageTitle(eyebrow,title,back='home') {
    return `<div class="page-heading"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1></div><button class="text-button" data-action="navigate" data-view="${back}">← Quay lại</button></div>`;
  }
  function mascot(message) {
    return `<div class="guide"><div class="guide-face" aria-hidden="true"><span class="rings">● ●</span><span class="face-date">${today.day}</span><span class="eyes">• •</span><span class="smile">⌣</span></div><p><strong>Bạn Lịch nói:</strong> ${escapeHtml(message)}</p><button class="listen" data-action="speak" data-text="${escapeHtml(message)}" aria-label="Nghe Bạn Lịch đọc">🔊</button></div>`;
  }
  function chapterCard(chapter,index) {
    const completed=chapter.lessons.filter(id=>progress.lessons[id]>0).length;
    return `<button class="world-card ${chapter.tone}" data-action="chapter" data-index="${index}"><span class="world-art" aria-hidden="true">${chapter.icon}</span><span class="world-copy"><small>VÙNG ${index+1} · ${completed}/${chapter.lessons.length} BÀI</small><strong>${chapter.title}</strong><span>${chapter.intro}</span></span><span class="world-arrow" aria-hidden="true">→</span></button>`;
  }
  function home() {
    const completed=manifest.lessons.filter((_,id)=>progress.lessons[id]>0).length;
    const next=manifest.lessons.findIndex((_,id)=>!progress.lessons[id]);
    return `<section class="welcome"><div class="welcome-copy"><p class="eyebrow">VƯƠNG QUỐC THỜI GIAN</p><h1>Bé khám phá lịch</h1><p>Đi qua bốn vùng đất để hiểu tuần, tháng và tờ lịch.</p><div class="welcome-actions"><button class="primary" data-action="lesson" data-index="${next<0?9:next}">${completed?'Học tiếp':'Bắt đầu khám phá'} <span aria-hidden="true">→</span></button><span class="welcome-progress">${completed}/10 bài đã học</span></div></div><div class="welcome-scene" aria-hidden="true"><div class="scene-sun">☀</div><div class="scene-calendar"><span>HÔM NAY</span><strong>${today.day}</strong><small>Tháng ${today.month}</small></div><div class="scene-hill"></div></div></section>${mascot(`Hôm nay là ${weekdayOf(today)}, ngày ${today.day} tháng ${today.month}. Cùng đi khám phá nhé!`)}<div class="section-title"><div><p class="eyebrow">CHỌN MỘT VÙNG ĐẤT</p><h2>Hành trình của bé</h2></div><span>Không cần học theo thứ tự</span></div><div class="world-grid">${chapters.map(chapterCard).join('')}</div><div class="home-summary"><span aria-hidden="true">✨</span><div><strong>Con cần ôn lại?</strong><p>Tờ ghi nhớ gom những điều quan trọng nhất trên một trang.</p></div><button class="text-button" data-action="navigate" data-view="notes">Mở tờ ghi nhớ →</button></div>`;
  }
  function chapter() {
    const ch=chapters[state.chapter];
    return `${pageTitle(`VÙNG ${state.chapter+1} / 4 · ${ch.place}`,ch.title)}<div class="chapter-intro ${ch.tone}"><span aria-hidden="true">${ch.icon}</span><p>${ch.intro}</p></div><div class="chapter-layout"><section><h2>Các chặng khám phá</h2><div class="lesson-list">${ch.lessons.map((id,index)=>`<button class="lesson-row" data-action="lesson" data-index="${id}"><span class="lesson-number">${index+1}</span><span><strong>${manifest.lessons[id][0]}</strong><small>${lessonDetails[id].lead}</small></span><span class="lesson-status">${progress.lessons[id]?'⭐'.repeat(progress.lessons[id]):'Bắt đầu →'}</span></button>`).join('')}</div></section><aside class="remember-box"><span aria-hidden="true">✦</span><h2>Điều cần nhớ</h2><ul>${ch.remember.map(line=>`<li>${line}</li>`).join('')}</ul></aside></div>`;
  }
  function weekModel() {
    const index=state.week;
    return `<div class="week-track" aria-label="Bảy ngày trong tuần">${weekdays.map((day,i)=>`<button class="${index===i?'picked':''}" data-action="week" data-index="${i}">${day}</button>`).join('')}</div><div class="discovery"><span>Hôm trước <strong>${weekdays[(index+6)%7]}</strong></span><span class="discovery-focus">Đang chọn <strong>${weekdays[index]}</strong></span><span>Hôm sau <strong>${weekdays[(index+1)%7]}</strong></span></div><p class="model-caption">Sau Chủ nhật, vòng tuần trở lại thứ Hai.</p>`;
  }
  function dayModel() {
    const previous=addDays(state.selected,-1),next=addDays(state.selected,1);
    return `<div class="three-days"><div><small>HÔM QUA</small><strong>${shortDate(previous)}</strong><span>${weekdayOf(previous)}</span></div><div class="now"><small>NGÀY GIẢ ĐỊNH</small><strong>${shortDate(state.selected)}</strong><span>${weekdayOf(state.selected)}</span></div><div><small>NGÀY MAI</small><strong>${shortDate(next)}</strong><span>${weekdayOf(next)}</span></div></div><div class="model-controls"><button data-action="shift" data-amount="-1">← Lùi 1 ngày</button><button data-action="shift" data-amount="1">Tiến 1 ngày →</button></div><p class="model-caption">Đây là ngày con đang chọn để thử, không phải ngày hôm nay thật.</p>`;
  }
  function monthModel() {
    const month=state.modelMonth;
    return `<div class="month-garden">${Array.from({length:12},(_,i)=>`<button class="${month===i+1?'picked':''}" data-action="model-month" data-index="${i+1}"><span aria-hidden="true">✿</span>Tháng ${i+1}</button>`).join('')}</div><div class="month-fact"><strong>Tháng ${month}</strong><span>có <b>${getDaysInMonth(state.year,month)} ngày</b></span></div><p class="model-caption">Tháng 2 có 28 hoặc 29 ngày. Tháng 7 và tháng 8 đều có 31 ngày.</p>`;
  }
  function calendarGrid(readOnly=false) {
    const year=state.year,month=state.month,days=getDaysInMonth(year,month),selected=state.selected;
    return `<div class="calendar-card"><div class="calendar-top">${readOnly?'':`<button data-action="change-month" data-amount="-1" aria-label="Tháng trước">‹</button>`}<div><small>TỜ LỊCH CỦA BÉ</small><strong>Tháng ${month} năm ${year}</strong></div>${readOnly?'':`<button data-action="change-month" data-amount="1" aria-label="Tháng sau">›</button>`}</div><div class="calendar-grid" role="grid" aria-label="Lịch tháng ${month} năm ${year}">${weekdays.map((day,i)=>`<strong class="${selected.year===year&&selected.month===month&&getWeekday(year,month,selected.day)===i?'column-selected':''}">${i===6?'CN':`T${i+2}`}</strong>`).join('')}${getCalendarGrid(year,month).map((day,index)=>day?`<button role="gridcell" aria-label="Ngày ${day} tháng ${month}, ${weekdays[index%7]}" class="calendar-day ${sameDate({year,month,day},selected)?'selected':''} ${sameDate({year,month,day},today)?'real-today':''}" data-action="choose-day" data-day="${day}" ${readOnly?'disabled':''}>${day}</button>`:'<span class="calendar-empty"></span>').join('')}</div><div class="calendar-bottom"><span>${days} ngày trong tháng</span>${readOnly?'':`<button class="text-button" data-action="today">Về hôm nay</button>`}</div></div>`;
  }
  function calendarModel() {
    return `<div class="model-calendar">${calendarGrid()}<div class="calendar-reading"><span class="reading-icon" aria-hidden="true">🔎</span><p><small>CON ĐÃ CHỌN</small><strong>Ngày ${state.selected.day} là ${weekdayOf(state.selected)}</strong><span>Đọc ô số ${state.selected.day}, rồi nhìn lên đầu cột.</span></p></div></div>`;
  }
  function timeModel() {
    return `${calendarModel()}<div class="model-controls"><button data-action="shift" data-amount="-7">← 1 tuần</button><button data-action="shift" data-amount="-1">← 1 ngày</button><button data-action="shift" data-amount="1">1 ngày →</button><button data-action="shift" data-amount="7">1 tuần →</button></div>`;
  }
  function modelForLesson(id) {
    if ([0,6].includes(id)) return weekModel();
    if (id===1) return dayModel();
    if ([2,3].includes(id)) return monthModel();
    if ([7,8,9].includes(id)) return timeModel();
    return calendarModel();
  }
  function lesson() {
    const id=state.lesson,detail=lessonDetails[id],ch=chapters[chapterForLesson(id)];
    const steps=['Quan sát','Thử làm','Ghi nhớ'];
    let content;
    if (state.stage===0) content=`${mascot(detail.observe)}<div class="model-stage">${modelForLesson(id)}</div><button class="primary" data-action="start-lesson-quiz">Con thử làm 3 câu →</button>`;
    if (state.stage===1) content=quizView();
    if (state.stage===2) content=`<div class="lesson-finish"><span aria-hidden="true">🌟</span><h2>Con đã khám phá xong!</h2><p>${detail.remember}</p><div class="finish-stars">${'⭐'.repeat(progress.lessons[id]||1)}</div><div class="model-controls"><button class="primary" data-action="chapter" data-index="${chapterForLesson(id)}">Về ${ch.place}</button><button class="text-button" data-action="navigate" data-view="notes">Xem tờ ghi nhớ</button></div></div>`;
    return `${pageTitle(`VÙNG ${chapterForLesson(id)+1} · BÀI ${ch.lessons.indexOf(id)+1}`,manifest.lessons[id][0],'chapter')}<div class="lesson-stepper" aria-label="Tiến trình bài học">${steps.map((step,i)=>`<span class="${state.stage===i?'active':''}"><b>${i+1}</b>${step}</span>`).join('')}</div><div class="lesson-lead"><span aria-hidden="true">${ch.icon}</span><h2>${detail.lead}</h2></div>${content}`;
  }
  function startQuiz(kind,lessonId,chapterIndex=null) {
    state.quiz={kind,lessonId,chapterIndex,index:0,count:kind==='lesson'?3:5,score:0,tries:0,hints:0,locked:false,question:null,usedForms:[]};
    nextQuestion();
  }
  function nextQuestion() {
    const quiz=state.quiz;
    let ids;
    if (quiz.kind==='lesson') ids=lessonDetails[quiz.lessonId].forms;
    else if (quiz.chapterIndex!==null) ids=chapters[quiz.chapterIndex].lessons.flatMap(id=>lessonDetails[id].forms);
    else ids=lessonDetails.flatMap(detail=>detail.forms);
    const available=ids.filter(id=>!quiz.usedForms.includes(id));
    const pool=available.length?available:ids;
    const form=pool[Math.floor(Math.random()*pool.length)];
    quiz.usedForms.push(form);
    const seed=`${Date.now()}-${Math.random()}-${quiz.index}`;
    quiz.question=generateQuestion(form,seed);
    quiz.tries=0; quiz.hints=0; quiz.locked=false; quiz.feedback=''; quiz.explain=false;
    const context=quiz.question.calendarContext;
    if (context) { state.year=context.year; state.month=context.month; state.selected={year:context.year,month:context.month,day:context.mark||1}; }
  }
  function quizView() {
    const quiz=state.quiz,q=quiz.question;
    return `<section class="quiz-card"><div class="quiz-top"><span>CÂU ${quiz.index+1} / ${quiz.count}</span><span>${quiz.score} câu đúng ngay</span></div><progress max="${quiz.count}" value="${quiz.index}"></progress><h2>${escapeHtml(q.prompt)}</h2><button class="listen-inline" data-action="speak" data-text="${escapeHtml(q.speechText)}">🔊 Nghe câu hỏi</button>${q.calendarContext?`<div class="quiz-calendar">${calendarGrid(true)}</div>`:''}<div class="answers">${q.options.map((option,index)=>`<button class="${quiz.selected===option?(quiz.locked?'correct':'selected'):''}" data-action="answer" data-index="${index}" ${quiz.locked?'disabled':''}>${escapeHtml(option)}</button>`).join('')}</div><p class="quiz-feedback" role="status">${escapeHtml(quiz.feedback||'Chọn một đáp án nhé!')}</p>${quiz.hints?`<p class="quiz-hint">💡 ${escapeHtml(q.hints[Math.min(quiz.hints-1,q.hints.length-1)])}</p>`:''}${quiz.explain?`<p class="quiz-explain"><strong>Cách nghĩ:</strong> ${escapeHtml(q.explanation)}</p>`:''}<div class="quiz-actions"><button class="text-button" data-action="hint">Xem gợi ý</button><button class="text-button" data-action="explain">Xem cách giải</button>${quiz.locked?`<button class="primary" data-action="next-question">${quiz.index+1===quiz.count?'Xem kết quả':'Câu tiếp theo'} →</button>`:''}</div></section>`;
  }
  function completeQuiz() {
    const quiz=state.quiz;
    if (quiz.kind==='lesson') {
      const earned=Math.max(1,quiz.score);
      progress.lessons[quiz.lessonId]=Math.max(progress.lessons[quiz.lessonId]||0,earned);
      state.stage=2;
    } else state.view='practice-result';
    persist(); render();
  }
  function calendarPage() {
    return `${pageTitle('KHÁM PHÁ TỰ DO','Lịch của bé')}${mascot('Chạm vào một ô ngày. Mình sẽ giúp con đọc thứ, ngày và tháng!')}${calendarModel()}<div class="calendar-mini-tip"><strong>Thử nhé!</strong> Chọn ngày 15 rồi nhìn lên đầu cột. Ngày ấy là thứ mấy?</div>`;
  }
  function notesPage() {
    return `${pageTitle('MANG THEO KHI ÔN BÀI','Tờ ghi nhớ')}<div class="notes-intro"><span aria-hidden="true">✦</span><p>Bốn điều quan trọng nhất về lịch. Con có thể mở lại bất cứ lúc nào.</p></div><div class="notes-grid">${chapters.map((chapter,index)=>`<section class="note-card ${chapter.tone}"><div class="note-head"><span aria-hidden="true">${chapter.icon}</span><div><small>ĐIỀU ${index+1}</small><h2>${chapter.title}</h2></div></div><ul>${chapter.remember.map(line=>`<li>${line}</li>`).join('')}</ul><button class="text-button" data-action="chapter" data-index="${index}">Xem bài học →</button></section>`).join('')}</div><div class="notes-end">🌈 Con chỉ cần quan sát lịch và đếm từng ô. Mỗi lần thử là một lần hiểu hơn!</div>`;
  }
  function practicePage() {
    return `${pageTitle('ÔN LẠI THEO TỪNG VÙNG','Luyện tập vui')}${mascot('Con chọn một vùng đất, rồi cùng mình giải 5 câu nhé. Không có đồng hồ đếm ngược!')}<div class="practice-grid">${chapters.map((chapter,index)=>`<button class="practice-card ${chapter.tone}" data-action="practice" data-index="${index}"><span aria-hidden="true">${chapter.icon}</span><strong>${chapter.title}</strong><small>5 câu hỏi · Có gợi ý</small></button>`).join('')}<button class="practice-card all" data-action="practice" data-index="all"><span aria-hidden="true">✨</span><strong>Ôn tất cả</strong><small>5 câu từ bốn vùng đất</small></button></div>`;
  }
  function practiceResult() {
    const quiz=state.quiz;
    return `${pageTitle('HOÀN THÀNH','Giỏi lắm, nhà thám hiểm!','practice')}<div class="lesson-finish"><span aria-hidden="true">🎉</span><h2>${quiz.score}/${quiz.count} câu đúng ngay lần đầu</h2><p>Con có thể xem lại tờ ghi nhớ rồi thử thêm một lượt.</p><div class="model-controls"><button class="primary" data-action="practice" data-index="${quiz.chapterIndex??'all'}">Luyện lại</button><button class="text-button" data-action="navigate" data-view="notes">Xem tờ ghi nhớ</button></div></div>`;
  }
  function render() {
    const views={home,chapter,lesson,calendar:calendarPage,notes:notesPage,practice:practicePage,'practice-result':practiceResult,'practice-quiz':()=>`${pageTitle('THỬ SỨC','Luyện tập vui','practice')}${quizView()}`};
    root.innerHTML=`<div class="calendar-module">${nav()}<div class="kingdom-content">${views[state.view]()}</div></div>`;
    persist();
  }
  root.onclick=event=>{
    const button=event.target.closest('[data-action]');
    if (!button||!root.contains(button)) return;
    const action=button.dataset.action,index=Number(button.dataset.index);
    switch(action) {
      case 'navigate': navigate(button.dataset.view); break;
      case 'chapter': navigate('chapter',{chapter:index}); break;
      case 'lesson': navigate('lesson',{lesson:index,stage:0,chapter:chapterForLesson(index),quiz:null}); break;
      case 'speak': speak(button.dataset.text); break;
      case 'week': state.week=index; speak(weekdays[index]); render(); break;
      case 'model-month': state.modelMonth=index; speak(`Tháng ${index} có ${getDaysInMonth(state.year,index)} ngày`); render(); break;
      case 'choose-day': state.selected={year:state.year,month:state.month,day:Number(button.dataset.day)}; render(); break;
      case 'change-month': {
        const date=new Date(Date.UTC(state.year,state.month-1+Number(button.dataset.amount),1));
        state.year=date.getUTCFullYear(); state.month=date.getUTCMonth()+1;
        state.selected={year:state.year,month:state.month,day:1}; render(); break;
      }
      case 'today': state.selected=todayInVietnam(); state.year=state.selected.year; state.month=state.selected.month; render(); break;
      case 'shift': {
        state.selected=addDays(state.selected,Number(button.dataset.amount));
        state.year=state.selected.year; state.month=state.selected.month; render(); break;
      }
      case 'start-lesson-quiz': state.stage=1; startQuiz('lesson',state.lesson); render(); break;
      case 'practice': {
        const chapterIndex=button.dataset.index==='all'?null:index;
        startQuiz('practice',null,chapterIndex); navigate('practice-quiz'); break;
      }
      case 'answer': {
        const quiz=state.quiz;
        if (quiz.locked) return;
        const choice=quiz.question.options[index]; quiz.tries++; quiz.selected=choice;
        if (choice===quiz.question.correctAnswer) {
          quiz.locked=true; if (quiz.tries===1) quiz.score++;
          quiz.feedback='Đúng rồi! Con đã tìm ra đáp án. 🌟';
          recordAttempt(progress,quiz.question,{correct:true,firstTry:quiz.tries===1,hints:quiz.hints});
        } else {
          quiz.feedback='Gần rồi! Con thử nhìn lại và chọn lần nữa nhé.';
          if (quiz.tries>=2) quiz.hints=Math.max(quiz.hints,1);
        }
        render(); break;
      }
      case 'hint': state.quiz.hints=Math.min(2,state.quiz.hints+1); render(); break;
      case 'explain': state.quiz.explain=true; render(); break;
      case 'next-question': {
        const quiz=state.quiz; quiz.index++;
        if (quiz.index>=quiz.count) completeQuiz(); else {nextQuestion();render();}
        break;
      }
      case 'sound': state.sound=!state.sound; progress.sound=state.sound; stopSpeech(); render(); break;
    }
  };
  render();
}
