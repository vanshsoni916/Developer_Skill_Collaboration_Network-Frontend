# DevGraph — Frontend

React (Vite) frontend for DevGraph, a Developer Skill & Collaboration Network built on top of a graph database (CognoDB), for the Wexa AI take-home assignment.

## Overview

A functional web app that lets a non-technical user explore the graph: browse developers, view individual profiles (skills, company, project, collaborators), search for who knows a given skill, and find the shortest connection path between any two developers. Talks to the [DevGraph backend](../backend/README.md) via a REST API.

## Tech stack

React 18, Vite, React Router (`react-router-dom`), Tailwind CSS v4, Axios.

## Project structure

```
frontend/
├── src/
│   ├── api.js                    # axios client — talks to the backend, attaches auth automatically
│   ├── context/
│   │   └── AuthContext.jsx       # shared login state across the app
│   ├── components/
│   │   └── Navbar.jsx            # shared header with navigation + logout
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Developers.jsx        # list of all developers
│   │   ├── DeveloperProfile.jsx  # single developer's full profile
│   │   ├── Search.jsx            # multi-hop skill search
│   │   └── Connect.jsx           # shortest-path connection finder
│   ├── App.jsx                   # routes
│   └── main.jsx                  # entry point
├── .env.example
└── package.json
```

## Setup

### 1. Configure environment variables
```bash
cp .env.example .env
```
Fill in `.env`:
```
VITE_API_URL=http://localhost:4000/api
```
This should point at your running backend (see the [backend README](../backend/README.md) for how to set that up, including creating the CognoDB instance it depends on). Vite requires the `VITE_` prefix for any environment variable exposed to browser code.

### 2. Install
```bash
npm install
```

## Run instructions

Make sure the backend is running first (default: `http://localhost:4000`) — this app has nothing to talk to otherwise.

```bash
npm run dev
```

Opens at `http://localhost:5173` by default. Sign up for a new account, then you'll land on the Developers list.

### Build for production
```bash
npm run build
```
Outputs static files to `dist/`, ready to deploy to any static host (Vercel, Netlify, etc.).

## Pages

| Route | Page | Description |
|---|---|---|
| `/login` | Login | Email/password login |
| `/signup` | Signup | Create a new account |
| `/developers` | Developers | List of all developers, click through to a profile |
| `/developers/:name` | Developer Profile | Skills, company, project, and clickable collaborators |
| `/search` | Search | Find people who know a skill — directly, or via a collaborator (2-hop) |
| `/connect` | Connect | Shortest path between any two developers, rendered as a node-relationship chain |

All routes except `/login` and `/signup` are protected — an unauthenticated visitor is redirected to `/login`.

## UI/UX notes

- Every data-fetching page (Developers, Developer Profile, Search, Connect) handles three distinct states explicitly: **loading**, **error** (e.g. backend unreachable, shown in a visible red-bordered box), and **empty** (e.g. a developer with no project, or a search with no matches) — each with its own message rather than a blank gap or silent failure.
- Skill search results are visually distinguished by match type (direct vs. indirect/2-hop), making the underlying graph traversal legible to a non-technical viewer, not just functionally correct.
- The shortest-path result on the Connect page renders the actual traversal — alternating node "pills" and relationship-type labels — so the graph structure Cypher found is visible, not just a final answer.
- Buttons use solid, high-contrast color pairs (e.g. `bg-blue-600 text-white`) rather than low-contrast ghost styles, and interactive elements use generous padding for touch targets — checked on a narrow mobile viewport, not just desktop.

```markdown
![Developers list](./screenshots/developers-list.png)
![Developer profile](./screenshots/developer-profile.png)
![Skill search](./screenshots/search_result.png)
![Shortest Path](./screenshots/connect_result.png)
```

## Live demo

- **Hosted app:** https://developer-skill-collaboration-netwo.vercel.app/
- **Short Video:** https://www.loom.com/share/9e2e67d66ae24990988273a14a870c42