const BASE_URL ="https://taskmanager-backend-it9p.onrender.com"

const handleResponse = async (res) => {
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Something went wrong");
  return data;
};

export const fetchTasks = (status) => {
  const query = status ? `?status=${status}` : "";
  return fetch(`${BASE_URL}${query}`).then(handleResponse);
};

export const createTask = (title) =>
  fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  }).then(handleResponse);

export const updateTask = (id, updates) =>
  fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  }).then(handleResponse);

export const deleteTask = (id) =>
  fetch(`${BASE_URL}/${id}`, { method: "DELETE" }).then(handleResponse);
