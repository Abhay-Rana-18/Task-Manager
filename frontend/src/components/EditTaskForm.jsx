import React, { useState, useEffect } from 'react';
import { FaSave } from 'react-icons/fa';
import useTaskStore from '../store/taskStore';
import useToast from '../hooks/useToast';

const EditTaskForm = ({ task, onClose }) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const updateTask = useTaskStore((state) => state.updateTask);
  const toast = useToast();

  useEffect(() => {
    setTitle(task.title);
    setDescription(task.description);
  }, [task]);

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
    const result = await updateTask(task._id, { 
      title: title.trim(), 
      description: description.trim() 
    });
    setIsSubmitting(false);

    if (result.success) {
      toast.success('Task updated successfully');
      onClose();
    } else {
      toast.error(result.error || 'Failed to update task');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="edit-title">Task Title</label>
        <input
          type="text"
          id="edit-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title..."
          maxLength={100}
          disabled={isSubmitting}
        />
        <div className="char-count">{title.length}/100</div>
      </div>
      
      <div className="form-group">
        <label htmlFor="edit-description">Task Description</label>
        <textarea
          id="edit-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter task description..."
          maxLength={500}
          disabled={isSubmitting}
        />
        <div className="char-count">{description.length}/500</div>
      </div>

      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        <FaSave />
        {isSubmitting ? 'Saving...' : 'Save Changes'}
      </button>
    </form>
  );
};

export default EditTaskForm;
