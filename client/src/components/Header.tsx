import { LogOut, ShoppingCart, Menu, LogIn } from "lucide-react"
import { Button } from "./ui/button"
import { ThemeToggle } from "./ui/theme-toggle"
import { useAuth } from "@/contexts/AuthContext"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { LanguageSwitcher } from "./LanguageSwitcher"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "./ui/sheet"
import { getCart } from "@/api/cart"

export function Header() {
  const { logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [cartCount, setCartCount] = useState(getCart().length)

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const navItems = [
    { label: t('nav.home'), path: "/" },
    { label: t('nav.spare_parts'), path: "/products" },
    { label: t('nav.brands'), path: "/about" },
    { label: t('nav.services'), path: "/about" },
    { label: t('nav.contact'), path: "/contact" },
  ]

  return (
    <header className="fixed top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="flex h-16 items-center justify-between px-6">
        <div
          className="text-xl font-bold cursor-pointer text-gray-900 hover:text-primary transition-colors"
          onClick={() => navigate("/")}
        >
          Saudi Horizon
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              onClick={() => navigate(item.path)}
              className="text-sm text-gray-700 hover:text-primary"
            >
              {item.label}
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Button
            size="sm"
            onClick={() => navigate("/contact")}
            className="bg-primary hover:bg-primary/90 text-white font-bold"
          >
            Request a Quote
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/cart")}
            className="relative"
            aria-label="Shopping cart"
          >
            <ShoppingCart className="h-5 w-5 text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Button>
          <LanguageSwitcher />
          <ThemeToggle />
          {isAuthenticated ? (
            <Button variant="ghost" size="icon" onClick={handleLogout} aria-label="Logout">
              <LogOut className="h-5 w-5 text-gray-700" />
            </Button>
          ) : (
            <Button variant="ghost" size="icon" onClick={() => navigate("/login")} aria-label="Login">
              <LogIn className="h-5 w-5 text-gray-700" />
            </Button>
          )}

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5 text-gray-700" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <nav className="flex flex-col gap-2 mt-8">
                {navItems.map((item, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className="justify-start text-gray-700 hover:text-primary"
                    onClick={() => navigate(item.path)}
                  >
                    {item.label}
                  </Button>
                ))}
                <Button
                  variant="ghost"
                  className="justify-start bg-primary text-white hover:bg-primary/90"
                  onClick={() => navigate("/contact")}
                >
                  Request a Quote
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
