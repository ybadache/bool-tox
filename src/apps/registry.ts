import type { AppDefinition, Genre } from './types.ts'

/** Display order of genres on the dashboard. */
export const GENRES: Genre[] = ['Games', 'Everyday life', 'Utilities']

/**
 * Every sub-app is declared here. To add one:
 *   1. create src/apps/<id>/index.tsx with a default-exported component
 *   2. add an entry below
 */
export const apps: AppDefinition[] = [
  {
    id: 'jeopardy',
    name: 'Jeopardy',
    description: 'Quiz board for game nights.',
    genre: 'Games',
    icon: '🎯',
    load: () => import('./jeopardy/index.tsx'),
  },
  {
    id: 'groceries',
    name: 'Grocery list',
    description: 'Shopping list saved in your browser.',
    genre: 'Everyday life',
    icon: '🛒',
    load: () => import('./groceries/index.tsx'),
  },
  {
    id: 'json-formatter',
    name: 'JSON formatter',
    description: 'Pretty-print, minify and validate JSON.',
    genre: 'Utilities',
    icon: '🧰',
    load: () => import('./json-formatter/index.tsx'),
  },
]

export const findApp = (id: string | undefined) => apps.find((app) => app.id === id)
