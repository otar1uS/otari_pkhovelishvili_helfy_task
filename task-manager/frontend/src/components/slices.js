//main app imports
export const storageKey = "taskmanager_tasks";
export const themeKey = "taskmanager_theme";

export const priorityRank = { high: 3, medium: 2, low: 1 };

export const rankByPriority = (task) => {
  return priorityRank[task.priority] ?? 0;
};

export const dueDateTimestamp = (task) => {
  return task.dueDate
    ? new Date(task.dueDate).getTime()
    : Number.POSITIVE_INFINITY;
};

export const newestFirst = (a, b) => {
  return new Date(b.createdAt) - new Date(a.createdAt);
};

export const oldestFirst = (a, b) => {
  return new Date(a.createdAt) - new Date(b.createdAt);
};

export const urgentFirst = (a, b) => {
  return rankByPriority(b) - rankByPriority(a);
};

export const relaxedFirst = (a, b) => {
  return rankByPriority(a) - rankByPriority(b);
};

export const alphabeticalByTitle = (a, b) => {
  return a.title.localeCompare(b.title);
};

export const soonestDueDateFirst = (a, b) => {
  return dueDateTimestamp(a) - dueDateTimestamp(b);
};

export const sortComparators = {
  newest: newestFirst,
  oldest: oldestFirst,
  "priority-high": urgentFirst,
  "priority-low": relaxedFirst,
  title: alphabeticalByTitle,
  "due-date": soonestDueDateFirst,
};

export const replaceTaskInList = (taskList, updatedTask) => {
  return taskList.map((t) => (t.id === updatedTask.id ? updatedTask : t));
};

//!task form  imports
export const emptyForm = {
  headline: "",
  details: "",
  urgency: "medium",
  targetDay: "",
};

export const pullFromTask = (task) => {
  return {
    headline: task.title || "",
    details: task.description || "",
    urgency: task.priority || "medium",
    targetDay: task.dueDate || "",
  };
};

export const isInThePast = (dateString) => {
  const picked = new Date(dateString);
  const today = new Date();
  picked.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  return picked < today;
};
