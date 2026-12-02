import { useEffect, useRef, useState } from 'react';

function formatTimestamp(isoString) {
  try {
    const date = new Date(isoString);
    return date.toLocaleString([], {
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export default function TodoItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [editError, setEditError] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const startEditing = () => {
    setEditText(task.text);
    setEditError(false);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setEditText(task.text);
    setEditError(false);
    setIsEditing(false);
  };

  const saveEdit = () => {
    const trimmed = editText.trim();
    if (!trimmed) {
      setEditError(true);
      inputRef.current?.focus();
      return;
    }

    if (trimmed !== task.text) {
      onEdit(task.id, trimmed);
    }
    setEditError(false);
    setIsEditing(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      saveEdit();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      cancelEditing();
    }
  };

  return (
    <li
      className={`todo-item ${task.completed ? 'is-completed' : ''} ${
        task.priority === 'high' ? 'is-high-priority' : ''
      }`}
    >
      <div className="todo-main">
        <button
          type="button"
          role="checkbox"
          aria-checked={task.completed}
          aria-label={`Mark "${task.text}" as ${
            task.completed ? 'incomplete' : 'complete'
          }`}
          className={`check-btn ${task.completed ? 'is-checked' : ''}`}
          onClick={() => onToggle(task.id)}
        >
          {task.completed && (
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="check-icon"
              aria-hidden="true"
            >
              <path
                d="M3.5 8.5L6.5 11.5L12.5 4.5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>

        {isEditing ? (
          <div className="edit-wrapper">
            <label htmlFor={`edit-${task.id}`} className="sr-only">
              Edit task
            </label>
            <input
              id={`edit-${task.id}`}
              ref={inputRef}
              type="text"
              className={`edit-input ${editError ? 'edit-input-error' : ''}`}
              value={editText}
              onChange={(event) => {
                setEditText(event.target.value);
                if (editError && event.target.value.trim()) {
                  setEditError(false);
                }
              }}
              onKeyDown={handleKeyDown}
              aria-invalid={editError}
            />
            <div className="edit-actions">
              <button
                type="button"
                className="btn-inline btn-save"
                onClick={saveEdit}
              >
                Save
              </button>
              <button
                type="button"
                className="btn-inline btn-cancel"
                onClick={cancelEditing}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="todo-content">
            <span
              className="todo-text"
              onDoubleClick={startEditing}
              title="Double-click to edit"
            >
              {task.text}
            </span>
            <div className="todo-meta">
              <span className={`priority-tag priority-${task.priority}`}>
                {task.priority.toUpperCase()}
              </span>
              {task.createdAt && (
                <time className="todo-time" dateTime={task.createdAt}>
                  {formatTimestamp(task.createdAt)}
                </time>
              )}
            </div>
          </div>
        )}
      </div>

      {!isEditing && (
        <div className="item-actions">
          <button
            type="button"
            className="action-btn action-edit"
            onClick={startEditing}
            aria-label={`Edit "${task.text}"`}
          >
            Edit
          </button>
          <button
            type="button"
            className="action-btn action-delete"
            onClick={() => onDelete(task.id)}
            aria-label={`Delete "${task.text}"`}
          >
            Delete
          </button>
        </div>
      )}
    </li>
  );
}
