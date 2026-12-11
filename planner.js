// Demo assets only. The numeric references are fictional.
export const assets = ['North Lighthouse', 'East Breakwater', 'West Buoy', 'Harbour Beacon', 'South Leading Mark'];
export const ntl = ['101', '204', '312', '407', '508'];
export const storageKey = 'lvr-flote-maintenance.v1';

export function dayKey(offset = 0, date = new Date()) {
  const local = new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset);
  return [local.getFullYear(), String(local.getMonth()+1).padStart(2,'0'), String(local.getDate()).padStart(2,'0')].join('-');
}

export function demoTasks() {
  return [
    ['Inspect lantern housing', assets[0], -2, false],
    ['Check battery voltage', assets[1], 0, false],
    ['Inspect mooring chain', assets[2], 1, false],
    ['Clean solar panels', assets[3], 3, true],
    ['Verify light alignment', assets[4], 4, true]
  ].map(([title, asset, offset, done], id) => ({id: String(id), title, asset, due: dayKey(offset), done}));
}

// Adapted from LVR Flote, app/lib/schedules.ts (day, addMonths and savePlan).
// Always count from the original due date, even after a shorter month.
export function scheduleDates(due, interval = 0, count = 1) {
  const first = new Date(due + 'T00:00:00Z');
  if (!Number.isFinite(+first) || first.toISOString().slice(0,10) !== due)
    throw new Error('Choose a valid due date.');
  if (![0,1,3,6,12].includes(interval) || !Number.isInteger(count) ||
      count < 1 || count > 60 || (!interval && count !== 1))
    throw new Error('Choose a valid repeat interval and number of tasks.');
  return Array.from({length:count}, (_, index) => {
    const month = first.getUTCMonth() + index * interval;
    const target = new Date(Date.UTC(first.getUTCFullYear(), month, 1));
    const last = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth()+1, 0));
    target.setUTCDate(Math.min(first.getUTCDate(),last.getUTCDate()));
    if (target.getUTCFullYear() > 9999) throw new Error('Choose an earlier start date.');
    return target.toISOString().slice(0,10);
  });
}

export function progress(tasks) {
  const done = tasks.filter(task => task.done).length;
  return { done, total:tasks.length, percent: tasks.length ? Math.round(100 * done / tasks.length) : 0 };
}

export function selectTasks(tasks, asset, filter, sort) {
  const result = tasks.filter(t => (asset === 'All assets' || t.asset === asset) &&
    (filter === 'All tasks' || (filter === 'Overdue' ? !t.done && t.due < dayKey() : t.done === (filter === 'Completed'))));
  if (sort === 'Due date') result.sort((a,b) => (a.due || '9999-99-99').localeCompare(b.due || '9999-99-99'));
  if (sort === 'Task name') result.sort((a,b) => a.title.localeCompare(b.title,'en'));
  return result;
}

export function updateTasks(tasks, action) {
  const {type, id, task} = action;
  switch (type) {
    case 'series': return [...action.items, ...tasks];
    case 'add': return task.title.trim() ? [{...task, title:task.title.trim()}, ...tasks] : tasks;
    case 'edit': return task.title.trim() ? tasks.map(t => t.id === task.id ? {...task, title:task.title.trim()} : t) : tasks;
    case 'toggle': return tasks.map(t => t.id === id ? {...t, done:!t.done} : t);
    case 'delete': return tasks.filter(t => t.id !== id);
    case 'restore': return [...tasks.slice(0,action.index), task, ...tasks.slice(action.index)];
    default: return tasks;
  }
}
