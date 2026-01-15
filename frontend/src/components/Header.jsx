import React from 'react';
import { FaTasks, FaCheckCircle, FaClock } from 'react-icons/fa';
import useTaskStore from '../store/taskStore';

const Header = () => {
  const stats = useTaskStore((state) => state.getStats());

  return (
    <header className="header">
      <div className="header-content">
        <h1>Task Manager</h1>
        <p className="header-subtitle">Organize and manage your tasks efficiently</p>
        <div className="header-stats">
          <div className="stat-item">
            <FaTasks />
            <div>
              <div className="stat-label">Total</div>
              <div className="stat-value">{stats.total}</div>
            </div>
          </div>
          <div className="stat-item">
            <FaCheckCircle />
            <div>
              <div className="stat-label">Completed</div>
              <div className="stat-value">{stats.completed}</div>
            </div>
          </div>
          <div className="stat-item">
            <FaClock />
            <div>
              <div className="stat-label">Pending</div>
              <div className="stat-value">{stats.pending}</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
