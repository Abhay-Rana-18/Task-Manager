import React from 'react';
import { FaInbox, FaSpinner } from 'react-icons/fa';
import useTaskStore from '../store/taskStore';
import TaskCard from './TaskCard';

const TaskList = ({ onEdit }) => {
  const { loading, filter, setFilter, getFilteredTasks } = useTaskStore();
  const filteredTasks = getFilteredTasks();

  if (loading && filteredTasks.length === 0) {
    return (
      <div className="loading">
        <FaSpinner />
        <p>Loading tasks...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="filter-buttons">
        <button
          className={`btn-filter ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Tasks
        </button>
        <button
          className={`btn-filter ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
        <button
          className={`btn-filter ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <FaInbox />
          <p>
            {filter === 'all' 
              ? 'No tasks yet. Create your first task!' 
              : `No ${filter} tasks found.`}
          </p>
        </div>
      ) : (
        <div className="task-list">
          {filteredTasks.map((task) => (
            <TaskCard key={task._id} task={task} onEdit={onEdit} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;
