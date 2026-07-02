const statusLabels = {
  pending: 'Pending',
  'in-progress': 'In Progress',
  completed: 'Completed',
};

const priorityLabels = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

const formatDate = (dateStr) => {
  if (!dateStr) return null;
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const TaskCard = ({ task, onEdit, onDelete, onToggleComplete }) => {
  const isOverdue =
    task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';

  return (
    <div className={`task-card priority-${task.priority} ${task.status === 'completed' ? 'task-completed' : ''}`}>
      <div className="task-card-header">
        <span className={`badge badge-${task.status}`}>{statusLabels[task.status]}</span>
        <span className={`badge badge-priority-${task.priority}`}>{priorityLabels[task.priority]}</span>
      </div>

      <h3 className="task-title">{task.title}</h3>

      {task.description && <p className="task-description">{task.description}</p>}

      {task.dueDate && (
        <p className={`task-due-date ${isOverdue ? 'overdue' : ''}`}>
          Due: {formatDate(task.dueDate)} {isOverdue && '(Overdue)'}
        </p>
      )}

      <div className="task-card-actions">
        <button
          className="btn btn-sm btn-success"
          onClick={() => onToggleComplete(task._id)}
          title="Toggle complete"
        >
          {task.status === 'completed' ? 'Undo' : 'Complete'}
        </button>
        <button className="btn btn-sm btn-secondary" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-sm btn-danger" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
