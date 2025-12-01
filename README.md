# 🎮 Game Collection Web Application

A full-stack web application for managing your game collection, built with React frontend and Node.js/Express backend. Features 25 pre-loaded games with search, filter, sort, and dynamic add capabilities.

## 🚀 Quick Start

### One Command to Start Everything:

```bash
npm install
npm start
```

That's it! The app will:
1. Install all dependencies (backend + frontend)
2. Start both servers automatically
3. Open in your browser at `http://localhost:3000`

---

## ✨ Features

- 🔍 **Search**: Exact match (hash table O(1)) or partial search
- 🏷️ **Filter**: By genre, platform, or release year
- 📊 **Sort**: By name, rating, year, or genre (ascending/descending)
- ➕ **Add Games**: Dynamic form with validation
- 📈 **Statistics**: View stats and top 5 rated games
- 🎨 **Beautiful UI**: Responsive design with gradient backgrounds

---

## 📁 Project Structure

```
game-collection-app/
├── backend/              # Express API server
│   ├── server.js        # API routes
│   ├── gameDatabase.js  # Database with 25 games
│   └── package.json
├── frontend/            # React application
│   ├── src/
│   │   ├── components/  # UI components
│   │   ├── services/    # API service
│   │   └── App.js
│   └── package.json
└── package.json         # Root package (runs both)
```

---

## 🛠️ Technology Stack

**Backend**: Node.js, Express, CORS  
**Frontend**: React, Axios, CSS3  
**Algorithms**: QuickSort, Hash Table (ported from C++)

---

## 📖 Available Commands

```bash
npm install      # Install all dependencies
npm start        # Start both backend & frontend
npm run backend  # Start only backend
npm run frontend # Start only frontend
```

---

## 🌐 URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Test**: http://localhost:5000/api/games

---

## 🎮 Included Games (25)

1. The Witcher 3 - RPG - PC - ⭐ 9.3 - 2015
2. Cyberpunk 2077 - RPG - PC - ⭐ 7.8 - 2020
3. Elden Ring - Action RPG - Multi - ⭐ 9.5 - 2022
4. God of War - Action - PlayStation - ⭐ 9.1 - 2018
5. Minecraft - Sandbox - Multi - ⭐ 9.0 - 2011
6. Red Dead Redemption 2 - Adventure - Multi - ⭐ 9.7 - 2018
7. Grand Theft Auto V - Action - Multi - ⭐ 9.2 - 2013
8. The Last of Us - Survival - PlayStation - ⭐ 9.4 - 2013
9. Hades - Roguelike - Multi - ⭐ 9.0 - 2020
10. Hollow Knight - Metroidvania - Multi - ⭐ 9.2 - 2017
11. Stardew Valley - Simulation - Multi - ⭐ 8.9 - 2016
12. Portal 2 - Puzzle - Multi - ⭐ 9.5 - 2011
13. Dark Souls III - Action RPG - Multi - ⭐ 8.8 - 2016
14. Bloodborne - Action RPG - PlayStation - ⭐ 9.1 - 2015
15. Baldur's Gate 3 - RPG - Multi - ⭐ 9.8 - 2023 (Highest!)
16. Sekiro - Action - Multi - ⭐ 9.4 - 2019
17. Zelda Breath of the Wild - Adventure - Nintendo - ⭐ 9.7 - 2017
18. Horizon Zero Dawn - Action RPG - PlayStation - ⭐ 8.9 - 2017
19. Death Stranding - Adventure - Multi - ⭐ 8.2 - 2019
20. Control - Action - Multi - ⭐ 8.5 - 2019
21. Celeste - Platformer - Multi - ⭐ 9.1 - 2018
22. Disco Elysium - RPG - PC - ⭐ 9.6 - 2019
23. Ghost of Tsushima - Action - PlayStation - ⭐ 9.0 - 2020
24. Resident Evil Village - Horror - Multi - ⭐ 8.7 - 2021
25. It Takes Two - Co-op - Multi - ⭐ 8.9 - 2021

---

## ⚡ Usage Guide

### Browse & Search
1. Open http://localhost:3000
2. View all 25 games in the grid
3. Use search bar for exact or partial matching
4. Toggle between "Exact Match" and "Partial Match"

### Filter & Sort
- **Filter**: Select genre, platform, or year from dropdowns
- **Sort**: Choose field and order (ascending/descending)
- **Clear**: Reset all filters and sorting

### Add New Games
1. Click "Add Game" tab
2. Fill in all fields:
   - Name (required)
   - Genre (required)
   - Platform (required)
   - Rating: 0-10 (required)
   - Year: 1970-2030 (required)
3. Click "Add Game to Collection"
4. Game appears immediately!

### View Statistics
- Click "Statistics" tab
- See total games, average rating
- View top 5 highest-rated games

---

## 🔧 Troubleshooting

### Port Already in Use
If you see an error about port 5000 or 3000:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Dependencies Error
```bash
# Delete and reinstall
rm -rf node_modules backend/node_modules frontend/node_modules
npm install
```

### Frontend Not Loading Data
Make sure backend is running (check terminal output for "Server is running on port 5000")

---

## 📝 Notes

- **Data Persistence**: Games are stored in-memory and reset on server restart
- **Dynamic Adding**: Users can add games that persist during the session
- **Auto IDs**: New games get auto-generated IDs (G026, G027, etc.)

---

## 🚀 Future Enhancements

- [ ] Database persistence (MongoDB/PostgreSQL)
- [ ] User authentication
- [ ] Game cover images
- [ ] Reviews and ratings
- [ ] Export/Import functionality
- [ ] Delete/Edit games

---

## 📄 License

MIT License - Free to use for learning and development

---

**Made with ❤️ using React and Node.js**  
*Based on C++ Game Database with QuickSort & Hash Table algorithms*
