import { create } from 'zustand';

const useToast = create((set) => ({
  toasts: [],
  
  addToast: (message, type = 'info') => {
    const id = Date.now() + Math.random();
    set((state) => ({
      toasts: [...state.toasts, { id, message, type }]
    }));
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((toast) => toast.id !== id)
      }));
    }, 3000);
    
    return id;
  },
  
  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id)
    }));
  },
  
  // Convenience methods
  success: (message) => {
    return useToast.getState().addToast(message, 'success');
  },
  
  error: (message) => {
    return useToast.getState().addToast(message, 'error');
  },
  
  warning: (message) => {
    return useToast.getState().addToast(message, 'warning');
  },
  
  info: (message) => {
    return useToast.getState().addToast(message, 'info');
  },
}));

export default useToast;
