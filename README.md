# Async Race

**Score: 370/400** | **Deployment:** _deploy link to be added_

## How to run

1. Clone and start the [server mock](https://github.com/mikhama/async-race-api):
   ```bash
   git clone https://github.com/mikhama/async-race-api.git
   cd async-race-api && npm install && npm start
   # Server runs at http://localhost:3000
   ```

2. Start the UI:
   ```bash
   npm install
   npm run dev
   ```

## Scripts

```bash
npm run dev          # dev server
npm run build        # production build
npm run lint         # ESLint
npm run format       # Prettier write
npm run ci:format    # Prettier check
```

---

## Checklist 370/400

## UI Deployment

- [ ] Deployment Platform _(to be deployed)_

## Requirements to Commits and Repository

- [x] Commit guidelines compliance
- [x] Checklist included in README.md
- [x] Score calculation
- [ ] UI Deployment link in README.md _(to be added after deploy)_

## Basic Structure (80 points)

- [x] Two Views (10 points)
- [x] Garage View Content (30 points)
  - [x] Name of view
  - [x] Car creation and editing panel
  - [x] Race control panel
  - [x] Garage section
- [x] Winners View Content (10 points)
  - [x] Name of view ("Winners")
  - [x] Winners table
  - [x] Pagination
- [x] Persistent State (30 points)

## Garage View (90 points)

- [x] Car Creation And Editing Panel. CRUD Operations (20 points)
- [x] Color Selection (10 points)
- [x] Random Car Creation (20 points)
- [x] Car Management Buttons (10 points)
- [x] Pagination (10 points)
- [x] EXTRA POINTS (20 points)
  - [x] Empty Garage
  - [x] Empty Garage Page

## Winners View (50 points)

- [x] Display Winners (15 points)
- [x] Pagination for Winners (10 points)
- [x] Winners Table (15 points)
- [x] Sorting Functionality (10 points)

## Race (170 points)

- [x] Start Engine Animation (20 points)
- [x] Stop Engine Animation (20 points)
- [x] Responsive Animation (30 points)
- [x] Start Race Button (10 points)
- [x] Reset Race Button (15 points)
- [x] Winner Announcement (5 points)
- [x] Button States (20 points)
- [x] Actions during the race (50 points)

## Prettier and ESLint Configuration (10 points)

- [x] Prettier Setup (5 points)
- [x] ESLint Configuration (5 points)

## Overall Code Quality (100 points)

- [x] (Up to 100 points)
  - [x] Modular Design
  - [x] Function Modularization
  - [x] Code Duplication and Magic Numbers
  - [x] Readability
  - [x] Extra features (custom hook, React Portal, React Router)
