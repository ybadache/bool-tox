# bool-tox

A local dashboard of small sub-apps (games, everyday life, utilities), grouped by genre.

Stack: Vite · React · TypeScript · React Router · Tailwind CSS · Dexie (IndexedDB). No backend, no external services.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
```

## Layout

```
src/
  apps/
    registry.ts      ← every sub-app is declared here
    types.ts         ← AppDefinition, Genre
    <app-id>/        ← one self-contained folder per app (default export = component)
  dashboard/         ← tiles grouped by genre, generated from the registry
  shell/             ← layout, /apps/:appId route with lazy loading, 404
  shared/            ← code shared by apps (e.g. createAppDb)
```

## Adding an app

1. Create `src/apps/<id>/index.tsx` with a default-exported component.
2. Add an entry to `apps` in `src/apps/registry.ts` (id, name, description, genre, icon, `load: () => import('./<id>/index.tsx')`).
3. Need a new genre? Add it to `Genre` in `types.ts` and to `GENRES` in `registry.ts`.

Apps never import each other — only `shared/`. Persistent data goes through `createAppDb('<id>')`, which gives each app its own IndexedDB database.
