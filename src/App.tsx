import { Route, Routes } from 'react-router-dom'
import { Dashboard } from './dashboard/Dashboard.tsx'
import { AppRoute } from './shell/AppRoute.tsx'
import { Layout } from './shell/Layout.tsx'
import { NotFound } from './shell/NotFound.tsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="apps/:appId" element={<AppRoute />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
