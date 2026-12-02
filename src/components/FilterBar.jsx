const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

export default function FilterBar({
  filter,
  onFilterChange,
  onClearCompleted,
  completedCount,
  counts,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-tabs" role="tablist" aria-label="Filter tasks">
        {FILTERS.map((item) => {
          const isActive = filter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onFilterChange(item.key)}
              className={`filter-btn ${isActive ? 'is-active' : ''}`}
            >
              <span>{item.label}</span>
              <span className="filter-count">{counts[item.key]}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="btn-clear"
        onClick={onClearCompleted}
        disabled={completedCount === 0}
      >
        Clear Completed
      </button>
    </div>
  );
}
