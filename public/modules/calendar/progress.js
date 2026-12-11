import {skillNames} from './date.js';
const KEY='easymath-calendar-v2';
export function loadProgress() { try { const saved=JSON.parse(localStorage.getItem(KEY)||'{}'); return {lessons:saved.lessons||{},attempts:saved.attempts||[],games:saved.games||{},sound:saved.sound!==false}; } catch { return {lessons:{},attempts:[],games:{},sound:true}; } }
export function saveProgress(progress) { try { localStorage.setItem(KEY,JSON.stringify(progress)); } catch {} }
export function recordAttempt(progress,question,{correct,firstTry,hints}) { if(progress.attempts.some(a=>a.id===question.id)) return; progress.attempts.push({id:question.id,skillId:question.skillId,type:question.type,difficulty:question.difficulty,seed:question.seed,correct,firstTry,hints,at:new Date().toISOString()}); progress.attempts=progress.attempts.slice(-500); saveProgress(progress); }
export function mastery(progress) { return Object.fromEntries(Object.keys(skillNames).map(skill=>{ const answers=progress.attempts.filter(a=>a.skillId===skill).slice(-12); return [skill,answers.length?Math.round(answers.reduce((sum,a)=>sum+(a.correct?(a.firstTry?1:.65):0),0)/answers.length*100):0]; })); }
export function stars(progress) { return Object.values(progress.lessons).reduce((sum,n)=>sum+n,0)+Object.values(progress.games).reduce((sum,n)=>sum+n,0); }
