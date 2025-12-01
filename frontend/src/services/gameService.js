import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance with error handling
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000 // 10 second timeout
});

// Add response interceptor for error handling
api.interceptors.response.use(
    response => response,
    error => {
        console.error('API Error:', error.message);
        if (error.response) {
            console.error('Response data:', error.response.data);
            console.error('Response status:', error.response.status);
        } else if (error.request) {
            console.error('No response received. Is the backend running?');
        }
        return Promise.reject(error);
    }
);

// Game API Service
const gameService = {
    // Get all games
    getAllGames: async () => {
        try {
            console.log('Fetching all games from:', `${API_BASE_URL}/games`);
            const response = await api.get('/games');
            console.log('Games received:', response.data);
            return response.data;
        } catch (error) {
            console.error('Error fetching games:', error);
            throw error;
        }
    },

    // Get game by ID
    getGameById: async (id) => {
        const response = await api.get(`/games/${id}`);
        return response.data;
    },

    // Search games (exact)
    searchGamesExact: async (name) => {
        const response = await api.get('/games/search/exact', {
            params: { name }
        });
        return response.data;
    },

    // Search games (partial)
    searchGamesPartial: async (query) => {
        const response = await api.get('/games/search/partial', {
            params: { query }
        });
        return response.data;
    },

    // Get games by category
    getGamesByCategory: async (type, value) => {
        const response = await api.get(`/games/category/${type}`, {
            params: { value }
        });
        return response.data;
    },

    // Get categories
    getCategories: async () => {
        const response = await api.get('/categories');
        return response.data;
    },

    // Sort games
    sortGames: async (field, order = 'asc') => {
        const response = await api.get(`/games/sort/${field}`, {
            params: { order }
        });
        return response.data;
    },

    // Add new game
    addGame: async (gameData) => {
        const response = await api.post('/games', gameData);
        return response.data;
    },

    // Get statistics
    getStatistics: async () => {
        const response = await api.get('/statistics');
        return response.data;
    },
};

export default gameService;
