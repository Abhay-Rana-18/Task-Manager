// API Base URL
const API_URL = 'http://localhost:5000/api';

// DOM Elements
const taskForm = document.getElementById('taskForm');
const taskTitle = document.getElementById('taskTitle');
const taskDescription = document.getElementById('taskDescription');
const tasksList = document.getElementById('tasksList');
const emptyState = document.getElementById('emptyState');
const taskCount = document.getElementById('taskCount');
const editModal = document.getElementById('editModal');
const editTaskForm = document.getElementById('editTaskForm');
const editTaskId = document.getElementById('editTaskId');
const editTaskTitle = document.getElementById('editTaskTitle');
const editTaskDescription = document.getElementById('editTaskDescription');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    taskForm.addEventListener('submit', handleCreateTask);
    editTaskForm.addEventListener('submit', handleUpdateTask);
}

// Load all tasks
async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`);
        const result = await response.json();

        if (result.success) {
            displayTasks(result.data);
            updateTaskCount(result.count);
        } else {
            showError('Failed to load tasks');
        }
    } catch (error) {
        console.error('Error loading tasks:', error);
        showError('Unable to connect to server. Please ensure the server is running.');
    }
}

// Display tasks
function displayTasks(tasks) {
    if (tasks.length === 0) {
        tasksList.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    tasksList.innerHTML = tasks.map(task => createTaskCard(task)).join('');
}

// Create task card HTML
function createTaskCard(task) {
    const date = new Date(task.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    return `
        <div class="task-card ${task.status}" data-id="${task._id}">
            <div class="task-header">
                <div style="flex: 1;">
                    <h3 class="task-title">${escapeHtml(task.title)}</h3>
                    <span class="task-status ${task.status}">${task.status}</span>
                </div>
            </div>
            <p class="task-description">${escapeHtml(task.description)}</p>
            <div class="task-meta">
                <span class="task-date">📅 ${date}</span>
                <div class="task-actions">
                    <button class="btn btn-small ${task.status === 'pending' ? 'btn-success' : 'btn-warning'}" 
                            onclick="toggleTaskStatus('${task._id}', '${task.status}')">
                        ${task.status === 'pending' ? '✓ Complete' : '↻ Pending'}
                    </button>
                    <button class="btn btn-small btn-primary" onclick="openEditModal('${task._id}')">
                        ✎ Edit
                    </button>
                    <button class="btn btn-small btn-danger" onclick="deleteTask('${task._id}')">
                        🗑 Delete
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Create new task
async function handleCreateTask(e) {
    e.preventDefault();

    const title = taskTitle.value.trim();
    const description = taskDescription.value.trim();

    // Validation
    if (!title || !description) {
        showError('Please fill in all fields');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, description })
        });

        const result = await response.json();

        if (result.success) {
            showSuccess('Task created successfully!');
            taskForm.reset();
            loadTasks();
        } else {
            showError(result.message || 'Failed to create task');
        }
    } catch (error) {
        console.error('Error creating task:', error);
        showError('Unable to create task. Please try again.');
    }
}

// Open edit modal
function openEditModal(taskId) {
    const taskCard = document.querySelector(`[data-id="${taskId}"]`);
    const title = taskCard.querySelector('.task-title').textContent;
    const description = taskCard.querySelector('.task-description').textContent;

    editTaskId.value = taskId;
    editTaskTitle.value = title;
    editTaskDescription.value = description;

    editModal.classList.add('active');
}

// Close edit modal
function closeEditModal() {
    editModal.classList.remove('active');
    editTaskForm.reset();
}

// Update task
async function handleUpdateTask(e) {
    e.preventDefault();

    const id = editTaskId.value;
    const title = editTaskTitle.value.trim();
    const description = editTaskDescription.value.trim();

    if (!title || !description) {
        showError('Please fill in all fields');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, description })
        });

        const result = await response.json();

        if (result.success) {
            showSuccess('Task updated successfully!');
            closeEditModal();
            loadTasks();
        } else {
            showError(result.message || 'Failed to update task');
        }
    } catch (error) {
        console.error('Error updating task:', error);
        showError('Unable to update task. Please try again.');
    }
}

// Toggle task status
async function toggleTaskStatus(taskId, currentStatus) {
    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}/status`, {
            method: 'PATCH'
        });

        const result = await response.json();

        if (result.success) {
            const newStatus = currentStatus === 'pending' ? 'completed' : 'pending';
            showSuccess(`Task marked as ${newStatus}!`);
            loadTasks();
        } else {
            showError(result.message || 'Failed to update task status');
        }
    } catch (error) {
        console.error('Error toggling task status:', error);
        showError('Unable to update task status. Please try again.');
    }
}

// Delete task
async function deleteTask(taskId) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.success) {
            showSuccess('Task deleted successfully!');
            loadTasks();
        } else {
            showError(result.message || 'Failed to delete task');
        }
    } catch (error) {
        console.error('Error deleting task:', error);
        showError('Unable to delete task. Please try again.');
    }
}

// Update task count
function updateTaskCount(count) {
    taskCount.textContent = `${count} ${count === 1 ? 'task' : 'tasks'}`;
}

// Show success message
function showSuccess(message) {
    alert('✅ ' + message);
}

// Show error message
function showError(message) {
    alert('❌ ' + message);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Close modal when clicking outside
editModal.addEventListener('click', (e) => {
    if (e.target === editModal) {
        closeEditModal();
    }
});
