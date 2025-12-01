import React from 'react';
import GameCard from './GameCard';

function GamesList({ games }) {
  if (games.length === 0) {
    return (
      <div className="no-results">
        <h2>No Games Found</h2>
        <p>Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ color: 'white', marginBottom: '20px' }}>
        Found {games.length} game{games.length !== 1 ? 's' : ''}
      </h2>
      <div className="games-grid">
        {games.map(game => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}

export default GamesList;
