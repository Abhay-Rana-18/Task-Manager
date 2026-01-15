import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ToastContainer from './components/Toast';
import useTaskStore from './store/taskStore';

function App() {
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTasks = async () => {
      await fetchTasks();
      setIsLoading(false);
    };
    loadTasks();
  }, [fetchTasks]);

  if (isLoading) {
    return (
      <div className="app">
        <div className="loading" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>Loading Task Manager...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <ToastContainer />
      </div>
    </Router>
  );
}

export default App;
