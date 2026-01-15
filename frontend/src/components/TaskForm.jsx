import React, { useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import useTaskStore from '../store/taskStore';
import useToast from '../hooks/useToast';

const TaskForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const createTask = useTaskStore((state) => state.createTask);
  const toast = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim() || !description.trim()) {
      toast.warning('Please fill in all fields');
      return;
    }

    if (title.length > 100) {
      toast.warning('Title cannot exceed 100 characters');
      return;
    }

    if (description.length > 500) {
      toast.warning('Description cannot exceed 500 characters');
      return;
    }

    setIsSubmitting(true);
    const result = await createTask({ title: title.trim(), description: description.trim() });
    setIsSubmitting(false);

    if (result.success) {
      setTitle('');
      setDescription('');
      toast.success('Task created successfully');
    } else {
      toast.error(result.error || 'Failed to create task');
    }
  };

  return (
    <div className="task-form">
      <h2>Create New Task</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Task Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title..."
            maxLength={100}
            disabled={isSubmitting}
          />
          <div className="char-count">{title.length}/100</div>
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Task Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description..."
            maxLength={500}
            disabled={isSubmitting}
          />
          <div className="char-count">{description.length}/500</div>
        </div>

        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          <FaPlus />
          {isSubmitting ? 'Creating...' : 'Create Task'}
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
