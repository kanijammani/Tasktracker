import React from 'react';

const TaskCard = ({ task, onEdit, onDelete, onToggleComplete }) => {
  const isOverdue = () => {
    if (!task.dueDate || task.status === 'Completed') return false;
    return new Date(task.dueDate) < new Date().setHours(0, 0, 0, 0);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Completed':
        return 'badge-completed';
      case 'In Progress':
        return 'badge-in-progress';
      default:
        return 'badge-pending';
    }
  };

  return (
    <div className={`glass-panel task-card ${task.status}`}>
      {/* Priority Indicator Line */}
      <div className={`task-priority-indicator ${task.priority}`}></div>

      <div className="task-card-header">
        <h4 className="task-title">{task.title}</h4>
        <span className={`badge ${getStatusBadgeClass(task.status)}`}>
          {task.status}
        </span>
      </div>

      <p className="task-desc">{task.description || 'No description provided.'}</p>

      {task.tags && task.tags.length > 0 && (
        <div className="task-card-tags">
          {task.tags.map((tag) => (
            <span key={tag} className="task-tag">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="task-card-footer">
        <div className={`task-due-date ${isOverdue() ? 'overdue' : ''}`}>
          📅 {task.dueDate ? formatDate(task.dueDate) : 'No due date'}
          {isOverdue() && ' (Overdue)'}
        </div>

        <div className="task-actions">
          {/* Complete/Undo Action */}
          <button
            className="action-btn complete"
            title={task.status === 'Completed' ? 'Mark Pending' : 'Mark Completed'}
            onClick={() => onToggleComplete(task)}
          >
            {task.status === 'Completed' ? '🔄' : '✓'}
          </button>

          {/* Edit Action */}
          <button
            className="action-btn edit"
            title="Edit Task"
            onClick={() => onEdit(task)}
          >
            ✏️
          </button>

          {/* Delete Action */}
          <button
            className="action-btn delete"
            title="Delete Task"
            onClick={() => onDelete(task._id)}
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
