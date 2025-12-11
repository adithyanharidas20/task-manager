import { useState } from 'react';

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description || '',
    priority: task.priority || 'medium'
  });

  const handleToggleComplete = () => {
    onUpdate(task._id, { completed: !task.completed });
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditData({
      title: task.title,
      description: task.description || '',
      priority: task.priority || 'medium'
    });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    onUpdate(task._id, editData);
    setIsEditing(false);
  };

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'low': return 'priority-low';
      default: return 'priority-medium';
    }
  };

  if (isEditing) {
    return (
      <div className="task-item editing">
        <form onSubmit={handleSaveEdit}>
          <input
            type="text"
            name="title"
            value={editData.title}
            onChange={handleChange}
            className="input"
            required
          />
          <textarea
            name="description"
            value={editData.description}
            onChange={handleChange}
            className="textarea"
            placeholder="Description (optional)"
          />
          <select
            name="priority"
            value={editData.priority}
            onChange={handleChange}
            className="select"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <div className="task-actions">
            <button type="submit" className="btn btn-sm btn-success">
              Save
            </button>
            <button
              type="button"
              onClick={handleCancelEdit}
              className="btn btn-sm btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <div className="task-header">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggleComplete}
            className="checkbox"
          />
          <h3 className="task-title">{task.title}</h3>
          <span className={`priority-badge ${getPriorityColor(task.priority)}`}>
            {task.priority}
          </span>
        </div>
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
        <div className="task-meta">
          <small>Created: {new Date(task.createdAt).toLocaleDateString()}</small>
        </div>
      </div>
      <div className="task-actions">
        <button onClick={handleEdit} className="btn btn-sm btn-info">
          Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="btn btn-sm btn-danger"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
