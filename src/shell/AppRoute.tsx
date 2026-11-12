import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { apps, findApp } from '../apps/registry.ts'
import { NotFound } from './NotFound.tsx'

// One lazy component per app, created once at module load (code is still fetched on first open).
const lazyApps = Object.fromEntries(apps.map((app) => [app.id, lazy(app.load)]))

export function AppRoute() {
  const { appId } = useParams()
  const app = findApp(appId)
  if (!app) return <NotFound />

  const AppComponent = lazyApps[app.id]
  return (
    <div>
      <nav className="mb-6 flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-900 dark:hover:text-slate-100">
          Dashboard
        </Link>
        <span>/</span>
        <span>{app.genre}</span>
        <span>/</span>
        <span className="text-slate-900 dark:text-slate-100">{app.name}</span>
      </nav>
      <Suspense fallback={<p className="text-slate-500">Loading…</p>}>
        <AppComponent />
      </Suspense>
    </div>
  )
}
