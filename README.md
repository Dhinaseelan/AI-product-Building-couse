# AI Project Builder Course

This folder contains the practice projects built during the AI Project Builder course. Each project is kept in its own folder so you can open, run, and improve one project at a time.

## What Is Inside

| Folder | Project | Main Practice |
| --- | --- | --- |
| `day-1-pulse-board/daily-pulse-board` | Daily Pulse Board | React basics, JSX, components, state, click events |
| `day-2-playlist-duel` | Playlist Duel | Arrays, `map`, reusable cards, voting UI |
| `day-3-workshop-rsvp-ticket` | Workshop RSVP + Ticket Preview | Forms, controlled inputs, validation, submit handling |
| `day-4-5-movie-night-planner` | Movie Night Planner | Components, search, filters, shortlist/favorites |
| `day-6-7-reading-queue` | Reading Queue | Add, edit, delete, toggle status, derived counts |
| `day-8-weekend-budget-splitter` | Weekend Budget Splitter | Number inputs, totals, validation, helper functions |
| `day-9-10-recipe-box` | Recipe Box | Larger component tree, filters, favorites, localStorage |
| `day-11-15-city-weekend-planner` | City Weekend Planner | Local data, multi-filter UI, notes, sorting, summaries |
| `day-16-20-rental-scout` | Rental Scout | React Router, pages, detail page, saved listings, forms |
| `week-5-rental-scout` | Rental Scout API | Express API, routes, JSON data, frontend/backend connection |
| `week-7-rental-scout-withauth` | Rental Scout With Auth | Login/auth ideas, protected UI, user-focused features |

## Tech Used

- React
- Vite
- JavaScript
- JSX
- CSS
- React Router in later projects
- Express.js in backend projects

## How To Run A Project

Open a terminal in this main folder, then go into the project you want to run.

Example:

```bash
cd day-11-15-city-weekend-planner
npm install
npm run dev
```

Then open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Common Commands

Run the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Check code style:

```bash
npm run lint
```

Preview the production build:

```bash
npm run preview
```

## Backend Project Note

The `week-5-rental-scout` project includes an Express backend.

Run the frontend:

```bash
npm run dev
```

Run the backend server in another terminal:

```bash
npm run server
```

Or, if you want auto-restart while editing the backend:

```bash
npm run server:dev
```

## Suggested Learning Order

1. Start with `day-1-pulse-board/daily-pulse-board`.
2. Move through each `day-*` folder in order.
3. Use `day-16-20-rental-scout` to practice multi-page React apps.
4. Use `week-5-rental-scout` when you are ready for backend APIs.
5. Use `week-7-rental-scout-withauth` when you are ready to learn auth ideas.

## Project Habit

For each project, try this flow:

1. Run the app.
2. Read `src/App.jsx`.
3. Change one small feature.
4. Test it in the browser.
5. Commit or save your progress.

Small changes are better than large confused changes. Build one feature, check it, then continue.

