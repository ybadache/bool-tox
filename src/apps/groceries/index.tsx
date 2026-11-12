import { useLiveQuery } from 'dexie-react-hooks'
import { useState, type FormEvent } from 'react'
import { db } from './db.ts'

export default function Groceries() {
  const items = useLiveQuery(() => db.items.orderBy('createdAt').toArray(), [])
  const [name, setName] = useState('')

  async function addItem(event: FormEvent) {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    await db.items.add({ name: trimmed, done: false, createdAt: Date.now() })
    setName('')
  }

  const doneCount = items?.filter((item) => item.done).length ?? 0

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-4 text-2xl font-semibold">Grocery list</h1>
      <form onSubmit={addItem} className="mb-4 flex gap-2">
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Add an item…"
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
        />
        <button className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-500">
          Add
        </button>
      </form>

      <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        {items?.length === 0 && <li className="px-3 py-4 text-sm text-slate-500">The list is empty.</li>}
        {items?.map((item) => (
          <li key={item.id} className="flex items-center gap-3 px-3 py-2">
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => db.items.update(item.id, { done: !item.done })}
              className="size-4 accent-indigo-600"
            />
            <span className={`flex-1 ${item.done ? 'text-slate-400 line-through' : ''}`}>{item.name}</span>
            <button
              onClick={() => db.items.delete(item.id)}
              aria-label={`Remove ${item.name}`}
              className="text-slate-400 hover:text-red-500"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      {doneCount > 0 && (
        <button
          onClick={() => db.items.filter((item) => item.done).delete()}
          className="mt-3 text-sm text-slate-500 hover:text-red-500"
        >
          Clear {doneCount} checked item{doneCount > 1 ? 's' : ''}
        </button>
      )}
    </div>
  )
}
