const Task = require('../models/Task');

// Create a new task
exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    // Validation
    if (!title || !description) {
      return res.status(400).json({ 
        success: false, 
        message: 'Title and description are required' 
      });
    }

    const task = await Task.create({ title, description });
    
    res.status(201).json({ 
      success: true, 
      message: 'Task created successfully',
      data: task 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error creating task', 
      error: error.message 
    });
  }
};

// Get all tasks
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    
    res.status(200).json({ 
      success: true, 
      count: tasks.length,
      data: tasks 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching tasks', 
      error: error.message 
    });
  }
};

// Update a task
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    // Validation
    if (!title || !description) {
      return res.status(400).json({ 
        success: false, 
        message: 'Title and description are required' 
      });
    }

    const task = await Task.findByIdAndUpdate(
      id,
      { title, description },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found' 
      });
    }

    res.status(200).json({ 
      success: true, 
      message: 'Task updated successfully',
      data: task 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error updating task', 
      error: error.message 
    });
  }
};

// Delete a task
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    
    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found' 
      });
    }

    res.status(200).json({ 
      success: true, 
      message: 'Task deleted successfully' 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error deleting task', 
      error: error.message 
    });
  }
};

// Toggle task status
exports.toggleTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    
    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found' 
      });
    }

    task.status = task.status === 'pending' ? 'completed' : 'pending';
    await task.save();

    res.status(200).json({ 
      success: true, 
      message: 'Task status updated successfully',
      data: task 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error updating task status', 
      error: error.message 
    });
  }
};
