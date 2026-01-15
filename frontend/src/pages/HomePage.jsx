import React, { useState } from 'react';
import Header from '../components/Header';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import Modal from '../components/Modal';
import EditTaskForm from '../components/EditTaskForm';

const HomePage = () => {
  const [editingTask, setEditingTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  return (
    <>
      <Header />
      <div className="container">
        <TaskForm />
        <TaskList onEdit={handleEdit} />
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        {editingTask && (
          <EditTaskForm task={editingTask} onClose={handleCloseModal} />
        )}
      </Modal>
    </>
  );
};

export default HomePage;
