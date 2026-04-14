import React, { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskFilter from "./components/TaskFilter";
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTask,
} from "./services/api";

import {
  storageKey,
  themeKey,
  newestFirst,
  sortComparators,
  replaceTaskInList,
} from "./components/slices";

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const cached = localStorage.getItem(storageKey);
      const parsed = cached ? JSON.parse(cached) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem(themeKey) === "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light",
    );
    localStorage.setItem(themeKey, darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks));
    } catch {}
  }, [tasks]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const data = await fetchTasks();
        if (!cancelled) {
          setTasks(Array.isArray(data) ? data : []);
          setErr(null);
        }
      } catch {
        if (!cancelled) {
          setErr("could not reach the server is the backend running?");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleCreate = async (taskData) => {
    try {
      const created = await createTask(taskData);
      setTasks((prev) => [...prev, created]);
    } catch (e) {
      setErr(e.message);
    }
  };

  const handleUpdate = async (taskData) => {
    try {
      const merged = { ...editingTask, ...taskData };
      const result = await updateTask(editingTask.id, merged);
      setTasks((prev) => replaceTaskInList(prev, result));
      setEditingTask(null);
    } catch (e) {
      setErr(e.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (e) {
      setErr(e.message);
    }
  };

  const handleToggle = async (id) => {
    try {
      const toggled = await toggleTask(id);
      setTasks((prev) => replaceTaskInList(prev, toggled));
    } catch (e) {
      setErr(e.message);
    }
  };

  const startEditing = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEditing = () => {
    setEditingTask(null);
  };

  let visibleTasks = tasks.slice();

  if (filter === "completed") {
    visibleTasks = visibleTasks.filter((t) => t.completed);
  } else if (filter === "pending") {
    visibleTasks = visibleTasks.filter((t) => !t.completed);
  }

  const trimmedQuery = searchQuery.trim().toLowerCase();
  if (trimmedQuery) {
    visibleTasks = visibleTasks.filter((t) => {
      const titleMatches = t.title.toLowerCase().includes(trimmedQuery);
      const descriptionMatches = (t.description || "")
        .toLowerCase()
        .includes(trimmedQuery);
      return titleMatches || descriptionMatches;
    });
  }

  const comparator = sortComparators[sortBy] ?? newestFirst;
  visibleTasks.sort(comparator);

  return (
    <div className="tm-shell">
      <header className="tm-top">
        <h1>task manager</h1>
        <button
          type="button"
          className="tm-nightFlip"
          onClick={() => setDarkMode((prev) => !prev)}
          title={darkMode ? "light theme" : "dark theme"}
        >
          {darkMode ? "light" : "dark"}
        </button>
      </header>

      <main className="tm-stack">
        <section
          className={`tm-pane tm-pane--compose ${editingTask ? "tm-pane--hot" : ""}`}
        >
          {editingTask && (
            <div className="tm-stripAlert">
              editing: <strong>{editingTask.title}</strong>
              <button
                type="button"
                className="tm-hit tm-hit--ghost tm-hit--compact"
                onClick={cancelEditing}
              >
                cancel
              </button>
            </div>
          )}
          <TaskForm
            onSubmitTask={editingTask ? handleUpdate : handleCreate}
            editingTask={editingTask}
            onCancel={cancelEditing}
          />
        </section>

        {err && <p className="tm-flashErr">{err}</p>}

        <section className="tm-pane tm-pane--board">
          <div className="tm-boardTitleRow">
            <h2>tasks ({visibleTasks.length})</h2>
            <TaskFilter
              current={filter}
              onChange={setFilter}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />
          </div>

          <div className="tm-qwrap">
            <input
              type="text"
              placeholder="search title or notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="tm-q"
            />
            {searchQuery && (
              <button
                type="button"
                className="tm-hit tm-hit--ghost tm-hit--compact tm-qClear"
                onClick={() => setSearchQuery("")}
              >
                x
              </button>
            )}
          </div>

          {loading ? (
            <p className="tm-waiting">loading</p>
          ) : (
            <TaskList
              tasks={visibleTasks}
              onToggleFiring={handleToggle}
              onTaskEdit={startEditing}
              onTaskDelete={handleDelete}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
