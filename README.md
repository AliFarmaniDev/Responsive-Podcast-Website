# Adulting Avenue

A responsive podcast website for discovering episodes, meeting the hosts and guests, and finding listening platforms. Built with Vue 3, Vite, Pinia, and Tailwind CSS.

## Features

- Responsive layouts for mobile, tablet, and desktop
- Rotating hero carousel with manual controls and pagination
- Podcast episode list with a **Load more episodes** interaction
- Podcast platform directory
- Host and guest showcases, plus a studio feature section
- Mobile navigation menu
- Client-side routes powered by Vue Router

> The About and Contact routes are currently starter pages and can be expanded as the project grows.

## Tech Stack

- [Vue 3](https://vuejs.org/) with Composition API and `<script setup>`
- [Vite](https://vite.dev/) for development and production builds
- [Pinia](https://pinia.vuejs.org/) for application state
- [Vue Router](https://router.vuejs.org/) for navigation
- [Tailwind CSS 4](https://tailwindcss.com/) for styling

## Getting Started

### Requirements

- Node.js `^22.18.0` or `>=24.12.0`
- npm

### Install dependencies

```sh
npm install
```

### Start the development server

```sh
npm run dev
```

Vite prints the local URL in the terminal after the server starts.

### Create a production build

```sh
npm run build
```

The generated site is written to `dist/`.

### Preview the production build locally

```sh
npm run preview
```

### Format source files

```sh
npm run format
```

## Project Structure

```text
src/
├── assets/
│   ├── css/          # Global styles
│   ├── icons/        # Platform icons
│   ├── images/       # Site and episode imagery
│   └── strings/      # Shared display text
├── components/       # Page sections and reusable UI
├── layouts/          # Shared layout components
├── router/           # Vue Router configuration
├── stores/           # Pinia stores for banners, episodes, and guests
├── views/            # Route-level pages
├── App.vue
└── main.js           # App initialization
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home page |
| `/about` | About starter page |
| `/guest` | Contact/guest starter page |

## Deployment

Run `npm run build` and deploy the contents of `dist/` to a static hosting provider. Since the app uses Vue Router history mode, configure the host to serve `index.html` for unknown paths so direct visits to routes such as `/about` continue to work.
