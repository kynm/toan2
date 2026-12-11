import {weekdays,getDaysInMonth,getWeekday,addDays,addWeeks,getDateDifference,countInclusiveDays,countWeekdayOccurrences,getNthWeekdayOfMonth,formatDate,isValidDate} from './date.js';

// A seed controls every choice, including the position of the answer.
function random(seed) { let state=2166136261; for(const ch of String(seed)) state=Math.imul(state^ch.charCodeAt(0),16777619); return ()=>{state+=0x6D2B79F5;let t=state;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}; }
const int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const pick=(r,items)=>items[int(r,0,items.length-1)];
const monthName=m=>`tháng ${m}`;
const dateName=d=>`${d.day}/${d.month}/${d.year}`;
export const questionForms = [
  ...['week-count','week-next','week-prev','week-tomorrow','week-yesterday','week-cycle','week-missing'].map(id=>({id,skillId:'WEEK_ORDER',difficulty:1,lessonId:0})),
  ...['day-yesterday','day-tomorrow','day-cross-week'].map(id=>({id,skillId:'DAY_RELATION',difficulty:1,lessonId:1})),
  ...['month-count','month-next','month-prev','month-first','month-last','month-cycle','month-missing'].map(id=>({id,skillId:'MONTH_ORDER',difficulty:1,lessonId:2})),
  ...['month-length','month-30','month-31','february-length','leap-february','month-compare'].map(id=>({id,skillId:'MONTH_LENGTH',difficulty:2,lessonId:3})),
  ...['read-weekday','read-date','first-date','last-date','first-weekday','last-weekday','missing-date','weekday-count','first-sunday','last-monday','nth-weekday'].map(id=>({id,skillId:'READ_CALENDAR',difficulty:2,lessonId:4})),
  ...['week-before','week-after'].map(id=>({id,skillId:'WEEK_OFFSET',difficulty:2,lessonId:6})),
  ...['date-before','date-after','date-plus','date-minus'].map(id=>({id,skillId:'DATE_OFFSET',difficulty:3,lessonId:7})),
  ...['date-cross-month','date-cross-year'].map(id=>({id,skillId:'DATE_BOUNDARY',difficulty:3,lessonId:7})),
  ...['date-distance','date-inclusive','event-count'].map(id=>({id,skillId:'COUNT_DAYS',difficulty:3,lessonId:8})),
  ...['birthday-plan','school-return'].map(id=>({id,skillId:'WORD_PROBLEM',difficulty:3,lessonId:8}))
];

function build(form,r,context) {
  const year=context?.year||int(r,2024,2032), month=context?.month||int(r,1,12);
  const day=int(r,1,getDaysInMonth(year,month)); const date={year,month,day}; const w=getWeekday(year,month,day), wi=int(r,0,6), mi=int(r,1,12);
  let prompt='',answer='',explanation='',options=[],calendarContext;
  const set=(p,a,e,pool=[])=>{prompt=p;answer=String(a);explanation=e;options=pool.map(String)};
  const offset=(amount,label)=>{const result=addDays(date,amount);set(`Từ ${formatDate(date)}, ${label} là ngày nào?`,dateName(result),`Bắt đầu ở ${formatDate(date)} rồi ${amount>0?'tiến':'lùi'} ${Math.abs(amount)} ô lịch. Ta đến ${formatDate(result)}.`,[dateName(date),dateName(addDays(result,1)),dateName(addDays(result,-1))]);calendarContext={year,month,mark:day,path:Array.from({length:Math.abs(amount)+1},(_,i)=>addDays(date,Math.sign(amount)*i))};};
  switch(form.id){
    case 'week-count':set('Một tuần có bao nhiêu ngày?',7,'Đếm từ thứ Hai đến Chủ nhật: có 7 ngày.',[5,6,8]);break;
    case 'week-next':case 'week-cycle':set(`Sau ${weekdays[form.id==='week-cycle'?6:wi]} là thứ mấy?`,weekdays[(form.id==='week-cycle'?0:wi+1)%7],'Các thứ nối tiếp nhau theo vòng 7 ngày.',weekdays);break;
    case 'week-prev':set(`Trước ${weekdays[wi]} là thứ mấy?`,weekdays[(wi+6)%7],'Lùi một ô trên vòng bảy ngày.',weekdays);break;
    case 'week-tomorrow':case 'day-tomorrow':set(`Giả sử hôm nay là ${weekdays[wi]}. Ngày mai là thứ mấy?`,weekdays[(wi+1)%7],'Ngày mai là thứ đứng ngay sau hôm nay.',weekdays);break;
    case 'week-yesterday':case 'day-yesterday':set(`Giả sử hôm nay là ${weekdays[wi]}. Hôm qua là thứ mấy?`,weekdays[(wi+6)%7],'Hôm qua là thứ đứng ngay trước hôm nay.',weekdays);break;
    case 'week-missing':set(`Điền thứ còn thiếu: ${weekdays[wi]}, …, ${weekdays[(wi+2)%7]}.`,weekdays[(wi+1)%7],'Đọc lần lượt ba ngày liên tiếp.',weekdays);break;
    case 'day-cross-week':set('Giả sử hôm nay là Chủ nhật. Ngày mai là thứ mấy?',weekdays[0],'Sau Chủ nhật, tuần mới bắt đầu bằng thứ Hai.',weekdays);break;
    case 'month-count':set('Một năm có bao nhiêu tháng?',12,'Một năm có 12 tháng, từ tháng 1 đến tháng 12.',[10,11,13]);break;
    case 'month-next':case 'month-cycle':set(`Sau tháng ${form.id==='month-cycle'?12:mi} là tháng mấy?`,monthName(form.id==='month-cycle'?1:mi%12+1),'Sau tháng 12 là tháng 1 của năm tiếp theo.',Array.from({length:12},(_,i)=>monthName(i+1)));break;
    case 'month-prev':set(`Trước tháng ${mi} là tháng mấy?`,monthName(mi===1?12:mi-1),'Lùi một tháng; trước tháng 1 là tháng 12 năm trước.',Array.from({length:12},(_,i)=>monthName(i+1)));break;
    case 'month-first':set('Tháng đầu tiên trong năm là tháng nào?',monthName(1),'Năm bắt đầu từ tháng 1.',[2,11,12].map(monthName));break;
    case 'month-last':set('Tháng cuối cùng trong năm là tháng nào?',monthName(12),'Năm kết thúc ở tháng 12.',[1,10,11].map(monthName));break;
    case 'month-missing':set(`Điền tháng còn thiếu: tháng ${mi}, …, tháng ${mi%12+2>12?mi%12+2-12:mi%12+2}.`,monthName(mi%12+1),'Đếm tiếp một tháng từ tháng đầu tiên.',Array.from({length:12},(_,i)=>monthName(i+1)));break;
    case 'month-length':set(`Tháng ${month} năm ${year} có bao nhiêu ngày?`,getDaysInMonth(year,month),'Ngày cuối cùng trên lịch cho biết số ngày trong tháng.',[28,29,30,31]);calendarContext={year,month};break;
    case 'month-30':set('Tháng nào sau đây có 30 ngày?',monthName(pick(r,[4,6,9,11])),'Tháng 4, 6, 9 và 11 có 30 ngày.',[1,3,5,7,8,10,12].map(monthName));break;
    case 'month-31':set('Tháng nào sau đây có 31 ngày?',monthName(pick(r,[1,3,5,7,8,10,12])),'Tháng 1, 3, 5, 7, 8, 10 và 12 có 31 ngày.',[4,6,9,11].map(monthName));break;
    case 'february-length':set('Tháng 2 có thể có bao nhiêu ngày?','28 hoặc 29 ngày','Tháng 2 có 28 ngày hoặc 29 ngày, tùy năm.',['28 ngày','29 ngày','30 hoặc 31 ngày']);break;
    case 'leap-february':set(`Tháng 2 năm ${year} có bao nhiêu ngày?`,getDaysInMonth(year,2),`Quan sát lịch tháng 2 năm ${year}: ngày cuối là ${getDaysInMonth(year,2)}.`,[28,29,30,31]);calendarContext={year,month:2};break;
    case 'month-compare':set(`Tháng ${month} năm ${year} có nhiều hơn 29 ngày không?`,getDaysInMonth(year,month)>29?'Đúng':'Sai',`Tháng này có ${getDaysInMonth(year,month)} ngày.`,['Đúng','Sai']);calendarContext={year,month};break;
    case 'read-weekday':set(`Ngày ${day} tháng ${month} năm ${year} là thứ mấy?`,weekdays[w],`Tìm ô ${day}, rồi nhìn lên đầu cột ${weekdays[w]}.`,weekdays);calendarContext={year,month,mark:day};break;
    case 'read-date':set(`Trên lịch tháng ${month}/${year}, ngày ${day} nằm ở cột thứ nào?`,weekdays[w],`Ô ${day} nằm dưới cột ${weekdays[w]}.`,weekdays);calendarContext={year,month,mark:day};break;
    case 'first-date':case 'last-date':{const last=form.id==='last-date',a=last?getDaysInMonth(year,month):1;set(`Ngày ${last?'cuối':'đầu'} tháng ${month}/${year} là ngày nào?`,a,`Nhìn ô ${last?'cuối':'đầu'} của tháng: ngày ${a}.`,[1,2,28,29,30,31]);calendarContext={year,month,mark:a};break;}
    case 'first-weekday':case 'last-weekday':{const last=form.id==='last-weekday',d=last?getDaysInMonth(year,month):1,a=weekdays[getWeekday(year,month,d)];set(`Ngày ${last?'cuối':'đầu'} tháng ${month}/${year} là thứ mấy?`,a,`Tìm ngày ${d} rồi nhìn lên đầu cột.`,weekdays);calendarContext={year,month,mark:d};break;}
    case 'missing-date':{const first=int(r,1,getDaysInMonth(year,month)-2);set(`Trên lịch tháng ${month}/${year}, dãy ngày ${first}, …, ${first+2} thiếu số nào?`,first+1,'Các ô ngày tăng lần lượt 1 đơn vị.',[first-1,first,first+2,first+3].filter(n=>n>0&&n<=getDaysInMonth(year,month)));calendarContext={year,month,hiddenDay:first+1};break;}
    case 'weekday-count':{const n=countWeekdayOccurrences(year,month,wi);set(`Tháng ${month}/${year} có bao nhiêu ngày ${weekdays[wi]}?`,n,`Đếm các ô trong cột ${weekdays[wi]}: có ${n} ô.`,[3,4,5,6]);calendarContext={year,month,highlightWeekday:wi};break;}
    case 'first-sunday':case 'last-monday':case 'nth-weekday':{const target=form.id==='first-sunday'?6:form.id==='last-monday'?0:wi;const n=form.id==='nth-weekday'?int(r,1,4):form.id==='last-monday'?countWeekdayOccurrences(year,month,0):1;const a=getNthWeekdayOfMonth(year,month,target,n).day;set(`${weekdays[target]} ${form.id==='last-monday'?'cuối cùng':`lần thứ ${n}`} trong tháng ${month}/${year} là ngày nào?`,a,`Đếm các ô trong cột ${weekdays[target]} từ trên xuống: ngày ${a}.`,[a-7,a+7,a-1,a+1].filter(x=>x>0&&x<=getDaysInMonth(year,month)));calendarContext={year,month,highlightWeekday:target,mark:a};break;}
    case 'week-before':case 'week-after':{const result=addWeeks(date,form.id==='week-after'?1:-1);set(`Giả sử hôm nay là ${formatDate(date)}. ${form.id==='week-after'?'Tuần sau':'Tuần trước'} cùng thứ là ngày nào?`,dateName(result),`Cùng thứ cách nhau 7 ngày. Đáp án là ${formatDate(result)}.`,[dateName(date),dateName(addDays(result,1)),dateName(addDays(result,-1))]);calendarContext={year,month,mark:day};break;}
    case 'date-before':offset(-1,'ngày liền trước');break;
    case 'date-after':offset(1,'ngày liền sau');break;
    case 'date-plus':{const n=int(r,2,6);offset(n,`${n} ngày sau`);break;}
    case 'date-minus':{const n=int(r,2,6);offset(-n,`${n} ngày trước`);break;}
    case 'date-cross-month':{const d={year,month,day:getDaysInMonth(year,month)};const result=addDays(d,1);set(`Sau ngày cuối tháng ${month}/${year} là ngày nào?`,dateName(result),`Sau ${formatDate(d)} là ${formatDate(result)}.`,[dateName(d),`2/${result.month}/${result.year}`,`1/${month}/${year}`]);calendarContext={year,month,mark:d.day,path:[d,result]};break;}
    case 'date-cross-year':{const d={year,month:12,day:31},result=addDays(d,1);set(`Sau ngày 31/12/${year} là ngày nào?`,dateName(result),`Năm mới bắt đầu vào ${formatDate(result)}.`,[`1/12/${year+1}`,`31/12/${year+1}`,`2/1/${year+1}`]);calendarContext={year,month:12,mark:31,path:[d,result]};break;}
    case 'date-distance':case 'date-inclusive':case 'event-count':{const span=int(r,2,9),end=addDays(date,span),inclusive=form.id!=='date-distance';const answerCount=inclusive?countInclusiveDays(date,end):getDateDifference(date,end);set(inclusive?`Hoạt động từ ${formatDate(date)} đến hết ${formatDate(end)} kéo dài bao nhiêu ngày?`:`Từ ${formatDate(date)} đến ${formatDate(end)} cách nhau bao nhiêu ngày?`,answerCount,`${inclusive?'Tính cả ngày đầu và ngày cuối':'Không tính ngày bắt đầu'}: ${answerCount} ngày.`,[span-1,span,span+1,span+2]);calendarContext={year,month,mark:day,path:Array.from({length:span+1},(_,i)=>addDays(date,i))};break;}
    case 'birthday-plan':{const birthday=addDays(date,3);set(`Bé dự định sinh nhật vào ${formatDate(birthday)}. Bé mua quà trước đó 2 ngày. Bé mua quà ngày nào?`,dateName(addDays(birthday,-2)),`Lùi 2 ngày từ sinh nhật: ${formatDate(addDays(birthday,-2))}.`,[dateName(birthday),dateName(addDays(birthday,-1)),dateName(addDays(birthday,-3))]);calendarContext={year,month,mark:day};break;}
    case 'school-return':{const end=addDays(date,4),result=addDays(end,1);set(`Kỳ nghỉ ví dụ kết thúc ngày ${dateName(end)}. Ngày đi học lại ngay sau đó là ngày nào?`,dateName(result),`Tiến 1 ngày sau ngày nghỉ cuối: ${formatDate(result)}.`,[dateName(end),dateName(addDays(end,-1)),dateName(addDays(result,1))]);calendarContext={year,month,mark:day};break;}
  }
  return {prompt,answer,explanation,options,calendarContext};
}
export function generateQuestion(formId,seed,context) {
  const form=questionForms.find(item=>item.id===formId); if(!form) throw new RangeError('Dạng câu hỏi không tồn tại'); const r=random(`${formId}:${seed}`),data=build(form,r,context);
  const pool=[data.answer,...new Set(data.options.filter(x=>x!==data.answer))];
  for(let i=pool.length-1;i>0;i--){const j=int(r,0,i);[pool[i],pool[j]]=[pool[j],pool[i]];}
  const options=pool.slice(0,Math.min(pool.length,4)); if(!options.includes(data.answer)) options[int(r,0,options.length-1)]=data.answer;
  const question={id:`${formId}:${seed}`,type:formId,lessonId:String(form.lessonId),skillId:form.skillId,difficulty:form.difficulty,prompt:data.prompt,speechText:data.prompt,calendarContext:data.calendarContext,options,correctAnswer:data.answer,hints:[data.explanation.split('.')[0]+'.',data.explanation],explanation:data.explanation,points:10,seed:String(seed)};
  validateQuestion(question); return question;
}
export function validateQuestion(q) { if(!q.prompt||!q.explanation||!q.options?.includes(q.correctAnswer)||new Set(q.options).size!==q.options.length||q.options.length<2||!q.hints?.length) throw new Error(`Câu hỏi không hợp lệ: ${q.id}`); if(q.calendarContext&&(!Number.isInteger(q.calendarContext.year)||!Number.isInteger(q.calendarContext.month)||q.calendarContext.month<1||q.calendarContext.month>12||q.calendarContext.mark&&!isValidDate({year:q.calendarContext.year,month:q.calendarContext.month,day:q.calendarContext.mark}))) throw new Error(`Lịch không hợp lệ: ${q.id}`); return true; }
export function questionForLesson(lessonId,seed,difficulty=3) { const forms=questionForms.filter(f=>(Number(lessonId)===9||f.lessonId===Number(lessonId)||Number(lessonId)===5&&f.skillId==='READ_CALENDAR')&&f.difficulty<=difficulty); return generateQuestion(forms[random(seed)()*forms.length|0].id,seed); }
