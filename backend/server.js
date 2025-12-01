const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const GameDatabase = require('./gameDatabase');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type']
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Initialize game database
console.log('🎮 Initializing Game Database...');
const db = new GameDatabase();
console.log('✅ Database ready!\n');

// ========== API ROUTES ==========

// Get all games
app.get('/api/games', (req, res) => {
    try {
        const games = db.getAllGames();
        console.log(`✓ Returned ${games.length} games`);
        res.json({
            success: true,
            data: games,
            count: games.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get game by ID
app.get('/api/games/:id', (req, res) => {
    try {
        const game = db.getGameById(req.params.id);
        if (game) {
            res.json({
                success: true,
                data: game
            });
        } else {
            res.status(404).json({
                success: false,
                message: 'Game not found'
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Search games (exact match)
app.get('/api/games/search/exact', (req, res) => {
    try {
        const { name } = req.query;
        if (!name) {
            return res.status(400).json({
                success: false,
                message: 'Name parameter is required'
            });
        }
        
        const game = db.searchGameExact(name);
        if (game) {
            res.json({
                success: true,
                data: game
            });
        } else {
            res.status(404).json({
                success: false,
                message: 'Game not found (exact match)'
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Search games (partial match)
app.get('/api/games/search/partial', (req, res) => {
    try {
        const { query } = req.query;
        if (!query) {
            return res.status(400).json({
                success: false,
                message: 'Query parameter is required'
            });
        }
        
        const games = db.searchGamePartial(query);
        res.json({
            success: true,
            data: games,
            count: games.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get games by category
app.get('/api/games/category/:type', (req, res) => {
    try {
        const { type } = req.params;
        const { value } = req.query;
        
        const games = db.getGamesByCategory(type, value);
        res.json({
            success: true,
            data: games,
            count: games.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get all unique values for categories
app.get('/api/categories', (req, res) => {
    try {
        const categories = db.getCategories();
        res.json({
            success: true,
            data: categories
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Sort games
app.get('/api/games/sort/:field', (req, res) => {
    try {
        const { field } = req.params;
        const { order } = req.query; // 'asc' or 'desc'
        
        const games = db.sortGames(field, order === 'desc');
        res.json({
            success: true,
            data: games,
            count: games.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Add new game
app.post('/api/games', (req, res) => {
    try {
        const { name, genre, platform, rating, year } = req.body;
        
        if (!name || !genre || !platform || !rating || !year) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }
        
        const newGame = db.addGame({ name, genre, platform, rating, year });
        res.status(201).json({
            success: true,
            message: 'Game added successfully',
            data: newGame
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get statistics
app.get('/api/statistics', (req, res) => {
    try {
        const stats = db.getStatistics();
        res.json({
            success: true,
            data: stats
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📊 Game Database initialized with ${db.getAllGames().length} games`);
});
