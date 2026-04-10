import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import { useTasks } from "./hooks/useTasks";
import "./App.css";

export default function App() {
  const { tasks, loading, error, filter, setFilter, addTask, toggleTask, editTask, removeTask } =
    useTasks();

  return (
    <div className="app">
      <div className="app__card">
        <header className="app__header">
          <div className="app__header-icon">✦</div>
          <h1 className="app__title">Task Manager</h1>
          <p className="app__subtitle">Stay focused, stay productive</p>
        </header>

        <TaskForm onAdd={addTask} />

        <FilterBar filter={filter} setFilter={setFilter} tasks={tasks} />

        <TaskList
          tasks={tasks}
          loading={loading}
          error={error}
          filter={filter}
          onToggle={toggleTask}
          onDelete={removeTask}
          onEdit={editTask}
        />
      </div>
    </div>
  );
}
