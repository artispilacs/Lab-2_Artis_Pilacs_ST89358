import React, { useEffect, useRef, useState, useReducer } from 'react';
import { createRoot } from 'react-dom/client';
import { Moon, Sun, CalendarDays, Check, Plus, Trash2, X, ChevronDown, ArrowDownWideNarrow, SlidersHorizontal, ListChecks, BookOpen, RotateCcw, ChartNoAxesColumn, TriangleAlert } from 'lucide-react';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/manrope';
import './style.css';
import mark from './mark.svg';
import Buddy from './Buddy';
import {subjects, dayKey, storageKey, demoTasks, progress, selectTasks, updateTasks} from './planner';

function loadPlanner() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(data?.tasks)) return data;
  } catch { /* The storage warning is shown when a save fails. */ }
  return {tasks:demoTasks(), dark:false};
}

function Picker({name, value, options, onChange, icon, compact}) {
  return <label className={'picker' + (compact ? ' compact' : '')} title={name + ': ' + value}>
    {icon}<span>{value}</span>{!compact && <ChevronDown size={16}/>}
    <select aria-label={name} value={value} onChange={event => onChange(event.target.value)}>
      {options.map(option => <option key={option}>{option}</option>)}
    </select>
  </label>;
}

function TaskForm({task, close, save}) {
  const ref = useRef(null);
  const [title, setTitle] = useState(task.title);
  const [error,setError] = useState(false);
  useEffect(() => { ref.current.showModal(); }, []);
  function submit(e) {
    e.preventDefault();
    if (!title.trim()) { setError(true); e.target.elements.title.focus(); return; }
    const fields = new FormData(e.target);
    save({...task, title:title.trim(), subject:fields.get('subject'), due:fields.get('due')});
  }
  return <dialog ref={ref} aria-labelledby="modal-heading" onCancel={close}
      onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <form onSubmit={submit}>
      <div className="line"><h2 id="modal-heading">{task.id ? 'Edit task' : 'Add task'}</h2>
        <button type="button" className="icon" aria-label="Close" onClick={close}><X size={21}/></button>
      </div>
      <label>Task name<input name="title" value={title} onChange={e => {setTitle(e.target.value); setError(false);}}
        placeholder="What do you need to do?" maxLength={120} autoFocus aria-invalid={error}/></label>
      {error && <small role="alert">Enter a task name.</small>}
      <label>Subject<select name="subject" defaultValue={task.subject}>{subjects.map(s => <option key={s}>{s}</option>)}</select></label>
      <label>Due date <span>(optional)</span><input name="due" type="date" defaultValue={task.due} max="9999-12-31"/></label>
      <div className="actions"><button type="button" className="secondary" onClick={close}>Cancel</button>
        <button className="primary">{task.id ? 'Save changes' : 'Add task'}</button></div>
    </form>
  </dialog>;
}

function DueDate({due, today, done}) {
  if (!due) return <span className="due"><CalendarDays/>No date</span>;
  const date = new Date(due + 'T12:00:00');
  const label = due === today ? 'Today' : due === dayKey(1) ? 'Tomorrow' :
    date.toLocaleDateString('en-US',{month:'short',day:'numeric',year:due.slice(0,4)!==today.slice(0,4)?'numeric':undefined});
  return <time dateTime={due} title={date.toDateString()} className={'due' + (due < today && !done ? ' late' : '')}>
    <CalendarDays/>{label}</time>;
}

function App() {
  const [initial] = useState(loadPlanner);
  const [tasks,dispatch] = useReducer(updateTasks,initial.tasks);
  const [dark,setDark] = useState(initial.dark);
  const [today,setToday] = useState(dayKey());
  const [filter,setFilter] = useState('All tasks');
  const [subject,setSubject] = useState('All subjects');
  const [sort,setSort] = useState('List order');
  const [form,setForm] = useState(null);
  const [removed,setRemoved] = useState(null);
  const [warning,setWarning] = useState(false);
  const {done,total,percent} = progress(tasks);
  const visible = selectTasks(tasks,subject,filter,sort);
  const subset = progress(selectTasks(tasks,subject,'All tasks',sort));

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try { localStorage.setItem(storageKey,JSON.stringify({tasks,dark})); setWarning(false); }
    catch { setWarning(true); }
  },[tasks,dark]);
  useEffect(() => {
    const id = setInterval(() => setToday(dayKey()),30000);
    return () => clearInterval(id);
  },[]);
  useEffect(() => {
    if (!removed) return;
    const id = setTimeout(() => setRemoved(null),6000);
    return () => clearTimeout(id);
  },[removed]);

  function reset() { setSubject('All subjects'); setFilter('All tasks'); }
  function save(task) {
    if (task.id) dispatch({type:'edit',task});
    else {
      dispatch({type:'add',task:{...task,id:crypto.randomUUID(),done:false}});
      reset(); setSort('List order');
    }
    setForm(null);
  }
  const dateLabel = new Date(today+'T12:00:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
  return <>
    <header><div className="wrap line">
      <h1><img src={mark} width="35" height="35" alt=""/>My Study Planner</h1>
      <div className="tools"><time dateTime={today}><CalendarDays size={18}/>{dateLabel}</time>
        <button className="icon theme" aria-label={dark?'Light mode':'Dark mode'} title={dark?'Light mode':'Dark mode'} onClick={()=>setDark(!dark)}>
          {dark?<Sun/>:<Moon/>}</button></div>
    </div></header>
    <main className="wrap">
      {warning && <p role="alert"><TriangleAlert size={18}/> Browser storage is unavailable. Changes may be lost on reload.</p>}
      <section className="banner" aria-label="Study progress">
        <div className="summary">
          <div className="eyebrow"><ChartNoAxesColumn size={19} strokeWidth={3}/> Your progress</div>
          <div className="headline" aria-live="polite">{done} of {total} {total === 1 ? 'task' : 'tasks'} completed</div>
          <div className="meter"><div role="progressbar" aria-label="Completion" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
            <div style={{width:percent+'%'}}></div></div><strong>{percent}%</strong></div>
        </div>
        <Buddy/>
      </section>
      <section aria-label="Task list">
        <div className="line section-title"><h2>My tasks</h2>
          <button className="primary" onClick={()=>setForm({title:'',subject:subject==='All subjects'?'General':subject,due:''})}>
            <Plus size={20} strokeWidth={2.5}/>Add task</button>
        </div>
        <div className="toolbar line">
          <div className="filters" role="group" aria-label="Task status">
            {Object.entries({'All tasks':subset.total, Pending:subset.total-subset.done,Completed:subset.done}).map(([name,n])=>
              <button key={name} aria-pressed={filter===name} onClick={()=>setFilter(name)}>{name}<span>{n}</span></button>)}
          </div>
          <div className="pickers">
            <Picker name="Filter by subject" value={subject} options={['All subjects',...subjects]} onChange={setSubject} icon={<SlidersHorizontal size={16}/>}/>
            <Picker name="Sort tasks" value={sort} options={['List order','Due date','Task name']} onChange={setSort} icon={<ArrowDownWideNarrow size={19}/>} compact/>
          </div>
        </div>
        {visible.length ? <ul>
          {visible.map(task => <li key={task.id} className={task.done?'finished':''}>
            <button type="button" role="checkbox" className="check" aria-checked={task.done} aria-label={task.title} title={task.done?'Mark as pending':'Mark as completed'}
              onClick={()=>dispatch({type:'toggle',id:task.id})}>{task.done && <Check size={15} strokeWidth={3.5}/>}</button>
            <button className="task-name" title="Edit task" onClick={()=>setForm(task)}>{task.title}</button>
            <span className={'badge tag'+subjects.indexOf(task.subject)}>{task.subject}</span>
            <DueDate due={task.due} today={today} done={task.done}/>
            <button className="icon trash" aria-label={'Delete '+task.title} title="Delete" onClick={()=>{
              setRemoved({task,index:tasks.indexOf(task)}); dispatch({type:'delete',id:task.id});
            }}><Trash2 size={18}/></button>
          </li>)}
        </ul> : <div className="empty">
          {total ? <ListChecks/>:<BookOpen/>}
          <h3>{total?'No matching tasks':'Your list is empty'}</h3>
          {total ? <button className="secondary" onClick={reset}>Show all tasks</button> : <p>Add a task to start planning your studies.</p>}
        </div>}
      </section>
    </main>
    {form && <TaskForm task={form} close={()=>setForm(null)} save={save}/>}
    {removed && <div role="status" className="toast">Task deleted<button onClick={()=>{
      dispatch({type:'restore',...removed}); setRemoved(null);
    }}><RotateCcw size={16}/>Undo</button></div>}
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
