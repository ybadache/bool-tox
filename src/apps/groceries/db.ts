import type { EntityTable } from 'dexie'
import { createAppDb } from '../../shared/db.ts'

export interface GroceryItem {
  id: number
  name: string
  done: boolean
  createdAt: number
}

export const db = createAppDb('groceries') as ReturnType<typeof createAppDb> & {
  items: EntityTable<GroceryItem, 'id'>
}

db.version(1).stores({
  items: '++id, createdAt',
})
