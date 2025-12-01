import React from 'react';

function Header({ activeTab, setActiveTab }) {
  return (
    <div className="header">
      <h1>🎮 Game Collection Database</h1>
      <p>Organize, search, and explore your favorite games</p>
      
      <div className="nav-tabs">
        <button 
          className={`nav-tab ${activeTab === 'browse' ? 'active' : ''}`}
          onClick={() => setActiveTab('browse')}
        >
          Browse Games
        </button>
        <button 
          className={`nav-tab ${activeTab === 'add' ? 'active' : ''}`}
          onClick={() => setActiveTab('add')}
        >
          Add Game
        </button>
        <button 
          className={`nav-tab ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          Statistics
        </button>
      </div>
    </div>
  );
}

export default Header;
