# Project Kisan (my-bolt-project)

Project Kisan is a React + Vite + TypeScript web app focused on helping farmers with:
- crop diagnosis
- market price tracking
- government schemes discovery
- voice-based assistance
- direct query support

## Tech Stack
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React icons

## Run Locally
```bash
npm install
npm run dev
```

## Build and Lint
```bash
npm run lint
npm run build
```

## UI/UX Notes
- Sticky app header with language toggle (English/Kannada)
- Card-based screen title and context section for each module
- Mobile-first bottom navigation for quick tab switching
- Soft agricultural color palette and gradient background for readability

## Repository Structure
```text
my-bolt-project/
├── src/
│   ├── components/       # Reusable feature views and navigation
│   ├── utils/            # Shared utilities (error handling)
│   ├── App.tsx           # App shell and tab routing
│   ├── main.tsx          # React app entry point
│   └── index.css         # Tailwind directives
├── index.html
├── package.json
└── vite.config.ts
```
