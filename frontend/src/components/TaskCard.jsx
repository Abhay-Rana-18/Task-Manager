import React from 'react';
import { FaEdit, FaTrash, FaCheckCircle, FaClock } from 'react-icons/fa';
import useTaskStore from '../store/taskStore';
import useToast from '../hooks/useToast';

const TaskCard = ({ task, onEdit }) => {
  const { deleteTask, toggleTaskStatus } = useTaskStore();
  const toast = useToast();

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      const result = await deleteTask(task._id);
      if (result.success) {
        toast.success('Task deleted successfully');
      } else {
        toast.error(result.error || 'Failed to delete task');
      }
    }
  };

  const handleToggleStatus = async () => {
    const result = await toggleTaskStatus(task._id);
    if (result.success) {
      const newStatus = task.status === 'completed' ? 'pending' : 'completed';
      toast.success(`Task marked as ${newStatus}`);
    } else {
      toast.error(result.error || 'Failed to update task status');
    }
  };

  return (
    <div className={`task-card ${task.status}`}>
      <div className="task-card-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={`task-status ${task.status}`}>
          {task.status === 'completed' ? <FaCheckCircle /> : <FaClock />}
          {task.status}
        </span>
      </div>
      
      <p className="task-description">{task.description}</p>
      
      <div className="task-actions">
        <button 
          className="btn-icon btn-complete" 
          onClick={handleToggleStatus}
          title={task.status === 'completed' ? 'Mark as Pending' : 'Mark as Completed'}
        >
          {task.status === 'completed' ? <FaClock /> : <FaCheckCircle />}
          {task.status === 'completed' ? 'Pending' : 'Complete'}
        </button>
        
        <button 
          className="btn-icon" 
          onClick={() => onEdit(task)}
          title="Edit Task"
        >
          <FaEdit />
          Edit
        </button>
        
        <button 
          className="btn-icon btn-delete" 
          onClick={handleDelete}
          title="Delete Task"
        >
          <FaTrash />
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
