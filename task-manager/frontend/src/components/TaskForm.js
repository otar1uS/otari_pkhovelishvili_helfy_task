import { useState, useEffect } from "react";
import { pullFromTask, emptyForm, isInThePast } from "./slices";

function TaskForm({ onSubmitTask, editingTask, onCancel }) {
  const [fields, setFields] = useState(
    editingTask ? pullFromTask(editingTask) : emptyForm,
  );
  const [warning, setWarning] = useState("");

  const isEditing = !!editingTask;

  //! takes cares so when we swtich from editing one task to another the form updates accordingly
  useEffect(() => {
    setFields(editingTask ? pullFromTask(editingTask) : emptyForm);
    setWarning("");
  }, [editingTask]);

  const updateField = (name) => {
    //! i already have validation in the backend but this is just for better UX
    //! so they dont have to wait for a round trip to find out they made a typo
    return (e) => setFields((prev) => ({ ...prev, [name]: e.target.value }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!fields.headline.trim()) {
      setWarning("task needs a title");
      return;
    }

    if (fields.targetDay && isInThePast(fields.targetDay)) {
      setWarning("due date can't be in the past");
      return;
    }

    setWarning("");
    if (typeof onSubmitTask !== "function") {
      setWarning("submit handler is missing");
      return;
    }

    onSubmitTask({
      title: fields.headline.trim(),
      description: fields.details,
      priority: fields.urgency,
      dueDate: fields.targetDay || null,
    });

    if (!isEditing) setFields(emptyForm);
  };

  return (
    <form className="tm-compose" onSubmit={handleSave}>
      <h2>{isEditing ? "edit task" : "new task"}</h2>

      {warning && <p className="tm-composeWarn">{warning}</p>}

      <div className="tm-field">
        <label htmlFor="tm-headline">title</label>
        <input
          id="tm-headline"
          type="text"
          value={fields.headline}
          onChange={updateField("headline")}
          placeholder="what's the plan?"
          maxLength={100}
        />
      </div>

      <div className="tm-field">
        <label htmlFor="tm-details">notes (optional)</label>
        <textarea
          id="tm-details"
          value={fields.details}
          onChange={updateField("details")}
          placeholder="extra context"
          rows={3}
        />
      </div>

      <div className="tm-fieldPair">
        <div className="tm-field">
          <label htmlFor="tm-urgency">priority</label>
          <select
            id="tm-urgency"
            value={fields.urgency}
            onChange={updateField("urgency")}
          >
            <option value="low">low</option>
            <option value="medium">medium</option>
            <option value="high">high</option>
          </select>
        </div>

        <div className="tm-field">
          <label htmlFor="tm-targetDay">due date (optional)</label>
          <input
            id="tm-targetDay"
            type="date"
            value={fields.targetDay}
            onChange={updateField("targetDay")}
          />
        </div>
      </div>

      <div className="tm-sendRow">
        <button type="submit" className="tm-hit tm-hit--go">
          {isEditing ? "update" : "add"}
        </button>
        {isEditing && (
          <button
            type="button"
            className="tm-hit tm-hit--ghost"
            onClick={onCancel}
          >
            cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
