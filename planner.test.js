import test from 'node:test';
import assert from 'node:assert/strict';
import {dayKey, demoTasks, progress, selectTasks, updateTasks} from './planner.js';

test('Progress uses the whole list and handles zero tasks', () => {
  assert.deepEqual(progress([]), {total:0,done:0,percent:0});
  assert.deepEqual(progress(demoTasks()), {total:5,done:2,percent:40});
});
test('Blank titles are rejected and extra spaces are trimmed', () => {
  assert.equal(updateTasks([], {type:'add',task:{title:'  '}}).length,0);
  assert.equal(updateTasks([], {type:'add',task:{title:'  Read notes  '}})[0].title,'Read notes');
});
test('Deleting the middle task preserves its neighbours, even with repeated titles', () => {
  const tasks=['1','2','3'].map(id=>({id,title:'Read'}));
  const result=updateTasks(tasks,{type:'delete',id:'2'});
  assert.deepEqual(result.map(t=>t.id),['1','3']);
  assert.deepEqual(updateTasks(result,{type:'restore',task:tasks[1],index:1}),tasks);
});
test('Editing and toggling a task preserves its ID', () => {
  const tasks=demoTasks();
  const updated=updateTasks(tasks,{type:'edit',task:{...tasks[0],title:'New name'}});
  const result=updateTasks(updated,{type:'toggle',id:tasks[0].id});
  assert.equal(progress(result).percent,60);
  assert.equal(result[0].title,'New name');
  assert.equal(tasks[0].done,false);
});
test('Status and subject filters work together', () => {
  const tasks=demoTasks();
  assert.equal(selectTasks(tasks,'Design','Pending').length,1);
  assert.equal(selectTasks(tasks,'Design','Completed').length,0);
});
test('Undated tasks sort last without modifying list order', () => {
  const items=[{due:''},{due:'2026-12-19'},{due:'2026-12-16'}];
  assert.deepEqual(selectTasks(items,'All subjects','All tasks','Due date'),[items[2],items[1],items[0]]);
  assert.equal(items[0].due,'');
});
test('Relative dates use local calendar days across a year boundary', () => {
  assert.equal(dayKey(1,new Date(2026,11,31,23,50)),'2027-01-01');
});
