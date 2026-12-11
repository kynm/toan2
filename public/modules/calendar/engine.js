export const weekdays=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
export const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
export const days=(y,m)=>new Date(y,m,0).getDate();
export const weekday=(y,m,d)=>(new Date(y,m-1,d).getDay()+6)%7;
export function generate(level,y,m){let k=level===8?rand(0,7):level,d=rand(1,days(y,m)),w=weekday(y,m,d),q,a,pool,hint,mark=0;
 switch(k){case 0:{let i=rand(0,6);q=`Sau ${weekdays[i]} là thứ mấy?`;a=weekdays[(i+1)%7];pool=weekdays;hint='Đọc các thứ theo thứ tự, sau Chủ nhật là thứ Hai.';break;}
 case 1:{let i=rand(0,6),delta=rand(0,1)?1:-1;q=`Hôm nay là ${weekdays[i]}. ${delta===1?'Ngày mai':'Hôm qua'} là thứ mấy?`;a=weekdays[(i+delta+7)%7];pool=weekdays;hint='Ngày mai là ngày tiếp theo; hôm qua là ngày liền trước.';break;}
 case 2:{let n=rand(1,11);q=`Sau tháng ${n} là tháng mấy?`;a=n+1;pool=Array.from({length:12},(_,i)=>i+1);hint='Đếm thêm một tháng.';break;}
 case 3:q=`Tháng ${m} năm ${y} có bao nhiêu ngày?`;a=days(y,m);pool=[28,29,30,31];hint='Tìm số lớn nhất trên tờ lịch.';break;
 case 4:case 5:q=`Ngày ${d} tháng ${m} là thứ mấy?`;a=weekdays[w];pool=weekdays;mark=d;hint='Tìm ô màu vàng rồi nhìn lên đầu cột.';break;
 case 6:{let list=Array.from({length:days(y,m)},(_,i)=>i+1).filter(n=>weekday(y,m,n)===w);q=`${weekdays[w]} đầu tiên của tháng là ngày nào?`;a=list[0];pool=Array.from({length:days(y,m)},(_,i)=>i+1).filter(n=>weekday(y,m,n)!==w||n===a);hint='Tìm cột đúng thứ, đọc ô đầu tiên có số.';break;}
 case 7:{let next=new Date(y,m-1,d+1);q=`Bé đi chơi ngày ${d}/${m}. Ngày hôm sau là ngày nào?`;a=`${next.getDate()}/${next.getMonth()+1}`;pool=[a,`${d}/${m}`,`${d===1?2:d-1}/${m}`,`1/${m===12?1:m+1}`];mark=d;hint='Đếm thêm một ngày. Nếu hết tháng thì chuyển sang ngày 1 tháng tiếp theo.';break;}}
 let options=[...new Set(pool)].filter(x=>x!==a);for(let i=options.length-1;i>0;i--){let j=rand(0,i);[options[i],options[j]]=[options[j],options[i]];}options=[a,...options.slice(0,3)];for(let i=options.length-1;i>0;i--){let j=rand(0,i);[options[i],options[j]]=[options[j],options[i]];}return {q,a,options,hint,mark};}
export function calendar(y,m,mark=0){return `<div class="calendar">${['T2','T3','T4','T5','T6','T7','CN'].map(x=>`<strong>${x}</strong>`).join('')}${'<span></span>'.repeat(weekday(y,m,1))}${Array.from({length:days(y,m)},(_,i)=>`<span class="day ${i+1===mark?'hit':''} ${weekday(y,m,i+1)>4?'weekend':''}">${i+1}</span>`).join('')}</div>`;}
