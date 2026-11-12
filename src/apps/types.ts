import type { ComponentType } from 'react'

export type Genre = 'Games' | 'Everyday life' | 'Utilities'

export interface AppDefinition {
  /** URL slug: the app is served at /apps/<id>. */
  id: string
  name: string
  description: string
  genre: Genre
  /** Emoji (or short text) shown on the dashboard tile. */
  icon: string
  /** Lazy loader: the app's code is only downloaded when it's opened. */
  load: () => Promise<{ default: ComponentType }>
}
