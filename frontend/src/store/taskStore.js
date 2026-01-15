import { create } from 'zustand';
import { taskAPI } from '../services/api';

const useTaskStore = create((set, get) => ({
  // State
  tasks: [],
  loading: false,
  error: null,
  filter: 'all', // 'all', 'pending', 'completed'

  // Actions
  setFilter: (filter) => set({ filter }),

  // Fetch all tasks
  fetchTasks: async () => {
    set({ loading: true, error: null });
    try {
      const response = await taskAPI.getAllTasks();
      set({ tasks: response.data, loading: false });
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Failed to fetch tasks', 
        loading: false 
      });
    }
  },

  // Create a new task
  createTask: async (taskData) => {
    set({ loading: true, error: null });
    try {
      const response = await taskAPI.createTask(taskData);
      set((state) => ({ 
        tasks: [response.data, ...state.tasks], 
        loading: false 
      }));
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to create task';
      set({ error: errorMessage, loading: false });
      return { success: false, error: errorMessage };
    }
  },

  // Update a task
  updateTask: async (id, taskData) => {
    set({ loading: true, error: null });
    try {
      const response = await taskAPI.updateTask(id, taskData);
      set((state) => ({
        tasks: state.tasks.map((task) =>
          task._id === id ? response.data : task
        ),
        loading: false,
      }));
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update task';
      set({ error: errorMessage, loading: false });
      return { success: false, error: errorMessage };
    }
  },

  // Delete a task
  deleteTask: async (id) => {
    set({ loading: true, error: null });
    try {
      await taskAPI.deleteTask(id);
      set((state) => ({
        tasks: state.tasks.filter((task) => task._id !== id),
        loading: false,
      }));
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to delete task';
      set({ error: errorMessage, loading: false });
      return { success: false, error: errorMessage };
    }
  },

  // Toggle task status
  toggleTaskStatus: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await taskAPI.toggleTaskStatus(id);
      set((state) => ({
        tasks: state.tasks.map((task) =>
          task._id === id ? response.data : task
        ),
        loading: false,
      }));
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to toggle task status';
      set({ error: errorMessage, loading: false });
      return { success: false, error: errorMessage };
    }
  },

  // Get filtered tasks
  getFilteredTasks: () => {
    const { tasks, filter } = get();
    if (filter === 'all') return tasks;
    return tasks.filter((task) => task.status === filter);
  },

  // Get task statistics
  getStats: () => {
    const { tasks } = get();
    return {
      total: tasks.length,
      completed: tasks.filter((task) => task.status === 'completed').length,
      pending: tasks.filter((task) => task.status === 'pending').length,
    };
  },
}));

export default useTaskStore;
