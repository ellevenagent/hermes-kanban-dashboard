import { useEffect, useState, useCallback } from 'react';
import { getTasks, createTask, updateTask, deleteTask, subscribeToTasks } from '../lib/api';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);

  // Load initial tasks
  useEffect(() => {
    (async () => {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (e) {
        console.error('Failed to fetch tasks', e);
      }
    })();
  }, []);

  // Subscription for realtime updates
  useEffect(() => {
    const unsubscribe = subscribeToTasks((payload) => {
      const { eventType, new: newRecord, old: oldRecord } = payload;
      setTasks((prev) => {
        switch (eventType) {
          case 'INSERT':
            return [...prev, newRecord];
          case 'UPDATE':
            return prev.map((t) => (t.id === newRecord.id ? newRecord : t));
          case 'DELETE':
            return prev.filter((t) => t.id !== oldRecord.id);
          default:
            return prev;
        }
      });
    });
    return unsubscribe;
  }, []);

  const addTask = useCallback(async (task) => {
    const newTask = await createTask(task);
    setTasks((prev) => [...prev, newTask]);
    return newTask;
  }, []);

  const editTask = useCallback(async (id, updates) => {
    const updated = await updateTask(id, updates);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    return updated;
  }, []);

  const removeTask = useCallback(async (id) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { tasks, addTask, editTask, removeTask };
};
