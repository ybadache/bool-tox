import { Link } from 'react-router-dom'
import { apps, GENRES } from '../apps/registry.ts'

export function Dashboard() {
  return (
    <div className="space-y-10">
      {GENRES.map((genre) => {
        const genreApps = apps.filter((app) => app.genre === genre)
        if (genreApps.length === 0) return null
        return (
          <section key={genre}>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
              {genre}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {genreApps.map((app) => (
                <Link
                  key={app.id}
                  to={`/apps/${app.id}`}
                  className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500"
                >
                  <div className="mb-3 text-3xl">{app.icon}</div>
                  <div className="font-medium group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    {app.name}
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{app.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
