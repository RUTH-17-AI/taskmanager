export default function FilterBar({ filter, setFilter, tasks }) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;

  const filters = [
    { key: "all", label: "All" },
    { key: "incomplete", label: "Active" },
    { key: "completed", label: "Completed" },
  ];

  return (
    <div className="filter-bar">
      <div className="filter-bar__tabs">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            className={`filter-bar__tab${filter === key ? " filter-bar__tab--active" : ""}`}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <span className="filter-bar__count">
        {done}/{total} done
      </span>
    </div>
  );
}
