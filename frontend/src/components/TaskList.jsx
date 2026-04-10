import TaskItem from "./TaskItem";

export default function TaskList({ tasks, loading, error, onToggle, onDelete, onEdit, filter }) {
  if (loading) {
    return (
      <div className="task-list__state">
        <div className="spinner" />
        <p>Loading tasks…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="task-list__state task-list__state--error">
        <p>⚠ {error}</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    const messages = {
      all: "No tasks yet. Add one above!",
      incomplete: "No active tasks — all done!",
      completed: "No completed tasks yet.",
    };
    return (
      <div className="task-list__state task-list__state--empty">
        <p>{messages[filter] || "No tasks."}</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
