import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import '../assets/styles/app.css'
import Header from '../components/Header'

const RootLayout = () => (
  <div className="h-screen flex flex-col overflow-hidden selection:bg-gold-900 selection:text-gold-400">
    <Header />
    <div className="container px-4 py-8 pt-16 min-h-screen">
      <Outlet />
    </div>
    <TanStackRouterDevtools />
  </div>
)

export const Route = createRootRoute({
  component: RootLayout,
})
