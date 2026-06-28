import React from 'react';

const FilterBar = ({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  sortBy,
  setSortBy
}) => {
  return (
    <div className="glass-panel controls-panel">
      {/* Search & Sort */}
      <div className="search-sort-row">
        <div className="search-wrapper">
          <input
            type="text"
            className="input-field"
            placeholder="🔍 Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div style={{ minWidth: '160px' }}>
          <select
            className="select-field"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="createdAt:desc">Newest First</option>
            <option value="createdAt:asc">Oldest First</option>
            <option value="dueDate:asc">Due Date (Asc)</option>
            <option value="dueDate:desc">Due Date (Desc)</option>
            <option value="priority:desc">Priority (High to Low)</option>
          </select>
        </div>
      </div>

      {/* Status Filters */}
      <div className="filter-row">
        <span className="filter-label">Status:</span>
        <div className="filter-chips">
          {['All', 'Pending', 'In Progress', 'Completed'].map((status) => (
            <button
              key={status}
              className={`chip ${statusFilter === status ? 'active' : ''}`}
              onClick={() => setStatusFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Priority Filters */}
      <div className="filter-row">
        <span className="filter-label">Priority:</span>
        <div className="filter-chips">
          {['All', 'Low', 'Medium', 'High'].map((priority) => (
            <button
              key={priority}
              className={`chip ${priorityFilter === priority ? 'active' : ''}`}
              onClick={() => setPriorityFilter(priority)}
            >
              {priority}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
