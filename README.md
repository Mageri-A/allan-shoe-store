# Allan's Shoe Store

A React single page application for managing an online shoe store.

## Live Demo

- App: https://allan-shoe-store.vercel.app
- API: https://allan-shoe-store.onrender.com/shoes

## Setup

1. Clone the repo: `git clone https://github.com/Mageri-A/allan-shoe-store.git`
2. Enter the folder: `cd allan-shoe-store`
3. Install packages: `npm install`
4. Start the server: `npm run server`
5. In a second terminal, start the app: `npm run dev`

## Usage

- **Home:** introduces the store.
- **Shop:** search by name, filter by location, edit or delete shoes.
- **Admin Portal:** add a new shoe.

## Features

- Client-side routing with React Router
- Create, read, update and delete using json-server
- `useState`, `useEffect`, `useContext`, `useRef`, `useId` and a custom `useProducts` hook
- Responsive layout
- Tests with Vitest and React Testing Library (`npm test`)

## Known limitations

- The Admin Portal has no login.
- The free API server sleeps when idle, so the first load can take about a minute.
- Changes made on the live app reset when the server restarts.