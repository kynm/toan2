export const weekdays = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
export const skillNames = {WEEK_ORDER:'Thứ tự trong tuần',DAY_RELATION:'Hôm qua, hôm nay, ngày mai',MONTH_ORDER:'Thứ tự tháng',MONTH_LENGTH:'Số ngày trong tháng',READ_CALENDAR:'Đọc tờ lịch',WEEK_OFFSET:'Tuần trước, tuần sau',DATE_OFFSET:'Tiến lùi ngày',DATE_BOUNDARY:'Qua tháng, qua năm',COUNT_DAYS:'Đếm ngày',WORD_PROBLEM:'Bài toán thực tế'};

export function isLeapYear(year) { return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0); }
export function getDaysInMonth(year, month) {
  if (!Number.isInteger(year) || !Number.isInteger(month) || month < 1 || month > 12) throw new RangeError('Tháng hoặc năm không hợp lệ');
  return month === 2 ? (isLeapYear(year) ? 29 : 28) : [4,6,9,11].includes(month) ? 30 : 31;
}
export function isValidDate({year,month,day} = {}) { return Number.isInteger(year) && year >= 1 && year <= 9999 && Number.isInteger(month) && month >= 1 && month <= 12 && Number.isInteger(day) && day >= 1 && day <= getDaysInMonth(year,month); }
function epoch(date) { if (!isValidDate(date)) throw new RangeError('Ngày không hợp lệ'); const d = new Date(0); d.setUTCHours(0,0,0,0); d.setUTCFullYear(date.year,date.month-1,date.day); return d.getTime(); }
function fromEpoch(ms) { const d = new Date(ms); return {year:d.getUTCFullYear(),month:d.getUTCMonth()+1,day:d.getUTCDate()}; }
export function getWeekday(year,month,day) { return (new Date(epoch({year,month,day})).getUTCDay()+6)%7; }
export function addDays(date, amount) { if (!Number.isInteger(amount)) throw new RangeError('Số ngày không hợp lệ'); const result=fromEpoch(epoch(date)+amount*86400000); if (!isValidDate(result)) throw new RangeError('Ngày ngoài phạm vi'); return result; }
export const addWeeks=(date,amount)=>addDays(date,amount*7);
export const getPreviousDate=date=>addDays(date,-1);
export const getNextDate=date=>addDays(date,1);
export function getCalendarGrid(year,month) { const start=getWeekday(year,month,1); return [...Array(start).fill(null),...Array.from({length:getDaysInMonth(year,month)},(_,i)=>i+1)]; }
export const getFirstWeekdayOfMonth=(year,month)=>getWeekday(year,month,1);
export const getLastWeekdayOfMonth=(year,month)=>getWeekday(year,month,getDaysInMonth(year,month));
export function countWeekdayOccurrences(year,month,weekday) { if (!Number.isInteger(weekday)||weekday<0||weekday>6) throw new RangeError('Thứ không hợp lệ'); return Array.from({length:getDaysInMonth(year,month)},(_,i)=>i+1).filter(day=>getWeekday(year,month,day)===weekday).length; }
export function getNthWeekdayOfMonth(year,month,weekday,n) { if (!Number.isInteger(n)||n<1) return null; const first=1+(weekday-getWeekday(year,month,1)+7)%7; const day=first+(n-1)*7; return day<=getDaysInMonth(year,month)?{year,month,day}:null; }
export function getDateDifference(start,end) { return Math.round((epoch(end)-epoch(start))/86400000); }
export function countInclusiveDays(start,end) { return Math.abs(getDateDifference(start,end))+1; }
export function todayInVietnam() { const parts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date()); const value=Object.fromEntries(parts.map(p=>[p.type,Number(p.value)])); return {year:value.year,month:value.month,day:value.day}; }
export const formatDate=({year,month,day})=>`ngày ${day} tháng ${month} năm ${year}`;
export const sameDate=(a,b)=>a?.year===b?.year&&a?.month===b?.month&&a?.day===b?.day;
