import React, { useEffect, useRef, useState, useReducer } from 'react';
import { createRoot } from 'react-dom/client';
import { Moon, Sun, CalendarDays, Check, Plus, Trash2, X, ChevronDown, ArrowDownWideNarrow, SlidersHorizontal, ListChecks, BookOpen, RotateCcw, ChartNoAxesColumn, TriangleAlert } from 'lucide-react';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/manrope';
import './style.css';
import mark from './brand';
import Coast from './Coast';
import {assets, ntl, scheduleDates, dayKey, storageKey, demoTasks, progress, selectTasks, updateTasks} from './planner';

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
  const [error,setError] = useState('');
  const [interval,setRepeat] = useState(0);
  useEffect(() => { ref.current.showModal(); }, []);
  function submit(e) {
    e.preventDefault();
    if (!title.trim()) { setError('Enter a task name.'); e.target.elements.title.focus(); return; }
    const fields = new FormData(e.target);
    try {
      const dates = scheduleDates(fields.get('due'),interval,interval ? Number(fields.get('count')) : 1);
      save({...task, title:title.trim(), asset:fields.get('asset'), due:dates[0]},dates);
    } catch (issue) {setError(issue.message)}
  }
  return <dialog ref={ref} aria-labelledby="modal-heading" onCancel={close}
      onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <form onSubmit={submit}>
      <div className="line"><h2 id="modal-heading">{task.id ? 'Edit task' : 'Add task'}</h2>
        <button type="button" className="icon" aria-label="Close" onClick={close}><X size={21}/></button>
      </div>
      <label>Task name<input name="title" value={title} onChange={e => {setTitle(e.target.value); setError('');}}
        placeholder="Describe the maintenance work" maxLength={120} autoFocus aria-invalid={!!error}/></label>
      {error && <small role="alert">{error}</small>}
      <label>Navigation asset<select name="asset" defaultValue={task.asset}>{assets.map(s => <option key={s} value={s}>{s} (NTL {ntl[assets.indexOf(s)]})</option>)}</select></label>
      <label>Due date<input name="due" type="date" required min="1900-01-01" defaultValue={task.due} max="9999-12-31"/></label>
      {!task.id && <div className="repeat">
        <label>Repeat<select name="interval" value={interval} onChange={e=>setRepeat(Number(e.target.value))}>
          {[[0,'Does not repeat'],[1,'Monthly'],[3,'Every 3 months'],[6,'Every 6 months'],[12,'Yearly']].map(([key,label])=><option key={key} value={key}>{label}</option>)}
        </select></label>
        {interval>0 && <label>Total tasks<input name="count" type="number" min="2" max="60" step="1" defaultValue="3" required/></label>}
      </div>}
      <div className="actions"><button type="button" className="secondary" onClick={close}>Cancel</button>
        <button className="primary">{task.id ? 'Save changes' : interval ? 'Add series' : 'Add task'}</button></div>
    </form>
  </dialog>;
}

function DueDate({due, today, done}) {
  if (!due) return <span className="due"><CalendarDays/>No date</span>;
  const date = new Date(due + 'T12:00:00');
  const label = due === today ? 'Today' : due === dayKey(1) ? 'Tomorrow' :
    date.toLocaleDateString('en-US',{month:'short',day:'numeric',year:due.slice(0,4)!==today.slice(0,4)?'numeric':undefined});
  return <time dateTime={due} title={date.toDateString()} className={'due' + (due < today && !done ? ' late' : '')}>
    <CalendarDays/>{due < today && !done ? 'Overdue · ' : ''}{label}</time>;
}

function App() {
  const [initial] = useState(loadPlanner);
  const [tasks,dispatch] = useReducer(updateTasks,initial.tasks);
  const [dark,setDark] = useState(initial.dark);
  const [today,setToday] = useState(dayKey());
  const [filter,setFilter] = useState('All tasks');
  const [asset,setAsset] = useState('All assets');
  const [sort,setSort] = useState('List order');
  const [form,setForm] = useState(null);
  const [removed,setRemoved] = useState(null);
  const [warning,setWarning] = useState(false);
  const {done,total,percent} = progress(tasks);
  const late = selectTasks(tasks,asset,'Overdue',sort).length;
  const visible = selectTasks(tasks,asset,filter,sort);
  const subset = progress(selectTasks(tasks,asset,'All tasks',sort));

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

  function reset() { setAsset('All assets'); setFilter('All tasks'); }
  function save(task,dates) {
    if (task.id) dispatch({type:'edit',task});
    else {
      const items = dates.map(due=>({...task,id:crypto.randomUUID(),due,done:false}));
      if (items.length === 1) dispatch({type:'add',task:items[0]});
      else dispatch({type:'series',items});
      reset(); setSort('List order');
    }
    setForm(null);
  }
  const dateLabel = new Date(today+'T12:00:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
  return <>
    <header><div className="wrap line">
      <h1><img src={mark} width="130" height="37" alt="LVR Flote"/><span>Maintenance Planner</span></h1>
      <div className="tools"><time dateTime={today}><CalendarDays size={18}/>{dateLabel}</time>
        <button className="icon theme" aria-label={dark?'Light mode':'Dark mode'} title={dark?'Light mode':'Dark mode'} onClick={()=>setDark(!dark)}>
          {dark?<Sun/>:<Moon/>}</button></div>
    </div></header>
    <main className="wrap">
      {warning && <p role="alert"><TriangleAlert size={18}/> Browser storage is unavailable. Changes may be lost on reload.</p>}
      <section className="banner" aria-label="Maintenance progress">
        <div className="summary">
          <div className="eyebrow"><ChartNoAxesColumn size={19} strokeWidth={3}/> Maintenance overview</div>
          <div className="headline" aria-live="polite">{done} of {total} {total === 1 ? 'task' : 'tasks'} completed</div>
          <div className="meter"><div role="progressbar" aria-label="Completion" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
            <div style={{width:percent+'%'}}></div></div><strong>{percent}%</strong></div>
        </div>
        <Coast/>
      </section>
      <section aria-label="Task list">
        <div className="line section-title"><h2>Maintenance tasks</h2>
          <button className="primary" onClick={()=>setForm({title:'',asset:asset==='All assets'?assets[0]:asset,due:today})}>
            <Plus size={20} strokeWidth={2.5}/>Add task</button>
        </div>
        <div className="toolbar line">
          <div className="filters" role="group" aria-label="Task status">
            {Object.entries({'All tasks':subset.total, Pending:subset.total-subset.done,Overdue:late,Completed:subset.done}).map(([name,n])=>
              <button key={name} aria-pressed={filter===name} onClick={()=>setFilter(name)}>{name}<span>{n}</span></button>)}
          </div>
          <div className="pickers">
            <Picker name="Filter by asset" value={asset} options={['All assets',...assets]} onChange={setAsset} icon={<SlidersHorizontal size={16}/>}/>
            <Picker name="Sort tasks" value={sort} options={['List order','Due date','Task name']} onChange={setSort} icon={<ArrowDownWideNarrow size={19}/>} compact/>
          </div>
        </div>
        {visible.length ? <ul>
          {visible.map(task => <li key={task.id} className={task.done?'finished':''}>
            <button type="button" role="checkbox" className="check" aria-checked={task.done} aria-label={task.title} title={task.done?'Mark as pending':'Mark as completed'}
              onClick={()=>dispatch({type:'toggle',id:task.id})}>{task.done && <Check size={15} strokeWidth={3.5}/>}</button>
            <button className="task-name" title="Edit task" onClick={()=>setForm(task)}>{task.title}</button>
            <span className="badge"><span>{task.asset}</span><small>NTL {ntl[assets.indexOf(task.asset)]}</small></span>
            <DueDate due={task.due} today={today} done={task.done}/>
            <button className="icon trash" aria-label={'Delete '+task.title} title="Delete" onClick={()=>{
              setRemoved({task,index:tasks.indexOf(task)}); dispatch({type:'delete',id:task.id});
            }}><Trash2 size={18}/></button>
          </li>)}
        </ul> : <div className="empty">
          {total ? <ListChecks/>:<BookOpen/>}
          <h3>{total?'No matching tasks':'Your list is empty'}</h3>
          {total ? <button className="secondary" onClick={reset}>Show all tasks</button> : <p>Add a task to start planning maintenance.</p>}
        </div>}
      </section>
      <footer>Demonstration data only. Changes are saved in this browser.</footer>
    </main>
    {form && <TaskForm task={form} close={()=>setForm(null)} save={save}/>}
    {removed && <div role="status" className="toast">Task deleted<button onClick={()=>{
      dispatch({type:'restore',...removed}); setRemoved(null);
    }}><RotateCcw size={16}/>Undo</button></div>}
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
