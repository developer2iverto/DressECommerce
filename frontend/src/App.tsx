import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import { ProductProvider } from './context/ProductContext'
import ProtectedRoute from './components/ProtectedRoute'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Register from './pages/Register'
import NewArrivals from './pages/NewArrivals'
import Deals from './pages/Deals'
import Account from './pages/Account'
import CMSLogin from './pages/CMSLogin'
import CMSLayout from './components/CMSLayout'
import CMSDashboard from './pages/CMSDashboard'
import CMSPosts from './pages/CMSPosts'
import CMSUsers from './pages/CMSUsers'
import CMSSettings from './pages/CMSSettings'
import CMSProducts from './pages/CMSProducts'
import CMSOrders from './pages/CMSOrders'
import CMSInventory from './pages/CMSInventory'
import CMSOffers from './pages/CMSOffers'
import { ThemeProvider } from './context/ThemeContext'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProductProvider>
          <CartProvider>
            <Router>
              <div className="min-h-screen flex flex-col bg-neutral-50">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={
                    <>
                      <Header />
                      <main className="flex-1 pt-6">
                        <Home />
                      </main>
                      <Footer />
                    </>
                  } />
                  <Route path="/products" element={
                    <>
                      <Header />
                      <main className="flex-1 pt-6">
                        <Products />
                      </main>
                      <Footer />
                    </>
                  } />
                  <Route path="/products/:id" element={
                    <>
                      <Header />
                      <main className="flex-1 pt-6">
                        <ProductDetail />
                      </main>
                      <Footer />
                    </>
                  } />
                  <Route path="/cart" element={
                    <>
                      <Header />
                      <main className="flex-1 pt-6">
                        <Cart />
                      </main>
                      <Footer />
                    </>
                  } />
                  <Route path="/checkout" element={
                    <>
                      <Header />
                      <main className="flex-1 pt-6">
                        <Checkout />
                      </main>
                      <Footer />
                    </>
                  } />
                  <Route path="/login" element={
                    <>
                      <Header />
                      <main className="flex-1 pt-6">
                        <Login />
                      </main>
                      <Footer />
                    </>
                  } />
                  <Route path="/register" element={
                    <>
                      <Header />
                      <main className="flex-1 pt-6">
                        <Register />
                      </main>
                      <Footer />
                    </>
                  } />
                  <Route path="/account" element={
                    <>
                      <Header />
                      <main className="flex-1 pt-6">
                        <Account />
                      </main>
                      <Footer />
                    </>
                  } />
              <Route path="/new-arrivals" element={
                <>
                  <Header />
                  <main className="flex-1">
                    <NewArrivals />
                  </main>
                  <Footer />
                </>
              } />
              <Route path="/deals" element={
                <>
                  <Header />
                  <main className="flex-1">
                    <Deals />
                  </main>
                  <Footer />
                </>
              } />

              {/* CMS Routes */}
              <Route path="/cms/login" element={<CMSLogin />} />
              
              {/* Protected CMS Routes */}
              <Route path="/cms" element={
                <ProtectedRoute>
                  <CMSLayout />
                </ProtectedRoute>
              }>
                <Route index element={<CMSDashboard />} />
                <Route path="dashboard" element={<CMSDashboard />} />
                <Route path="products" element={
                  <ProtectedRoute requiredRole="product_admin">
                    <CMSProducts />
                  </ProtectedRoute>
                } />
                <Route path="orders" element={
                  <ProtectedRoute requiredRole="admin">
                    <CMSOrders />
                  </ProtectedRoute>
                } />
                <Route path="inventory" element={
                  <ProtectedRoute requiredRole="product_admin">
                    <CMSInventory />
                  </ProtectedRoute>
                } />
                <Route path="offers" element={
                  <ProtectedRoute requiredRole="admin">
                    <CMSOffers />
                  </ProtectedRoute>
                } />
                <Route path="users" element={
                  <ProtectedRoute requiredRole="super_admin">
                    <CMSUsers />
                  </ProtectedRoute>
                } />
                <Route path="settings" element={
                  <ProtectedRoute requiredRole="super_admin">
                    <CMSSettings />
                  </ProtectedRoute>
                } />
                <Route path="account" element={<CMSDashboard />} />
              </Route>
            </Routes>
          </div>
          </Router>
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
    </ThemeProvider>
  )
}

export default App