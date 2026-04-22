import { supabase } from './supabaseClient';

export const TASK_COLUMNS = ['Backlog', 'In Progress', 'Completed', 'Paused'];

export const getTasks = async () => {
  const { data, error } = await supabase.from('tasks').select('*');
  if (error) throw error;
  return data;
};

export const createTask = async (task) => {
  const { data, error } = await supabase.from('tasks').insert(task).single();
  if (error) throw error;
  return data;
};

export const updateTask = async (id, updates) => {
  const { data, error } = await supabase.from('tasks').update(updates).eq('id', id).single();
  if (error) throw error;
  return data;
};

export const deleteTask = async (id) => {
  const { error } = await supabase.from('tasks').delete().eq('id', id);
  if (error) throw error;
};

export const subscribeToTasks = (callback) => {
  const subscription = supabase
    .channel('public:tasks')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks' }, (payload) => {
      callback(payload);
    })
    .subscribe();
  return () => supabase.removeChannel(subscription);
};
