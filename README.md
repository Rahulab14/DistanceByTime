# 🏃 DistanceByTime

<p align="center">
  <img
    src="./assets/logo.png"
    alt="DistanceByTime Logo"
    width="150"
    style="border-radius:50%;"
  />
</p>

<p align="center">
Track Every Step • Measure Every Second
</p>

---

## 📱 Preview

### Explore Routes

![Explore Screen](./assets/image.png)

DistanceByTime helps runners discover nearby routes, track activities in real-time, analyze performance, earn achievements, and generate beautiful route posters.

---

# 🚀 Features

## 🗺 Route Discovery

Generate running routes based on:

- Distance
- Difficulty
- Elevation
- Current Location

### Route Suggestions

- 5 KM
- 10 KM
- 15 KM
- Half Marathon
- Full Marathon

Generated routes follow actual roads instead of simple radius circles.

### Smart Route Generation

DistanceByTime:

- Uses real road networks
- Avoids highways
- Prefers residential roads
- Prefers running-friendly paths
- Generates loop routes
- Returns multiple alternatives

---

## 🏃 Activity Tracking

Track your run in real-time.

### Start Run

- GPS Tracking
- Route Recording
- Distance Tracking
- Time Tracking

### Pause Run

Pause tracking temporarily.

### Resume Run

Continue tracking.

### Finish Run

Save run activity permanently.

---

## 📊 Real-Time Metrics

During every run:

- Current Distance
- Total Time
- Pace
- Average Pace
- Current Speed
- Elevation Gain

Example:

```text
Distance: 5.2 km

Time: 00:32:18

Pace: 6:12/km

Speed: 9.8 km/h
```

---

# 🎯 Achievements

Unlock badges and milestones.

### Beginner

- First Run
- First 5 KM
- First 10 KM

### Intermediate

- 50 KM Distance
- 100 KM Distance
- 500 KM Distance

### Advanced

- Half Marathon
- Marathon Finisher
- Ultra Runner

### Streaks

- 3 Day Streak
- 7 Day Streak
- 30 Day Streak

---

# 🗺 Explore Page

### Features

#### Search Locations

Search routes nearby.

#### Route Filters

- Distance
- Difficulty
- Elevation

#### Route Suggestions

View multiple generated routes.

#### Route Details

Display:

- Distance
- Elevation
- Estimated Time
- Difficulty
- Route Quality

---

# 🏆 Achievements Page

### Personal Records

- Fastest 5K
- Fastest 10K
- Fastest Half Marathon
- Longest Run

### Challenge Progress

Example:

```text
Monthly Goal

200 KM

145 / 200 KM
```

### Earned Badges

View all unlocked achievements.

---

# 📈 Activity Page

View all completed activities.

### Activity Details

Each activity contains:

- Distance
- Duration
- Pace
- Elevation
- Calories
- Route Map

### Route Replay

Replay completed runs.

### Statistics

- Weekly Distance
- Monthly Distance
- Total Distance
- Total Activities

---

# 👤 Profile Page

### User Information

- Name
- Email
- Profile Picture

### Running Summary

- Total Distance
- Total Time
- Total Activities
- Total Achievements

### Saved Routes

View saved routes.

### Generated Posters

Download route posters.

---

# 🖼 Route Poster Generator

Generate shareable posters after every run.

Includes:

- Route Shape
- Distance
- Duration
- Elevation
- Date

Example:

```text
Distance: 10 KM

Elevation: 62 M

Time: 01:02:18
```

Export:

- PNG
- JPEG

---

# 📡 GPS Tracking

DistanceByTime uses:

```javascript
navigator.geolocation.watchPosition()
```

Features:

- Live Position Tracking
- Route Recording
- Distance Calculation
- Run History

---

# 🛣 Route Generation Engine

Unlike traditional radius-based route generation:

❌ Circle Radius

```text
User
  ●

  ⭕
```

✅ Smart Route Generation

```text
User
  ●
   \
    \
     ────── Road A
            |
            |
         Road B
            |
         Return
```

### Process

1. Detect User Location
2. Find Nearby Roads
3. Filter Running-Friendly Roads
4. Generate Loop Routes
5. Calculate Route Distance
6. Return Best Routes

---

# 🔥 Route Quality Scoring

Routes are ranked using:

| Metric | Weight |
|----------|----------|
| Road Quality | High |
| Traffic Density | Medium |
| Elevation | Medium |
| Safety | High |
| Loop Completion | High |

---

# 🧰 Tech Stack

## Frontend

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS

## UI

- Shadcn UI
- Lucide React
- Framer Motion

## Maps

- React Leaflet
- OpenStreetMap

## Route Generation

- OpenRouteService
- GraphHopper

## Authentication

- Firebase Auth

## Database

- Firestore

## Storage

- Firebase Storage

## State Management

- Zustand

## Analytics

- Turf.js

## Poster Generation

- html-to-image

---

# 📂 Project Structure

```text
src
│
├── app
│   ├── page.tsx
│   ├── activity
│   ├── explore
│   ├── achievements
│   ├── profile
│   ├── run
│   └── settings
│
├── components
│   ├── ui
│   ├── map
│   ├── activity
│   ├── profile
│   └── achievements
│
├── hooks
│
├── services
│
├── store
│
├── lib
│
├── utils
│
└── types
```

---

# 🗄 Database Schema

## Users

```ts
{
  id: string
  name: string
  email: string
  image: string
  createdAt: Date
}
```

## Activities

```ts
{
  id: string
  userId: string
  distance: number
  duration: number
  pace: number
  elevation: number
  calories: number
  route: LatLng[]
  createdAt: Date
}
```

## Routes

```ts
{
  id: string
  distance: number
  difficulty: string
  elevation: number
  coordinates: LatLng[]
}
```

## Achievements

```ts
{
  id: string
  title: string
  unlockedAt: Date
}
```

---

# ⚙ Installation

Clone project:

```bash
git clone https://github.com/your-username/distancebytime.git
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

# 📦 Required Packages

```bash
npm install firebase
npm install react-leaflet leaflet
npm install @types/leaflet
npm install @turf/turf
npm install zustand
npm install html-to-image
npm install lucide-react
npm install react-icons
npm install date-fns
npm install framer-motion
```

---

# 🔮 Future Roadmap

## Version 2

- Live Runner Tracking
- Route Heatmaps
- Leaderboards
- Community Routes
- Event Management

## Version 3

- AI Route Recommendations
- AI Running Coach
- Smart Pace Analysis

## Version 4

- Garmin Integration
- Strava Integration
- Apple Health
- Google Fit

---

# ❤️ Built For Runners

DistanceByTime is designed to help runners discover routes, track progress, achieve goals, and share their running journey with the community.

---

## ⭐ Support

If you like this project:

⭐ Star the repository

🍴 Fork the repository

🚀 Contribute improvements

---

© 2026 DistanceByTime