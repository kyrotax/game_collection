import React, { useState, useEffect } from 'react';
import gameService from '../services/gameService';

function Statistics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      setLoading(true);
      const response = await gameService.getStatistics();
      setStats(response.data);
    } catch (error) {
      console.error('Error loading statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading statistics...</div>;
  }

  if (!stats) {
    return <div className="no-results">No statistics available</div>;
  }

  return (
    <div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.totalGames}</div>
          <div className="stat-label">Total Games</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{stats.avgRating}</div>
          <div className="stat-label">Average Rating</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{stats.newestYear}</div>
          <div className="stat-label">Newest Release</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{stats.oldestYear}</div>
          <div className="stat-label">Oldest Release</div>
        </div>
      </div>

      {stats.topRated && stats.topRated.length > 0 && (
        <div style={{ background: 'rgba(255, 255, 255, 0.95)', padding: '30px', borderRadius: '15px', boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)' }}>
          <h2 style={{ marginBottom: '20px', color: '#333' }}>🏆 Top 5 Rated Games</h2>
          <div className="games-grid">
            {stats.topRated.map((game, index) => (
              <div key={game.id} className="game-card">
                <div className="game-card-header">
                  <span className="game-id">#{index + 1}</span>
                  <span className="game-rating">⭐ {game.rating}</span>
                </div>
                <h3 className="game-name">{game.name}</h3>
                <div className="game-info">
                  <div className="game-info-item">
                    <span className="info-label">Genre:</span>
                    <span className="genre-badge">{game.genre}</span>
                  </div>
                  <div className="game-info-item">
                    <span className="info-label">Year:</span>
                    <span className="info-value">{game.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Statistics;
