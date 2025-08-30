const base = import.meta.env.VITE_API_URL;

export const listTasks = () => fetch(`${base}/api/tasks`).then(r => r.json());

export const createTask = (data) =>
  fetch(`${base}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(r => r.json());

export const updateStatus = (id, value) =>
  fetch(`${base}/api/tasks/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ value }),
  }).then(r => r.json());

export const removeTask = (id) =>
  fetch(`${base}/api/tasks/${id}`, { method: 'DELETE' });
