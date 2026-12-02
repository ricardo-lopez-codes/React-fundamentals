import { useState } from 'react';

const PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export default function TodoForm({ onAddTask }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = text.trim();

    if (!trimmed) {
      setError('Task description cannot be empty.');
      return;
    }

    onAddTask(trimmed, priority);
    setText('');
    setPriority('medium');
    setError('');
  };

  const handleTextChange = (event) => {
    setText(event.target.value);
    if (error && event.target.value.trim()) {
      setError('');
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label htmlFor="new-task-input" className="sr-only">
          Add a new task
        </label>
        <input
          id="new-task-input"
          type="text"
          className={`task-input ${error ? 'task-input-error' : ''}`}
          placeholder="Add a task to your queue..."
          value={text}
          onChange={handleTextChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'task-form-error' : undefined}
        />
        <button type="submit" className="btn-primary">
          Add Task
        </button>
      </div>

      <div className="form-footer">
        <div className="priority-group" role="group" aria-label="Task priority">
          <span className="priority-caption">PRIORITY:</span>
          {PRIORITIES.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setPriority(item.value)}
              className={`priority-pill priority-pill-${item.value} ${
                priority === item.value ? 'is-selected' : ''
              }`}
              aria-pressed={priority === item.value}
            >
              {item.label}
            </button>
          ))}
        </div>

        {error && (
          <p id="task-form-error" className="form-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
