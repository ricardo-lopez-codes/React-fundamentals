export default function Header({ totalCount, completedCount, remainingCount }) {
  const progress =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <header className="app-header">
      <div className="header-top">
        <div>
          <span className="eyebrow">WEEK 03 // REACT FUNDAMENTALS</span>
          <h1 className="app-title">
            TASK<span className="title-accent">_QUEUE</span>
          </h1>
        </div>
        <div className="progress-badge" aria-label={`Completion rate ${progress}%`}>
          <span className="progress-label">SYNC</span>
          <span className="progress-value">{progress}%</span>
        </div>
      </div>

      <div className="stats-grid" role="status" aria-live="polite">
        <div className="stat-card">
          <span className="stat-label">TOTAL</span>
          <span className="stat-value">{totalCount}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">REMAINING</span>
          <span className="stat-value stat-value-cyan">{remainingCount}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">COMPLETED</span>
          <span className="stat-value stat-value-muted">{completedCount}</span>
        </div>
      </div>

      <div className="progress-track" aria-hidden="true">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
