import React from 'react';

function GameCard({ game }) {
  return (
    <div className="game-card">
      <div className="game-card-header">
        <span className="game-id">{game.id}</span>
        <span className="game-rating">⭐ {game.rating}</span>
      </div>
      
      <h3 className="game-name">{game.name}</h3>
      
      <div className="game-info">
        <div className="game-info-item">
          <span className="info-label">Genre:</span>
          <span className="genre-badge">{game.genre}</span>
        </div>
        
        <div className="game-info-item">
          <span className="info-label">Platform:</span>
          <span className="platform-badge">{game.platform}</span>
        </div>
        
        <div className="game-info-item">
          <span className="info-label">Year:</span>
          <span className="info-value">{game.year}</span>
        </div>
      </div>
    </div>
  );
}

export default GameCard;
