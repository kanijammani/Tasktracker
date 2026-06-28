import React, { useState, useEffect, useCallback } from 'react';
import TaskForm from './components/TaskForm';
import TaskCard from './components/TaskCard';
import FilterBar from './components/FilterBar';
import Toast from './components/Toast';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  
  // Search & Filter State
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('createdAt:desc');

  // Toasts State
  const [toasts, setToasts] = useState([]);

  // Toast Helper
  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Fetch Tasks from API
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      // Build query string
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (statusFilter !== 'All') params.append('status', statusFilter);
      if (priorityFilter !== 'All') params.append('priority', priorityFilter);
      if (sortBy) params.append('sortBy', sortBy);

      const response = await fetch(`${API_BASE_URL}?${params.toString()}`);
      if (!response.ok) {
        throw new Error('Failed to fetch tasks');
      }
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error(error);
      addToast(error.message || 'Error loading tasks', 'error');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, priorityFilter, sortBy, addToast]);

  // Initial and reactive load
  useEffect(() => {
    // Debouncing search to prevent too many API requests
    const delayDebounceFn = setTimeout(() => {
      fetchTasks();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [fetchTasks]);

  // Create or Update Task
  const handleFormSubmit = async (taskData) => {
    try {
      if (editingTask) {
        // Update Task
        const response = await fetch(`${API_BASE_URL}/${editingTask._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(taskData),
        });

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.message || 'Failed to update task');
        }

        addToast('Task updated successfully!', 'success');
        setEditingTask(null);
      } else {
        // Create Task
        const response = await fetch(API_BASE_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(taskData),
        });

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.message || 'Failed to create task');
        }

        addToast('Task created successfully!', 'success');
      }
      fetchTasks();
    } catch (error) {
      console.error(error);
      addToast(error.message, 'error');
    }
  };

  // Delete Task
  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete task');
      }

      addToast('Task deleted successfully', 'success');
      // If we're editing the deleted task, cancel edit mode
      if (editingTask && editingTask._id === id) {
        setEditingTask(null);
      }
      fetchTasks();
    } catch (error) {
      console.error(error);
      addToast(error.message, 'error');
    }
  };

  // Toggle Task Completion status
  const handleToggleComplete = async (task) => {
    const updatedStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    try {
      const response = await fetch(`${API_BASE_URL}/${task._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: updatedStatus }),
      });

      if (!response.ok) {
        throw new Error('Failed to toggle task status');
      }

      addToast(
        updatedStatus === 'Completed' ? 'Task completed! 🎉' : 'Task status reverted',
        'info'
      );
      fetchTasks();
    } catch (error) {
      console.error(error);
      addToast(error.message, 'error');
    }
  };

  return (
    <div className="app-container">
      {/* Toast Notification Container */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            id={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={removeToast}
          />
        ))}
      </div>

      {/* Main Header */}
      <header className="app-header">
        <div className="app-title-container">
          <span className="app-logo">⚡</span>
          <h1 className="app-title">TaskFlow</h1>
        </div>
        <p className="app-subtitle">Sleek, MERN-powered glassmorphic task tracker</p>
      </header>

      {/* Top Status Quick Filter Buttons */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
        {['All', 'Pending', 'In Progress', 'Completed'].map((status) => (
          <button
            key={status}
            className={`btn ${statusFilter === status ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setStatusFilter(status)}
            style={{ minWidth: '140px', borderRadius: '24px' }}
          >
            {status === 'All' ? '🌐 All Tasks' : status === 'Pending' ? '⏳ Pending' : status === 'In Progress' ? '🔄 In Progress' : '✅ Completed'}
          </button>
        ))}
      </div>

      {/* Main Grid Dashboard */}
      <main className="dashboard-grid">
        {/* Left Side: Create / Edit Form */}
        <section>
          <TaskForm
            currentTask={editingTask}
            onSubmit={handleFormSubmit}
            onCancel={() => setEditingTask(null)}
          />
        </section>

        {/* Right Side: Filters & Lists */}
        <section>
          <FilterBar
            search={search}
            setSearch={setSearch}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

          {loading ? (
            <div className="spinner" />
          ) : tasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📁</div>
              <h3>No tasks found</h3>
              <p>Try resetting filters or add a new task on the left!</p>
            </div>
          ) : (
            <div className="tasks-grid">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={(t) => {
                    setEditingTask(t);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onDelete={handleDeleteTask}
                  onToggleComplete={handleToggleComplete}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
