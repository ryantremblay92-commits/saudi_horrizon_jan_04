import { Outlet } from "react-router-dom"
import { Header } from "./Header"
import { Footer } from "./Footer"
import { SkipLink } from "./SkipLink"
import { ReactNode } from "react"

interface LayoutProps {
  children?: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary flex flex-col">
      <SkipLink />
      <Header />
      <main id="main-content" className="flex-1 pt-16" tabIndex={-1}>
        <div className="w-full">
          {children || <Outlet />}
        </div>
      </main>
      <Footer />
    </div>
  )
}
