import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import TopBar from './TopBar'

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
