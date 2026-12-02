import TodoItem from './TodoItem.jsx';

const EMPTY_MESSAGES = {
  all: {
    code: 'QUEUE_EMPTY',
    text: 'No tasks yet. Add your first task above to get started.',
  },
  active: {
    code: 'ALL_CLEAR',
    text: 'No active tasks remaining. Everything is caught up.',
  },
  completed: {
    code: 'NO_ARCHIVE',
    text: 'No completed tasks yet. Check off a task to see it here.',
  },
};

export default function TodoList({
  tasks,
  filter,
  onToggle,
  onEdit,
  onDelete,
}) {
  if (tasks.length === 0) {
    const emptyState = EMPTY_MESSAGES[filter] || EMPTY_MESSAGES.all;
    return (
      <section className="empty-state" aria-live="polite">
        <span className="empty-code">[{emptyState.code}]</span>
        <p className="empty-text">{emptyState.text}</p>
      </section>
    );
  }

  return (
    <ul className="todo-list" aria-label="Task list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
