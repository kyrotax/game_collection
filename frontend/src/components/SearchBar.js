import React from 'react';

function SearchBar({ searchQuery, setSearchQuery, searchType, setSearchType }) {
  return (
    <div className="search-section">
      <h2 style={{ marginBottom: '15px', color: '#333' }}>Search Games</h2>
      <div className="search-controls">
        <input
          type="text"
          className="search-input"
          placeholder="Search for games..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        
        <div className="search-toggle">
          <button
            className={`toggle-btn ${searchType === 'partial' ? 'active' : ''}`}
            onClick={() => setSearchType('partial')}
          >
            Partial Match
          </button>
          <button
            className={`toggle-btn ${searchType === 'exact' ? 'active' : ''}`}
            onClick={() => setSearchType('exact')}
          >
            Exact Match
          </button>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
