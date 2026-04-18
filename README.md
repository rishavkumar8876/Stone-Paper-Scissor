# 🎮 Rock-Paper-Scissors Battle Arena

A full-stack multiplayer Rock-Paper-Scissors game with a vibrant, playful design.

## 🚀 Features

### Stage 1: Core Gameplay
- ✊✋✌️ Classic Rock-Paper-Scissors mechanics
- 2-player head-to-head battles
- 6 rounds per game
- Real-time score tracking
- Round-by-round results
- Final winner determination

### Stage 2: Database Integration
- Player name registration
- MongoDB persistence for all games
- Complete round history storage
- Game history page with detailed statistics
- Expandable game cards showing all rounds

### Stage 3: Production Deployment
- Frontend: Vercel
- Backend: Render / AWS
- Database: MongoDB Atlas

## 🛠️ Tech Stack

**Frontend:**
- React 18 with Vite
- React Router for navigation
- Axios for API calls
- Custom CSS with animations

**Backend:**
- Node.js + Express
- MongoDB with Mongoose
- CORS enabled
- RESTful API

**Database:**
- MongoDB Atlas (cloud)

## 📦 Installation

### Prerequisites
- Node.js 16+ installed
- MongoDB Atlas account (or local MongoDB)
- Git

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB connection string:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/rps-game?retryWrites=true&w=majority
PORT=5000
```

5. Start the server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env`:
```env
VITE_API_URL=http://localhost:5000
```

5. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 🌐 Deployment

### Stage 3A: MongoDB Atlas Setup

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Create database user with password
4. Whitelist IP addresses (or use 0.0.0.0/0 for development)
5. Get connection string from "Connect" → "Connect your application"
6. Replace `<username>`, `<password>`, and cluster URL

### Stage 3B: Backend Deployment (Render)

1. Create account at [Render](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name:** rps-backend
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Root Directory:** `backend`
5. Add environment variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `PORT`: 5000 (or leave for auto-assignment)
6. Deploy!
7. Copy the deployed URL (e.g., `https://rps-backend.onrender.com`)

**Alternative: AWS Deployment**

Using AWS Elastic Beanstalk:
```bash
cd backend
eb init -p node.js rps-backend
eb create rps-production
eb setenv MONGODB_URI=your-mongodb-uri
eb deploy
```

### Stage 3C: Frontend Deployment (Vercel)

1. Create account at [Vercel](https://vercel.com)
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset:** Vite
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Add environment variable:
   - **Name:** `VITE_API_URL`
   - **Value:** Your Render backend URL (e.g., `https://rps-backend.onrender.com`)
6. Deploy!

**Update Backend CORS:**

After deploying frontend, update backend CORS to allow your Vercel domain:

```javascript
// backend/server.js
app.use(cors({
  origin: ['http://localhost:5173', 'https://your-app.vercel.app'],
  credentials: true
}));
```

Redeploy backend after this change.

## 🎮 How to Play

1. **Start Game:**
   - Enter names for Player 1 and Player 2
   - Click "Start Battle"

2. **Play Rounds:**
   - Each player selects Rock (✊), Paper (✋), or Scissors (✌️)
   - Both players must lock in their choice
   - Click "Fight!" to reveal choices and determine winner

3. **Game Rules:**
   - Rock beats Scissors
   - Scissors beats Paper
   - Paper beats Rock
   - Same choice = Tie

4. **Winning:**
   - Play 6 rounds
   - Player with most round wins is the champion
   - Equal wins = Tie game

5. **View History:**
   - Click "History" in navigation
   - See all past games
   - Expand games to view round-by-round details

## 📁 Project Structure

```
rps-game/
├── backend/
│   ├── models/
│   │   └── Game.js          # MongoDB schema
│   ├── server.js            # Express server & routes
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Game.jsx     # Main game component
│   │   │   ├── Game.css
│   │   │   ├── History.jsx  # History page
│   │   │   └── History.css
│   │   ├── App.jsx          # Root component with routing
│   │   ├── App.css          # Global styles
│   │   └── main.jsx
│   ├── package.json
│   └── .env.example
└── README.md
```

## 🔌 API Endpoints

### POST `/api/games`
Create a new game
```json
{
  "player1": "Alice",
  "player2": "Bob"
}
```

### POST `/api/games/:id/rounds`
Add a round to existing game
```json
{
  "player1Choice": "stone",
  "player2Choice": "paper"
}
```

### GET `/api/games/:id`
Get single game by ID

### GET `/api/games`
Get all games (sorted by newest first, limit 50)

### GET `/api/health`
Health check endpoint

## 🎨 Design Features

- **Vibrant gradient backgrounds** with animated floating effects
- **Custom Fredoka font** for playful headings
- **Smooth animations** for reveals and interactions
- **Responsive design** for mobile and desktop
- **Dark theme** with neon accents
- **Interactive hover states** and transitions

## 🐛 Troubleshooting

**CORS Error:**
- Ensure backend allows frontend origin in CORS configuration
- Check `VITE_API_URL` is set correctly

**Database Connection Failed:**
- Verify MongoDB Atlas connection string
- Check IP whitelist in Atlas
- Ensure database user has correct permissions

**Build Errors:**
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Node version (16+ required)

## 📝 License

MIT License - Feel free to use this project for learning and fun!

## 🎉 Credits

Built with ❤️ using React, Express, and MongoDB

---

**Enjoy the battles! May the best player win! 👑**
