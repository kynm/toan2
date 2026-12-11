import {test} from 'node:test';
import assert from 'node:assert/strict';
import {getDaysInMonth,getWeekday,addDays,getDateDifference,countInclusiveDays,getCalendarGrid,todayInVietnam,isValidDate} from '../public/modules/calendar/date.js';
import {questionForms,generateQuestion,validateQuestion} from '../public/modules/calendar/questions.js';

test('Gregorian calendar handles leap years and year boundaries',()=>{
  for(const [year,expected] of [[2024,29],[2026,28],[1900,28],[2000,29]])assert.equal(getDaysInMonth(year,2),expected);
  for(const [start,end] of [
    [{year:2024,month:2,day:28},{year:2024,month:2,day:29}],
    [{year:2026,month:2,day:28},{year:2026,month:3,day:1}],
    [{year:2026,month:4,day:30},{year:2026,month:5,day:1}],
    [{year:2026,month:12,day:31},{year:2027,month:1,day:1}]
  ])assert.deepEqual(addDays(start,1),end);
  assert.equal(getWeekday(2026,12,11),4);
  assert.equal(getWeekday(2027,1,1),4);
  assert.equal(getDateDifference({year:2026,month:12,day:31},{year:2027,month:1,day:1}),1);
  assert.equal(countInclusiveDays({year:2026,month:12,day:31},{year:2027,month:1,day:1}),2);
  assert.equal(getCalendarGrid(2026,12).filter(Boolean).length,31);
  assert(isValidDate(todayInVietnam()));
});

test('every generated form yields 1000 deterministic valid questions',()=>{
  assert(questionForms.length>=45);
  for(const form of questionForms){
    for(let seed=0;seed<1000;seed++){
      const q=generateQuestion(form.id,seed);
      assert(validateQuestion(q));
      assert.deepEqual(generateQuestion(form.id,seed),q);
      assert(q.options.includes(q.correctAnswer));
      assert.equal(new Set(q.options).size,q.options.length);
      assert(q.options.length>=2);
      assert(q.difficulty<=3);
    }
  }
});
