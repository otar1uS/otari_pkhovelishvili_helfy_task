const base_backend_url = "http://localhost:4000/api/tasks";

const fetchHelperForMethod = (method, body) => {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
};

const errorResponseHandler = async (res) => {
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || "request failed");
  }
  return res.json();
};

export const fetchTasks = async () => {
  const res = await fetch(base_backend_url);
  return await errorResponseHandler(res);
};

export const createTask = async (task) => {
  const res = await fetch(base_backend_url, fetchHelperForMethod("POST", task));
  return await errorResponseHandler(res);
};

export const updateTask = async (id, task) => {
  const res = await fetch(
    `${base_backend_url}/${id}`,
    fetchHelperForMethod("PUT", task),
  );
  return await errorResponseHandler(res);
};

export const deleteTask = async (id) => {
  const res = await fetch(`${base_backend_url}/${id}`, { method: "DELETE" });
  return await errorResponseHandler(res);
};

export const toggleTask = async (id) => {
  const res = await fetch(`${base_backend_url}/${id}/toggle`, {
    method: "PATCH",
  });
  return await errorResponseHandler(res);
};
