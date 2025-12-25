import { Outlet } from "react-router-dom"
import { Header } from "./Header"
import { Footer } from "./Footer"
import { ReactNode } from "react"

interface LayoutProps {
  children?: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
      <Header />
      <div className="flex h-[calc(100vh-4rem)] pt-16 pb-16">
        <main className="flex-1 overflow-y-auto">
          <div className="w-full">
            {children || <Outlet />}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}