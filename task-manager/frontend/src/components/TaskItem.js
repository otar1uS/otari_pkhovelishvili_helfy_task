import { useState } from "react";

function TaskItem({ task, onToggleFiring, onTaskEdit, onTaskDelete }) {
  const [showConfirm, setShowConfirm] = useState(false);

  if (!task) return null;

  const done = task.completed;
  const urgMod = `tm-urg--${task.priority}`;

  let overdue = false;
  let dueText = null;

  // calcultes if the task is overdue and also formats the due date for diplay
  if (task.dueDate) {
    const d = new Date(task.dueDate);
    const today = new Date();
    d.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    dueText = d.toLocaleDateString();
    if (d < today && !done) overdue = true;
  }

  const handleDeleteClick = () => {
    if (!showConfirm) {
      setShowConfirm(true);
    } else {
      onTaskDelete(task.id);

      setShowConfirm(false);
    }
  };

  return (
    <div
      className={`tm-card ${done ? "tm-card--done" : ""} ${overdue ? "tm-card--late" : ""}`}
    >
      <div className="tm-card__top">
        <span className={`tm-urg ${urgMod}`}>{task.priority}</span>
        <span className="tm-card__stamp">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </div>

      <h3 className="tm-card__name">{task.title}</h3>

      {task.description && <p className="tm-card__note">{task.description}</p>}

      {dueText && (
        <p className={`tm-card__due ${overdue ? "tm-card__due--bad" : ""}`}>
          {overdue ? "overdue: " : "due: "}
          {dueText}
        </p>
      )}

      <div className="tm-card__hits">
        <button
          type="button"
          className={`tm-hit tm-hit--toggle ${done ? "tm-hit--on" : ""}`}
          onClick={() => onToggleFiring(task.id)}
          title={done ? "mark not done" : "mark done"}
        >
          {done ? "undo" : "mark done"}
        </button>

        <button
          type="button"
          className="tm-hit tm-hit--warn"
          onClick={() => onTaskEdit(task)}
          title="edit"
        >
          edit
        </button>

        {showConfirm ? (
          <span className="tm-delCheck">
            <span>delete?</span>
            <button
              type="button"
              className="tm-hit tm-hit--bad"
              onClick={handleDeleteClick}
            >
              yes
            </button>
            <button
              type="button"
              className="tm-hit tm-hit--ghost"
              onClick={() => setShowConfirm(false)}
            >
              no
            </button>
          </span>
        ) : (
          <button
            type="button"
            className="tm-hit tm-hit--bad"
            onClick={handleDeleteClick}
          >
            delete
          </button>
        )}
      </div>
    </div>
  );
}

export default TaskItem;
