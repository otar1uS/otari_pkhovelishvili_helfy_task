const todayDate = new Date().toISOString();
const tomorrowDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
const starterTasks = [
  {
    title: "newww",
    description: "random task",
    completed: false,
    createdAt: todayDate,
    dueDate: tomorrowDate,
    priority: "medium",
  },
  {
    title: "food",
    description: "buy food tmrw",
    completed: false,
    createdAt: todayDate,
    dueDate: tomorrowDate,
    priority: "high",
  },
  {
    title: "wake up early",
    description: "around 6am ",
    completed: false,
    dueDate: tomorrowDate,
    createdAt: todayDate,
    priority: "low",
  },
  {
    title: "workout",
    description: "mascules gorwing good",
    completed: false,
    dueDate: tomorrowDate,
    createdAt: todayDate,
    priority: "medium",
  },
];

let id = 1;
let tasks = starterTasks.map((t) => ({ ...t, id: id++ }));

const findIndexById = (taskId) => tasks.findIndex((t) => t.id === taskId);

export const getAllTasks = () => tasks;

export function createTask({ title, description, priority, dueDate }) {
  const task = {
    id: id++,
    title,
    description,
    completed: false,
    createdAt: todayDate,
    priority,
    dueDate: dueDate ?? null,
  };
  tasks.push(task);
  return task;
}



export const updateTask = (taskId, data) => {
  const i = findIndexById(taskId);
  if (i === -1) return null;
  tasks[i] = { ...tasks[i], ...data };
  return tasks[i];
};

export const deleteTask = (taskId) => {
  const i = findIndexById(taskId);
  if (i === -1) return null;
  return tasks.splice(i, 1)[0];
};

export const toggleTask = (taskId) => {
  const i = findIndexById(taskId);
  if (i === -1) return null;
  tasks[i].completed = !tasks[i].completed;
  return tasks[i];
};
