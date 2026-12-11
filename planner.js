export const subjects = ['General', 'Mathematics', 'Web Development', 'Design', 'English', 'Physics', 'Computer Science'];
export const storageKey = 'my-study-planner.v1';

export function dayKey(offset = 0, date = new Date()) {
  const local = new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset);
  return [local.getFullYear(), String(local.getMonth()+1).padStart(2,'0'), String(local.getDate()).padStart(2,'0')].join('-');
}

export function demoTasks() {
  return [
    ['Finish React lab report', 'Web Development', 0, false],
    ['Review calculus notes', 'Mathematics', 0, false],
    ['Sketch portfolio wireframes', 'Design', 1, false],
    ['Read chapter 4', 'English', 2, true],
    ['Complete physics worksheet', 'Physics', 3, true]
  ].map(([title, subject, offset, done], id) => ({id: String(id), title, subject, due: dayKey(offset), done}));
}

export function progress(tasks) {
  const done = tasks.filter(task => task.done).length;
  return { done, total:tasks.length, percent: tasks.length ? Math.round(100 * done / tasks.length) : 0 };
}

export function selectTasks(tasks, subject, filter, sort) {
  const result = tasks.filter(t => (subject === 'All subjects' || t.subject === subject) &&
    (filter === 'All tasks' || t.done === (filter === 'Completed')));
  if (sort === 'Due date') result.sort((a,b) => (a.due || '9999-99-99').localeCompare(b.due || '9999-99-99'));
  if (sort === 'Task name') result.sort((a,b) => a.title.localeCompare(b.title,'en'));
  return result;
}

export function updateTasks(tasks, action) {
  const {type, id, task} = action;
  switch (type) {
    case 'add': return task.title.trim() ? [{...task, title:task.title.trim()}, ...tasks] : tasks;
    case 'edit': return task.title.trim() ? tasks.map(t => t.id === task.id ? {...task, title:task.title.trim()} : t) : tasks;
    case 'toggle': return tasks.map(t => t.id === id ? {...t, done:!t.done} : t);
    case 'delete': return tasks.filter(t => t.id !== id);
    case 'restore': return [...tasks.slice(0,action.index), task, ...tasks.slice(action.index)];
    default: return tasks;
  }
}
