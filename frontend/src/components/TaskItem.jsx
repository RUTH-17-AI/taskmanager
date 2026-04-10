import { useState } from "react";

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editVal, setEditVal] = useState(task.title);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleEdit = async () => {
    const trimmed = editVal.trim();
    if (!trimmed) { setError("Title cannot be empty."); return; }
    setSaving(true);
    try {
      await onEdit(task.id, trimmed);
      setEditing(false);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const cancelEdit = () => {
    setEditVal(task.title);
    setError("");
    setEditing(false);
  };

  const formattedDate = new Date(task.createdAt).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  });

  return (
    <li className={`task-item${task.completed ? " task-item--done" : ""}`}>
      <button
        className={`task-item__check${task.completed ? " task-item__check--checked" : ""}`}
        onClick={() => onToggle(task.id, task.completed)}
        aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
      >
        {task.completed && (
          <svg viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 5L4.5 8.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      <div className="task-item__body">
        {editing ? (
          <div className="task-item__edit-row">
            <input
              className="task-item__edit-input"
              value={editVal}
              onChange={(e) => { setEditVal(e.target.value); setError(""); }}
              autoFocus
              maxLength={200}
            />
            <button className="task-item__save-btn" onClick={handleEdit} disabled={saving}>
              {saving ? "…" : "Save"}
            </button>
            <button className="task-item__cancel-btn" onClick={cancelEdit}>Cancel</button>
          </div>
        ) : (
          <span className="task-item__title">{task.title}</span>
        )}
        {error && <p className="task-item__err">{error}</p>}
        <span className="task-item__date">{formattedDate}</span>
      </div>

      <div className="task-item__actions">
        {!editing && (
          <button className="task-item__edit-btn" onClick={() => setEditing(true)} aria-label="Edit task">
            <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11.5 2.5L13.5 4.5L5.5 12.5H3.5V10.5L11.5 2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
        <button className="task-item__delete-btn" onClick={() => onDelete(task.id)} aria-label="Delete task">
          <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 4h10M6 4V2.5h4V4M6.5 7v5M9.5 7v5M4 4l.8 9h6.4L12 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </li>
  );
}
