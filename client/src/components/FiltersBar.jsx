import { Search, Filter, X } from 'lucide-react';
import './FiltersBar.css';

export default function FiltersBar({
  filters,
  onFiltersChange,
  onClearFilters,
  hasActiveFilters
}) {
  const { search, severity, status } = filters;

  return (
    <div className="filters-bar">
      <div className="search-group">
        <label htmlFor="search" className="visually-hidden">Search incidents</label>
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            id="search"
            maxLength={100}
            placeholder="Search title, description, service..."
            value={search}
            onChange={(e) => onFiltersChange({ search: e.target.value })}
            className="search-input"
          />
          {search && (
            <button
              type="button"
              className="clear-search"
              onClick={() => onFiltersChange({ search: '' })}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="filter-group">
        <select
          value={severity}
          onChange={(e) => onFiltersChange({ severity: e.target.value })}
          className="filter-select"
          aria-label="Filter by severity"
        >
          <option value="">All Severities</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select
          value={status}
          onChange={(e) => onFiltersChange({ status: e.target.value })}
          className="filter-select"
          aria-label="Filter by status"
        >
          <option value="">All Statuses</option>
          <option value="Open">Open</option>
          <option value="Investigating">Investigating</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          className="clear-filters-btn"
          onClick={onClearFilters}
        >
          <Filter size={16} />
          Clear Filters
        </button>
      )}
    </div>
  );
}
