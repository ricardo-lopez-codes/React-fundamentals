import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import TodoForm from './components/TodoForm.jsx';
import FilterBar from './components/FilterBar.jsx';
import TodoList from './components/TodoList.jsx';

const STORAGE_KEY = 'week3_react_todo_tasks';

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      return;
    }
  }, [tasks]);

  const handleAddTask = (text, priority) => {
    const newTask = {
      id:
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      text,
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleEditTask = (id, newText) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, text: newText } : task))
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const totalCount = tasks.length;
  const completedCount = tasks.filter((task) => task.completed).length;
  const remainingCount = totalCount - completedCount;

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <div className="app-shell">
      <main className="app-container">
        <Header
          totalCount={totalCount}
          completedCount={completedCount}
          remainingCount={remainingCount}
        />
        <TodoForm onAddTask={handleAddTask} />
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          onClearCompleted={handleClearCompleted}
          completedCount={completedCount}
          counts={{
            all: totalCount,
            active: remainingCount,
            completed: completedCount,
          }}
        />
        <TodoList
          tasks={filteredTasks}
          filter={filter}
          onToggle={handleToggleTask}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
        />
      </main>
    </div>
  );
}
