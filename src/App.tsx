import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import MyPage from './pages/MyPage';
import GuestTrackingPage from './pages/GuestTrackingPage';
import AuthModal from './components/AuthModal';
import { useState } from 'react';
import { useAuth } from './context/AuthContext';
import { useCart } from './context/CartContext';
import CartDrawer from './components/CartDrawer';
import { ShoppingBag, User, Search, Menu } from 'lucide-react';

function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const { isAuthenticated, currentUser } = useAuth();
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans bg-[#f8f9fa] text-gray-900">
        {/* Navigation Bar */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <button className="lg:hidden p-2 -ml-2 text-gray-600 hover:text-sb-main transition-colors">
                <Menu size={24} />
              </button>
              <Link to="/" className="text-2xl font-bold tracking-widest text-sb-main">
                S-BUDDIES
              </Link>
            </div>
            
            <nav className="hidden lg:flex items-center gap-8">
              <Link to="/" className="text-sm font-medium hover:text-sb-main transition-colors uppercase tracking-widest">Shop</Link>
              <Link to="/guest" className="text-sm font-medium hover:text-sb-main transition-colors uppercase tracking-widest">Track Order</Link>
            </nav>

            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-600 hover:text-sb-main transition-colors active:scale-95">
                <Search size={20} />
              </button>
              {isAuthenticated ? (
                <Link to="/mypage" className="w-8 h-8 rounded-full bg-sb-main text-white flex items-center justify-center font-bold text-sm hover:opacity-90 transition-opacity">
                  {currentUser?.name?.charAt(0).toUpperCase()}
                </Link>
              ) : (
                <button 
                  onClick={() => setIsAuthModalOpen(true)}
                  className="p-2 text-gray-600 hover:text-sb-main transition-colors active:scale-95"
                >
                  <User size={20} />
                </button>
              )}
              <button 
                onClick={() => setIsCartOpen(true)}
                className="p-2 text-gray-600 hover:text-sb-main transition-colors active:scale-95 relative"
              >
                <ShoppingBag size={20} />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center border-2 border-white">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/mypage" element={<MyPage />} />
            <Route path="/guest" element={<GuestTrackingPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-sb-secondary text-white py-12 mt-auto">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h2 className="text-xl font-bold tracking-widest mb-4">S-BUDDIES</h2>
              <p className="text-sm text-gray-300">Premium Goods Shop for Your Lifestyle.</p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-4 text-gray-400">Customer Care</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><Link to="/guest" className="hover:text-white transition-colors">Track Order</Link></li>
                <li><button className="hover:text-white transition-colors">FAQ</button></li>
                <li><button className="hover:text-white transition-colors">Contact Us</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-4 text-gray-400">Legal</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><button className="hover:text-white transition-colors">Terms of Service</button></li>
                <li><button className="hover:text-white transition-colors">Privacy Policy</button></li>
              </ul>
            </div>
          </div>
        </footer>

        {/* Auth Modal */}
        <AuthModal 
          isOpen={isAuthModalOpen} 
          onClose={() => setIsAuthModalOpen(false)} 
        />
        
        {/* Cart Drawer */}
        <CartDrawer />
      </div>
    </Router>
  );
}

export default App;
