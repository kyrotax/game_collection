import React from 'react';

function FilterSort({ 
  filters, 
  setFilters, 
  sortField, 
  setSortField, 
  sortOrder, 
  setSortOrder,
  categories,
  onClearFilters 
}) {
  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  return (
    <div className="filters-section">
      <h2 style={{ marginBottom: '15px', color: '#333' }}>Filter & Sort</h2>
      <div className="filters-row">
        <div className="filter-group">
          <label>Genre</label>
          <select
            className="filter-select"
            value={filters.genre}
            onChange={(e) => handleFilterChange('genre', e.target.value)}
          >
            <option value="">All Genres</option>
            {categories.genres.map(genre => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Platform</label>
          <select
            className="filter-select"
            value={filters.platform}
            onChange={(e) => handleFilterChange('platform', e.target.value)}
          >
            <option value="">All Platforms</option>
            {categories.platforms.map(platform => (
              <option key={platform} value={platform}>{platform}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Year</label>
          <select
            className="filter-select"
            value={filters.year}
            onChange={(e) => handleFilterChange('year', e.target.value)}
          >
            <option value="">All Years</option>
            {categories.years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Sort By</label>
          <select
            className="filter-select"
            value={sortField}
            onChange={(e) => setSortField(e.target.value)}
          >
            <option value="name">Name</option>
            <option value="rating">Rating</option>
            <option value="year">Year</option>
            <option value="genre">Genre</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Order</label>
          <select
            className="filter-select"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>

        <button className="clear-btn" onClick={onClearFilters}>
          Clear All
        </button>
      </div>
    </div>
  );
}

export default FilterSort;
