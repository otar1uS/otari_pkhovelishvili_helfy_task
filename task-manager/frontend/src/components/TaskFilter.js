function TaskFilter({ current, onChange, sortBy, onSortChange }) {
  const segments = [
    { id: "all", label: "all" },
    { id: "pending", label: "open" },
    { id: "completed", label: "closed" },
  ];

  return (
    <div className="tm-toolbar">
      <div className="tm-seg">
        {segments.map((seg) => (
          <button
            key={seg.id}
            type="button"
            className={`tm-segBtn ${seg.id === current ? "tm-segBtn--on" : ""}`}
            onClick={() => {
              if (typeof onChange === "function") onChange(seg.id);
            }}
          >
            {seg.label}
          </button>
        ))}
      </div>

      <div className="tm-pickSort">
        <label htmlFor="tm-sort">sort:</label>
        <select
          id="task-sort-mode"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="sort-select"
        >
          <option value="newest">newest first</option>
          <option value="oldest">oldest first</option>
          <option value="priority-high">priority (high first)</option>
          <option value="priority-low">priority (low first)</option>
          <option value="title">title</option>
          <option value="due-date">due date</option>
        </select>
      </div>
    </div>
  );
}

export default TaskFilter;
