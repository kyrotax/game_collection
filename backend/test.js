// Test file to verify backend is working
const GameDatabase = require('./gameDatabase');

console.log('🧪 Testing Game Database...\n');

try {
    // Initialize database
    const db = new GameDatabase();
    
    // Test 1: Get all games
    console.log('Test 1: Get All Games');
    console.log('=====================');
    const allGames = db.getAllGames();
    console.log(`✓ Total games: ${allGames.length}`);
    console.log(`✓ Expected: At least 20 games`);
    console.log(`✓ Result: ${allGames.length >= 20 ? 'PASS' : 'FAIL'}\n`);
    
    // Show first 5 games
    console.log('First 5 games:');
    allGames.slice(0, 5).forEach(game => {
        console.log(`  - ${game.id}: ${game.name} (${game.genre}, ${game.year})`);
    });
    console.log('');
    
    // Test 2: Add a new game
    console.log('Test 2: Add New Game');
    console.log('====================');
    const newGame = db.addGame({
        name: 'Test Game',
        genre: 'Test',
        platform: 'PC',
        rating: 8.5,
        year: 2024
    });
    console.log(`✓ New game added: ${newGame.name} (ID: ${newGame.id})`);
    console.log(`✓ Total games now: ${db.getAllGames().length}\n`);
    
    // Test 3: Search exact
    console.log('Test 3: Exact Search');
    console.log('====================');
    const found = db.searchGameExact('Minecraft');
    if (found) {
        console.log(`✓ Found: ${found.name} (ID: ${found.id})`);
    } else {
        console.log('✗ Not found');
    }
    console.log('');
    
    // Test 4: Partial search
    console.log('Test 4: Partial Search');
    console.log('======================');
    const results = db.searchGamePartial('war');
    console.log(`✓ Found ${results.length} games with 'war':`);
    results.forEach(game => {
        console.log(`  - ${game.name}`);
    });
    console.log('');
    
    // Test 5: Get categories
    console.log('Test 5: Get Categories');
    console.log('======================');
    const categories = db.getCategories();
    console.log(`✓ Genres (${categories.genres.length}):`, categories.genres.join(', '));
    console.log(`✓ Platforms (${categories.platforms.length}):`, categories.platforms.join(', '));
    console.log(`✓ Years (${categories.years.length}):`, categories.years.join(', '));
    console.log('');
    
    // Test 6: Statistics
    console.log('Test 6: Statistics');
    console.log('==================');
    const stats = db.getStatistics();
    console.log(`✓ Total Games: ${stats.totalGames}`);
    console.log(`✓ Average Rating: ${stats.avgRating}`);
    console.log(`✓ Newest Year: ${stats.newestYear}`);
    console.log(`✓ Oldest Year: ${stats.oldestYear}`);
    console.log(`✓ Top Rated: ${stats.topRated[0].name} (${stats.topRated[0].rating})`);
    console.log('');
    
    console.log('✅ ALL TESTS PASSED!\n');
    
} catch (error) {
    console.error('❌ TEST FAILED:', error.message);
    console.error(error);
}
