import React, { useState, useEffect } from 'react';
import gameService from './services/gameService';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterSort from './components/FilterSort';
import GamesList from './components/GamesList';
import AddGameForm from './components/AddGameForm';
import Statistics from './components/Statistics';

function App() {
  const [games, setGames] = useState([]);
  const [filteredGames, setFilteredGames] = useState([]);
  const [categories, setCategories] = useState({ genres: [], platforms: [], years: [] });
  const [activeTab, setActiveTab] = useState('browse');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('partial'); // 'exact' or 'partial'

  // Filter state
  const [filters, setFilters] = useState({
    genre: '',
    platform: '',
    year: ''
  });

  // Sort state
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  // Load initial data
  useEffect(() => {
    loadGames();
    loadCategories();
  }, []);

  // Apply search, filters, and sort when they change
  useEffect(() => {
    applyFiltersAndSearch();
  }, [games, searchQuery, searchType, filters, sortField, sortOrder]);

  const loadGames = async () => {
    try {
      setLoading(true);
      const response = await gameService.getAllGames();
      setGames(response.data);
      setFilteredGames(response.data);
    } catch (error) {
      showMessage('error', 'Failed to load games');
      console.error('Error loading games:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await gameService.getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const applyFiltersAndSearch = async () => {
    try {
      let results = [...games];

      // Apply search
      if (searchQuery.trim()) {
        if (searchType === 'exact') {
          const response = await gameService.searchGamesExact(searchQuery);
          results = response.data ? [response.data] : [];
        } else {
          const response = await gameService.searchGamesPartial(searchQuery);
          results = response.data;
        }
      }

      // Apply filters
      if (filters.genre) {
        results = results.filter(game => game.genre === filters.genre);
      }
      if (filters.platform) {
        results = results.filter(game => game.platform === filters.platform);
      }
      if (filters.year) {
        results = results.filter(game => game.year === parseInt(filters.year));
      }

      // Apply sort
      results = applySorting(results);

      setFilteredGames(results);
    } catch (error) {
      console.error('Error applying filters:', error);
    }
  };

  const applySorting = (gamesList) => {
    const sorted = [...gamesList];
    sorted.sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
    return sorted;
  };

  const handleAddGame = async (gameData) => {
    try {
      const response = await gameService.addGame(gameData);
      showMessage('success', `Game "${response.data.name}" added successfully!`);
      await loadGames();
      setActiveTab('browse');
    } catch (error) {
      showMessage('error', 'Failed to add game');
      console.error('Error adding game:', error);
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setFilters({ genre: '', platform: '', year: '' });
    setSortField('name');
    setSortOrder('asc');
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  return (
    <div className="App">
      <div className="container">
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />

        {message.text && (
          <div className={`${message.type}-message`}>
            {message.text}
          </div>
        )}

        {activeTab === 'browse' && (
          <>
            <SearchBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              searchType={searchType}
              setSearchType={setSearchType}
            />

            <FilterSort
              filters={filters}
              setFilters={setFilters}
              sortField={sortField}
              setSortField={setSortField}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              categories={categories}
              onClearFilters={handleClearFilters}
            />

            {loading ? (
              <div className="loading">Loading games...</div>
            ) : (
              <GamesList games={filteredGames} />
            )}
          </>
        )}

        {activeTab === 'add' && (
          <AddGameForm onAddGame={handleAddGame} />
        )}

        {activeTab === 'stats' && (
          <Statistics />
        )}
      </div>
    </div>
  );
}

export default App;
