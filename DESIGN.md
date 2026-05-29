# DSA Quest - Design & Architecture

## Core Concept
DSA Quest is a gamified learning platform for beginner-to-intermediate Computer Engineering students. It combines the engaging elements of Duolingo, Habitica, and Solo Leveling RPG mechanics to teach Java and Data Structures & Algorithms (DSA). The user starts as a "Novice Programmer" and levels up by completing lessons, coding challenges, and maintaining streaks, aiming for the "Placement Ready" rank. The overall theme is visually appealing, premium, and Solo Leveling inspired (dark theme, auras, particle effects). Emoticons are strictly avoided in the UI.

## Tech Stack
- **Frontend:** React (Vite/Create React App), React Router, Tailwind CSS, Framer Motion, react-tsparticles, Recharts, Lucide React (for icons instead of emojis).
- **Backend:** Node.js, Express.
- **Database:** PostgreSQL (with Prisma/Sequelize or Mongoose for MongoDB if adapting). *Note: The existing backend uses Mongoose/MongoDB, so we will adapt the database schema to MongoDB for compatibility with the current setup.*
- **Authentication:** JWT.

## Folder Structure

```
dsa-quest/
├── DESIGN.md
├── package.json
├── tailwind.config.js
├── public/
│   └── index.html
├── src/
│   ├── index.js
│   ├── App.js
│   ├── index.css
│   ├── components/
│   │   ├── Layout.js
│   │   ├── Sidebar.js
│   │   ├── Topbar.js
│   │   ├── ParticleBackground.js
│   │   ├── Card.js
│   │   ├── ProgressBar.js
│   │   └── AIStudyCoach.js
│   ├── views/
│   │   ├── Dashboard.js
│   │   ├── Roadmap.js
│   │   ├── ChallengeView.js
│   │   └── PlacementMode.js
│   ├── assets/
│   ├── utils/
│   │   ├── gamification.js
│   │   └── cn.js
│   └── contexts/
│       └── AuthContext.js
└── backend/
    ├── package.json
    ├── app.js
    ├── .env
    ├── controllers/
    │   ├── userController.js
    │   └── progressController.js
    ├── models/
    │   ├── User.js
    │   ├── Progress.js
    │   └── Challenge.js
    ├── routes/
    │   ├── userRoutes.js
    │   └── progressRoutes.js
    └── middleware/
        └── authMiddleware.js
```

## Component Hierarchy
- `App`
  - `ParticleBackground`
  - `Layout`
    - `Sidebar` (Navigation)
    - `Topbar` (User Rank, Level, XP, Streak)
    - `MainContent` (Router Routes)
      - `/dashboard`: `Dashboard` (Charts, Stats, Daily Quests)
      - `/roadmap`: `Roadmap` (Java & DSA Modules, Boss Battles)
      - `/challenge/:id`: `ChallengeView` (Code Editor, Problem Statement, AI Coach)
      - `/placement`: `PlacementMode` (Readiness Score, Aptitude)

## Database Schema (MongoDB / Mongoose)

**User Model**
- `id`: ObjectId
- `username`: String
- `email`: String (Unique)
- `passwordHash`: String
- `level`: Number (Default: 1)
- `xp`: Number (Default: 0)
- `rank`: String (Default: 'Novice Programmer')
- `currentStreak`: Number (Default: 0)
- `longestStreak`: Number (Default: 0)
- `lastLoginDate`: Date
- `placementReadinessScore`: Number (0-100)
- `achievements`: Array of Strings
- `badges`: Array of Strings (Bronze, Silver, Gold, Diamond)

**Progress Model**
- `id`: ObjectId
- `userId`: ObjectId (Ref to User)
- `moduleId`: String (e.g., 'java_fundamentals', 'dsa_arrays')
- `completedTopics`: Array of Strings
- `problemsSolved`: Number
- `accuracy`: Number (Percentage)
- `timeSpent`: Number (Minutes)

## Gamification Logic & XP Formulas

**XP Rewards:**
- Complete Lesson: +50 XP
- Complete Quiz: +100 XP
- Solve Coding Problem (Easy): +150 XP
- Solve Coding Problem (Medium): +300 XP
- Solve Coding Problem (Hard/Boss): +500 XP
- Daily Login: +20 XP
- Streak Bonus: +(Streak * 10) XP (Cap at 100)
- Complete Weekly Goal: +1000 XP

**Leveling Formula:**
`XP Required for Next Level = 1000 * (Current Level ^ 1.5)`

**Ranks (Unlocked by Level):**
- Level 1-10: Novice Programmer
- Level 11-20: Java Apprentice
- Level 21-30: Algorithm Explorer
- Level 31-40: Data Structure Warrior
- Level 41-50: Coding Knight
- Level 51-60: Interview Slayer
- Level 61-80: Placement Hunter
- Level 81-100: Placement Ready

## API Routes

**Auth & User:**
- `POST /api/users/register` - Create user
- `POST /api/users/login` - Authenticate user, return JWT
- `GET /api/users/profile` - Get user stats, level, XP

**Progress & Quests:**
- `POST /api/progress/add-xp` - Add XP to user, handle level-ups
- `GET /api/progress/quests` - Get daily/weekly quests
- `POST /api/progress/quest-complete` - Mark quest complete

## Deployment Instructions
1. Build frontend: `cd dsa-quest && npm run build`
2. Configure backend environment variables (`.env`) with Database URI, JWT Secret.
3. Start backend: `cd backend && npm start`
4. Use PM2 or Docker for production management of the Node.js process.
5. Serve the static frontend build folder via a web server like Nginx or integrate it to be served by Express in production.
