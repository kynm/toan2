import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chapters,lessonDetails,chapterForLesson} from '../public/modules/calendar/curriculum.js';
import {questionForms,generateQuestion} from '../public/modules/calendar/questions.js';

test('four knowledge areas cover ten lessons once, each with a takeaway and valid practice',()=>{
  assert.equal(chapters.length,4);
  assert.equal(lessonDetails.length,10);
  const lessons=chapters.flatMap(chapter=>chapter.lessons);
  assert.deepEqual([...lessons].sort((a,b)=>a-b),Array.from({length:10},(_,i)=>i));
  const known=new Set(questionForms.map(form=>form.id));
  for(let id=0;id<10;id++){
    assert(chapterForLesson(id)>=0);
    assert(lessonDetails[id].remember.length>15);
    assert(lessonDetails[id].forms.length>=2);
    for(const form of lessonDetails[id].forms){
      assert(known.has(form));
      assert(generateQuestion(form,`lesson-${id}`).correctAnswer);
    }
  }
  for(const chapter of chapters)assert(chapter.remember.length>=3);
});
