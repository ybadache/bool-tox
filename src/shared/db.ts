import Dexie from 'dexie'

/**
 * Each sub-app gets its own IndexedDB database, so apps stay isolated
 * and can evolve their schema independently.
 */
export function createAppDb(appId: string) {
  return new Dexie(`bool-tox:${appId}`)
}
