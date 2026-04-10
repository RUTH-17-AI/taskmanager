import { useState, useEffect, useCallback } from "react";
import * as api from "../services/api";

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all"); // all | completed | incomplete

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const status = filter === "all" ? null : filter;
      const res = await api.fetchTasks(status);
      setTasks(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const addTask = async (title) => {
    const res = await api.createTask(title);
    setTasks((prev) => [res.data, ...prev]);
    return res.data;
  };

  const toggleTask = async (id, completed) => {
    const res = await api.updateTask(id, { completed: !completed });
    setTasks((prev) => prev.map((t) => (t.id === id ? res.data : t)));
  };

  const editTask = async (id, title) => {
    const res = await api.updateTask(id, { title });
    setTasks((prev) => prev.map((t) => (t.id === id ? res.data : t)));
  };

  const removeTask = async (id) => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return {
    tasks,
    loading,
    error,
    filter,
    setFilter,
    addTask,
    toggleTask,
    editTask,
    removeTask,
    reload: loadTasks,
  };
};
