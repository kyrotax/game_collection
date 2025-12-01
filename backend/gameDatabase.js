// Game Database Class - Ported from C++ code
class GameDatabase {
    constructor() {
        this.games = [];
        this.hashTable = new Map(); // For exact search
        this.nextId = 1;
        
        // Initialize with default games
        this.initializeGames();
        this.buildHashTable();
    }
    
    // Initialize default game data (25 games)
    initializeGames() {
        const defaultGames = [
            { name: "The Witcher 3", genre: "RPG", platform: "PC", rating: 9.3, year: 2015 },
            { name: "Cyberpunk 2077", genre: "RPG", platform: "PC", rating: 7.8, year: 2020 },
            { name: "Elden Ring", genre: "Action RPG", platform: "Multi", rating: 9.5, year: 2022 },
            { name: "God of War", genre: "Action", platform: "PlayStation", rating: 9.1, year: 2018 },
            { name: "Minecraft", genre: "Sandbox", platform: "Multi", rating: 9.0, year: 2011 },
            { name: "Red Dead Redemption 2", genre: "Adventure", platform: "Multi", rating: 9.7, year: 2018 },
            { name: "Grand Theft Auto V", genre: "Action", platform: "Multi", rating: 9.2, year: 2013 },
            { name: "The Last of Us", genre: "Survival", platform: "PlayStation", rating: 9.4, year: 2013 },
            { name: "Hades", genre: "Roguelike", platform: "Multi", rating: 9.0, year: 2020 },
            { name: "Hollow Knight", genre: "Metroidvania", platform: "Multi", rating: 9.2, year: 2017 },
            { name: "Stardew Valley", genre: "Simulation", platform: "Multi", rating: 8.9, year: 2016 },
            { name: "Portal 2", genre: "Puzzle", platform: "Multi", rating: 9.5, year: 2011 },
            { name: "Dark Souls III", genre: "Action RPG", platform: "Multi", rating: 8.8, year: 2016 },
            { name: "Bloodborne", genre: "Action RPG", platform: "PlayStation", rating: 9.1, year: 2015 },
            { name: "Baldur's Gate 3", genre: "RPG", platform: "Multi", rating: 9.8, year: 2023 },
            { name: "Sekiro", genre: "Action", platform: "Multi", rating: 9.4, year: 2019 },
            { name: "Zelda Breath of the Wild", genre: "Adventure", platform: "Nintendo", rating: 9.7, year: 2017 },
            { name: "Horizon Zero Dawn", genre: "Action RPG", platform: "PlayStation", rating: 8.9, year: 2017 },
            { name: "Death Stranding", genre: "Adventure", platform: "Multi", rating: 8.2, year: 2019 },
            { name: "Control", genre: "Action", platform: "Multi", rating: 8.5, year: 2019 },
            { name: "Celeste", genre: "Platformer", platform: "Multi", rating: 9.1, year: 2018 },
            { name: "Disco Elysium", genre: "RPG", platform: "PC", rating: 9.6, year: 2019 },
            { name: "Ghost of Tsushima", genre: "Action", platform: "PlayStation", rating: 9.0, year: 2020 },
            { name: "Resident Evil Village", genre: "Horror", platform: "Multi", rating: 8.7, year: 2021 },
            { name: "It Takes Two", genre: "Co-op", platform: "Multi", rating: 8.9, year: 2021 }
        ];
        
        defaultGames.forEach(game => {
            this.games.push({
                id: `G${String(this.nextId).padStart(3, '0')}`,
                name: game.name,
                genre: game.genre,
                platform: game.platform,
                rating: parseFloat(game.rating),
                year: parseInt(game.year)
            });
            this.nextId++;
        });
        
        console.log(`✅ Initialized database with ${this.games.length} games`);
    }
    
    // Build hash table for exact search
    buildHashTable() {
        this.hashTable.clear();
        this.games.forEach((game, index) => {
            const key = game.name.toLowerCase();
            this.hashTable.set(key, index);
        });
    }
    
    // Get all games
    getAllGames() {
        console.log(`📋 Fetching all games. Total count: ${this.games.length}`);
        return [...this.games];
    }
    
    // Get game by ID
    getGameById(id) {
        return this.games.find(game => game.id === id);
    }
    
    // Exact search using hash table
    searchGameExact(name) {
        const key = name.toLowerCase();
        const index = this.hashTable.get(key);
        
        if (index !== undefined) {
            return this.games[index];
        }
        return null;
    }
    
    // Partial search
    searchGamePartial(query) {
        const key = query.toLowerCase();
        return this.games.filter(game => 
            game.name.toLowerCase().includes(key)
        );
    }
    
    // Get games by category
    getGamesByCategory(type, value) {
        if (!value) {
            return this.games;
        }
        
        return this.games.filter(game => {
            switch(type) {
                case 'genre':
                    return game.genre.toLowerCase() === value.toLowerCase();
                case 'platform':
                    return game.platform.toLowerCase() === value.toLowerCase();
                case 'year':
                    return game.year == value;
                case 'rating':
                    return game.rating >= parseFloat(value);
                default:
                    return true;
            }
        });
    }
    
    // Get all unique categories
    getCategories() {
        const genres = [...new Set(this.games.map(g => g.genre))].sort();
        const platforms = [...new Set(this.games.map(g => g.platform))].sort();
        const years = [...new Set(this.games.map(g => g.year))].sort((a, b) => b - a);
        
        return {
            genres,
            platforms,
            years
        };
    }
    
    // QuickSort partition (ported from C++)
    partition(arr, low, high, sortBy, asc) {
        const pivot = arr[high];
        let i = low - 1;
        
        for (let j = low; j < high; j++) {
            let condition = false;
            
            switch(sortBy) {
                case 'name':
                    condition = asc ? 
                        (arr[j].name < pivot.name) : 
                        (arr[j].name > pivot.name);
                    break;
                case 'rating':
                    condition = asc ? 
                        (arr[j].rating < pivot.rating) : 
                        (arr[j].rating > pivot.rating);
                    break;
                case 'year':
                    condition = asc ? 
                        (arr[j].year < pivot.year) : 
                        (arr[j].year > pivot.year);
                    break;
                case 'genre':
                    condition = asc ? 
                        (arr[j].genre < pivot.genre) : 
                        (arr[j].genre > pivot.genre);
                    break;
            }
            
            if (condition) {
                i++;
                [arr[i], arr[j]] = [arr[j], arr[i]]; // Swap
            }
        }
        
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]; // Swap
        return i + 1;
    }
    
    // QuickSort recursive (ported from C++)
    quickSort(arr, low, high, sortBy, asc) {
        if (low < high) {
            const pi = this.partition(arr, low, high, sortBy, asc);
            this.quickSort(arr, low, pi - 1, sortBy, asc);
            this.quickSort(arr, pi + 1, high, sortBy, asc);
        }
    }
    
    // Sort games
    sortGames(field, descending = false) {
        const sortedGames = [...this.games];
        const asc = !descending;
        
        this.quickSort(sortedGames, 0, sortedGames.length - 1, field, asc);
        
        return sortedGames;
    }
    
    // Add new game (with validation and logging)
    addGame(gameData) {
        // Validate input
        if (!gameData.name || !gameData.genre || !gameData.platform) {
            throw new Error('Missing required fields: name, genre, or platform');
        }
        
        const rating = parseFloat(gameData.rating);
        const year = parseInt(gameData.year);
        
        if (isNaN(rating) || rating < 0 || rating > 10) {
            throw new Error('Rating must be a number between 0 and 10');
        }
        
        if (isNaN(year) || year < 1970 || year > 2030) {
            throw new Error('Year must be between 1970 and 2030');
        }
        
        const newGame = {
            id: `G${String(this.nextId).padStart(3, '0')}`,
            name: gameData.name.trim(),
            genre: gameData.genre.trim(),
            platform: gameData.platform.trim(),
            rating: rating,
            year: year
        };
        
        this.games.push(newGame);
        this.nextId++;
        this.buildHashTable(); // Rebuild hash table
        
        console.log(`✅ Added new game: ${newGame.name} (ID: ${newGame.id})`);
        console.log(`📊 Total games in database: ${this.games.length}`);
        
        return newGame;
    }
    
    // Get statistics
    getStatistics() {
        const totalGames = this.games.length;
        const totalRating = this.games.reduce((sum, game) => sum + game.rating, 0);
        const avgRating = totalRating / totalGames;
        
        const years = this.games.map(g => g.year);
        const newest = Math.max(...years);
        const oldest = Math.min(...years);
        
        const topRated = [...this.games].sort((a, b) => b.rating - a.rating).slice(0, 5);
        
        return {
            totalGames,
            avgRating: avgRating.toFixed(2),
            newestYear: newest,
            oldestYear: oldest,
            topRated
        };
    }
}

module.exports = GameDatabase;
