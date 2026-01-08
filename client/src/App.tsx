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
import { AdminProtectedRoute } from "./components/AdminProtectedRoute"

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
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/" element={<Layout><Home /></Layout>} />
              <Route path="/products" element={<Layout><Products /></Layout>} />
              <Route path="/products/:id" element={<Layout><ProductDetail /></Layout>} />
              <Route path="/machinery" element={<Layout><MachineryPage /></Layout>} />
              <Route path="/machinery/:id" element={<Layout><MachineryDetail /></Layout>} />
              <Route path="/cart" element={<Layout><Cart /></Layout>} />
              <Route path="/checkout" element={<ProtectedRoute> <Layout><Checkout /></Layout> </ProtectedRoute>} />
              <Route path="/news" element={<Layout><News /></Layout>} />
              <Route path="/news/:id" element={<Layout><NewsDetail /></Layout>} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/contact" element={<Layout><Contact /></Layout>} />
              <Route path="/about" element={<Layout><About /></Layout>} />

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminProtectedRoute> <AdminLayout><AdminDashboard /></AdminLayout> </AdminProtectedRoute>} />
              <Route path="/admin/analytics" element={<AdminProtectedRoute> <AdminLayout><AdminAnalytics /></AdminLayout> </AdminProtectedRoute>} />
              <Route path="/admin/users" element={<AdminProtectedRoute> <AdminLayout><AdminUsers /></AdminLayout> </AdminProtectedRoute>} />
              <Route path="/admin/products" element={<AdminProtectedRoute> <AdminLayout><AdminProducts /></AdminLayout> </AdminProtectedRoute>} />
              <Route path="/admin/orders" element={<AdminProtectedRoute> <AdminLayout><AdminOrders /></AdminLayout> </AdminProtectedRoute>} />
              <Route path="/admin/inventory" element={<AdminProtectedRoute> <AdminLayout><AdminInventory /></AdminLayout> </AdminProtectedRoute>} />

              <Route path="*" element={<BlankPage />} />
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
