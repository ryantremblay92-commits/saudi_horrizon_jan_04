import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/ui/theme-provider"
import { Toaster } from "./components/ui/toaster"
import { AuthProvider } from "./contexts/AuthContext"
import { ChatProvider } from "./contexts/ChatContext"
import { Login } from "./pages/Login"
import { Register } from "./pages/Register"
import { ProtectedRoute } from "./components/ProtectedRoute"
import { Layout } from "./components/Layout"
import { BlankPage } from "./pages/BlankPage"
import { Home } from "./pages/Home"
import { Products } from "./pages/Products"
import { ProductDetail } from "./pages/ProductDetail"
import { MachineryPage } from "./pages/Machinery"
import { MachineryDetail } from "./pages/MachineryDetail"
import { Cart } from "./pages/Cart"
import { Checkout } from "./pages/Checkout"
import { News } from "./pages/News"
import { NewsDetail } from "./pages/NewsDetail"
import { Privacy } from "./pages/Privacy"
import { Terms } from "./pages/Terms"
import { Contact } from "./pages/Contact"
import { About } from "./pages/About"
import ChatWidget from "./components/ChatWidget"
import { AdminLayout } from "./components/admin/AdminLayout"
import { AdminDashboard } from "./pages/AdminDashboard"
import { AdminUsers } from "./pages/AdminUsers"
import { AdminProducts } from "./pages/AdminProducts"
import { AdminOrders } from "./pages/AdminOrders"
import { AdminInventory } from "./pages/AdminInventory"
import { AdminAnalytics } from "./pages/AdminAnalytics"
import { AdminCookieConsent } from "./pages/AdminCookieConsent"
import { AdminProtectedRoute } from "./components/AdminProtectedRoute"
import { PageTransition } from "./components/PageTransition"

import { useTranslation } from "react-i18next";
import { useEffect } from "react";

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.dir = i18n.dir();
    document.documentElement.lang = i18n.language;
  }, [i18n, i18n.language]);

  return (
    <AuthProvider>
      <ChatProvider>
        <ThemeProvider defaultTheme="light" storageKey="ui-theme">
          <Router>
            <Routes>
              <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
              <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
              <Route path="/" element={<PageTransition><Layout><Home /></Layout></PageTransition>} />
              <Route path="/products" element={<PageTransition><Layout><Products /></Layout></PageTransition>} />
              <Route path="/products/:id" element={<PageTransition><Layout><ProductDetail /></Layout></PageTransition>} />
              <Route path="/machinery" element={<PageTransition><Layout><MachineryPage /></Layout></PageTransition>} />
              <Route path="/machinery/:id" element={<PageTransition><Layout><MachineryDetail /></Layout></PageTransition>} />
              <Route path="/cart" element={<PageTransition><Layout><Cart /></Layout></PageTransition>} />
              <Route path="/checkout" element={<ProtectedRoute> <PageTransition><Layout><Checkout /></Layout></PageTransition> </ProtectedRoute>} />
              <Route path="/news" element={<PageTransition><Layout><News /></Layout></PageTransition>} />
              <Route path="/news/:id" element={<PageTransition><Layout><NewsDetail /></Layout></PageTransition>} />
              <Route path="/privacy" element={<PageTransition><Privacy /></PageTransition>} />
              <Route path="/terms" element={<PageTransition><Terms /></PageTransition>} />
              <Route path="/contact" element={<PageTransition><Layout><Contact /></Layout></PageTransition>} />
              <Route path="/about" element={<PageTransition><Layout><About /></Layout></PageTransition>} />

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminProtectedRoute> <PageTransition><AdminLayout><AdminDashboard /></AdminLayout></PageTransition> </AdminProtectedRoute>} />
              <Route path="/admin/analytics" element={<AdminProtectedRoute> <PageTransition><AdminLayout><AdminAnalytics /></AdminLayout></PageTransition> </AdminProtectedRoute>} />
              <Route path="/admin/cookie-consent" element={<AdminProtectedRoute> <PageTransition><AdminLayout><AdminCookieConsent /></AdminLayout></PageTransition> </AdminProtectedRoute>} />
              <Route path="/admin/users" element={<AdminProtectedRoute> <PageTransition><AdminLayout><AdminUsers /></AdminLayout></PageTransition> </AdminProtectedRoute>} />
              <Route path="/admin/products" element={<AdminProtectedRoute> <PageTransition><AdminLayout><AdminProducts /></AdminLayout></PageTransition> </AdminProtectedRoute>} />
              <Route path="/admin/orders" element={<AdminProtectedRoute> <PageTransition><AdminLayout><AdminOrders /></AdminLayout></PageTransition> </AdminProtectedRoute>} />
              <Route path="/admin/inventory" element={<AdminProtectedRoute> <PageTransition><AdminLayout><AdminInventory /></AdminLayout></PageTransition> </AdminProtectedRoute>} />

              <Route path="*" element={<PageTransition><BlankPage /></PageTransition>} />
            </Routes>
          </Router>
          <Toaster />
          <ChatWidget />
        </ThemeProvider>
      </ChatProvider>
    </AuthProvider>
  )
}

export default App
