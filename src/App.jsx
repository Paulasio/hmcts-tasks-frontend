import { useEffect, useState } from 'react';
import { listTasks, createTask, updateStatus, removeTask } from './api';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [due, setDue] = useState('');

  const load = async () => setTasks(await listTasks());
  useEffect(() => { load(); }, []);

  const onCreate = async (e) => {
    e.preventDefault();
    if (!title) return;
    await createTask({ title, description, dueDateTime: due || null });
    setTitle(''); setDescription(''); setDue('');
    await load();
  };

  return (
    <div style={{ maxWidth: 720, margin: '2rem auto', fontFamily: 'system-ui' }}>
      <h1>Tasks</h1>

      <form onSubmit={onCreate} style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <input placeholder="Description (optional)" value={description} onChange={e => setDescription(e.target.value)} />
        <input type="datetime-local" value={due} onChange={e => setDue(e.target.value)} />
        <button type="submit">Create</button>
      </form>

      <ul style={{ display: 'grid', gap: 8, padding: 0, listStyle: 'none' }}>
        {tasks.map(t => (
          <li key={t.id} style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <strong>{t.title}</strong>
              <small>{t.status}</small>
            </div>
            {t.description && <div>{t.description}</div>}
            {t.dueDateTime && <div><small>Due: {t.dueDateTime}</small></div>}
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button onClick={() => updateStatus(t.id, t.status === 'DONE' ? 'TODO' : 'DONE').then(load)}>
                Mark {t.status === 'DONE' ? 'TODO' : 'DONE'}
              </button>
              <button onClick={() => removeTask(t.id).then(load)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
