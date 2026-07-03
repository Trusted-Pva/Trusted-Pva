import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";
import { Button } from "../components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../components/ui/sheet";
import { ShoppingCart, LogOut, Package, User as UserIcon, Search, Heart, ChevronDown, Menu, X, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function MainLayout() {
  const { user, logout } = useAuth();
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);

  const isHome = location.pathname === "/";

  useEffect(() => {
    fetch("/api/categories").then(res => res.json()).then(data => {
      setCategories(Array.isArray(data) ? data : []);
    }).catch(console.error);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navClass = isHome && !isScrolled 
    ? "bg-transparent text-white border-transparent" 
    : "bg-white/80 backdrop-blur-lg text-slate-900 border-slate-200 shadow-sm";

  const linkClass = isHome && !isScrolled 
    ? "text-white/90 hover:text-white" 
    : "text-slate-600 hover:text-blue-600";

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      <header className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${navClass}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
              <Package className="w-6 h-6" />
            </div>
            <span className={`text-2xl font-black tracking-tight ${isHome && !isScrolled ? 'text-white' : 'text-slate-900'}`}>TrustedPVA</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/" className={`font-medium text-sm transition-colors ${linkClass}`}>Home</Link>
            
            {/* Mega Menu Trigger */}
            <div className="relative group py-8">
              <Link to="/shop" className={`font-medium text-sm transition-colors flex items-center gap-1 ${linkClass}`}>
                Shop <ChevronDown className="w-4 h-4 opacity-70 group-hover:-rotate-180 transition-transform duration-300" />
              </Link>
              
              {/* Mega Menu Content */}
              <div className="absolute top-[80px] left-1/2 -translate-x-1/2 w-[600px] bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 -translate-y-2 group-hover:translate-y-0 text-slate-900 grid grid-cols-2 gap-8 before:absolute before:-top-8 before:left-0 before:w-full before:h-8">
                <div>
                  <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2 border-b border-slate-100 pb-2">
                    Top Categories
                  </h4>
                  <ul className="space-y-3">
                    {categories.slice(0, 6).map(cat => (
                      <li key={cat.id}>
                        <Link to={`/categories/${cat.slug}`} className="text-slate-500 hover:text-blue-600 hover:translate-x-1 inline-block transition-all text-sm font-medium">
                          {cat.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link to="/categories" className="text-blue-600 font-bold text-sm mt-4 inline-block hover:underline">
                    View All Categories &rarr;
                  </Link>
                </div>
                <div className="bg-slate-50 rounded-2xl p-6 flex flex-col justify-center items-start border border-slate-100">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                    <Star className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">Premium Templates</h4>
                  <p className="text-sm text-slate-500 mb-4">Access our entire library of premium design assets and templates.</p>
                  <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl" onClick={() => navigate('/shop')}>
                    Explore Shop
                  </Button>
                </div>
              </div>
            </div>

            <Link to="/categories" className={`font-medium text-sm transition-colors ${linkClass}`}>Categories</Link>
            <Link to="/about" className={`font-medium text-sm transition-colors ${linkClass}`}>About</Link>
            <Link to="/contact" className={`font-medium text-sm transition-colors ${linkClass}`}>Contact</Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <button className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isHome && !isScrolled ? 'text-white/90 hover:bg-white/10' : 'text-slate-600 hover:bg-slate-100'}`}>
              <Search className="w-5 h-5" />
            </button>
            <button className={`hidden sm:flex w-10 h-10 rounded-full items-center justify-center transition-colors ${isHome && !isScrolled ? 'text-white/90 hover:bg-white/10' : 'text-slate-600 hover:bg-slate-100'}`}>
              <Heart className="w-5 h-5" />
            </button>

            <Sheet>
              <SheetTrigger className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isHome && !isScrolled ? 'text-white/90 hover:bg-white/10' : 'text-slate-600 hover:bg-slate-100'}`}>
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-blue-600 text-[10px] font-bold text-white flex items-center justify-center rounded-full border-2 border-white">
                    {cart.length}
                  </span>
                )}
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-md bg-white border-l border-slate-200">
                <SheetHeader className="border-b border-slate-100 pb-4 mb-4">
                  <SheetTitle className="text-xl font-bold text-slate-900">Your Cart</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col h-[calc(100vh-120px)]">
                  <div className="flex-1 overflow-auto space-y-4 pr-2">
                    {cart.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-slate-500">
                        <ShoppingCart className="w-12 h-12 mb-4 text-slate-300" />
                        <p>Your cart is empty</p>
                      </div>
                    ) : (
                      cart.map((item) => (
                        <div key={item.id} className="flex gap-4 border border-slate-100 p-3 rounded-2xl bg-slate-50 relative group">
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-white border border-slate-200 rounded-full text-slate-400 hover:text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                          >
                            <X className="w-3 h-3" />
                          </button>
                          <div className="w-20 h-20 bg-slate-200 rounded-xl overflow-hidden shrink-0">
                            {item.product.images && <img src={item.product.images} alt={item.product.name} className="w-full h-full object-cover" />}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{item.product.name}</h4>
                            <p className="text-blue-600 font-bold mt-1">${item.product.price.toFixed(2)}</p>
                            <div className="flex items-center gap-3 mt-2 bg-white w-min rounded-lg border border-slate-200 px-2 py-1">
                              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-slate-500 hover:text-slate-900 font-bold">-</button>
                              <span className="text-sm font-medium w-4 text-center text-slate-900">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-slate-500 hover:text-slate-900 font-bold">+</button>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  {cart.length > 0 && (
                    <div className="border-t border-slate-100 pt-4 mt-auto">
                      <div className="flex justify-between font-bold text-lg mb-4 text-slate-900">
                        <span>Subtotal</span>
                        <span>${getCartTotal().toFixed(2)}</span>
                      </div>
                      <Button className="w-full bg-slate-900 hover:bg-blue-600 text-white rounded-xl h-12 text-lg" onClick={() => navigate('/checkout')}>
                        Proceed to Checkout
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>

            {user ? (
              <div className="hidden sm:flex items-center gap-3 ml-2 pl-4 border-l border-slate-200/30">
                <Link to={user.role === 'ADMIN' ? '/admin' : '/dashboard'} className={`font-medium text-sm transition-colors ${linkClass}`}>
                  Dashboard
                </Link>
                <Button variant="ghost" size="icon" onClick={handleLogout} className={`rounded-full transition-colors ${isHome && !isScrolled ? 'text-white/90 hover:bg-white/10' : 'text-slate-600 hover:bg-slate-100'}`}>
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-3 ml-2 pl-4 border-l border-slate-200/30">
                <Link to="/login" className={`font-medium text-sm transition-colors ${linkClass}`}>Login</Link>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 border-none shadow-md shadow-blue-500/20" onClick={() => navigate('/register')}>
                  Sign Up
                </Button>
              </div>
            )}
            
            {/* Mobile Menu Toggle */}
            <button 
              className={`lg:hidden w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isHome && !isScrolled ? 'text-white/90 hover:bg-white/10' : 'text-slate-900 hover:bg-slate-100'}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden fixed top-20 left-0 right-0 bg-white border-b border-slate-200 shadow-xl z-40 overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-4">
              <Link to="/" className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link to="/shop" className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2" onClick={() => setMobileMenuOpen(false)}>Shop</Link>
              <Link to="/categories" className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2" onClick={() => setMobileMenuOpen(false)}>Categories</Link>
              <Link to="/about" className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2" onClick={() => setMobileMenuOpen(false)}>About</Link>
              <Link to="/contact" className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              
              <div className="pt-4 flex flex-col gap-3">
                {user ? (
                  <>
                    <Link to={user.role === 'ADMIN' ? '/admin' : '/dashboard'} onClick={() => setMobileMenuOpen(false)}>
                      <Button className="w-full justify-start bg-slate-100 text-slate-900 hover:bg-slate-200 rounded-xl" variant="outline">
                        <UserIcon className="w-4 h-4 mr-2" /> Dashboard
                      </Button>
                    </Link>
                    <Button className="w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700 rounded-xl" variant="ghost" onClick={() => { handleLogout(); setMobileMenuOpen(false); }}>
                      <LogOut className="w-4 h-4 mr-2" /> Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                      <Button className="w-full bg-slate-100 text-slate-900 hover:bg-slate-200 rounded-xl" variant="outline">Log In</Button>
                    </Link>
                    <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl">Sign Up</Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className={`flex-grow flex flex-col ${!isHome ? "pt-20" : ""}`}>
        <Outlet />
      </main>

      {/* Premium Footer */}
      <footer className="bg-slate-950 text-slate-300 py-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <Package className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">TrustedPVA</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              The premium marketplace for digital creators, founders, and professionals. Download world-class templates and assets to supercharge your workflow.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">Marketplace</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/shop" className="hover:text-blue-400 transition-colors">All Products</Link></li>
              <li><Link to="/categories" className="hover:text-blue-400 transition-colors">Categories</Link></li>
              <li><Link to="/categories/crm-templates" className="hover:text-blue-400 transition-colors">CRM Templates</Link></li>
              <li><Link to="/categories/notion-templates" className="hover:text-blue-400 transition-colors">Notion Systems</Link></li>
              <li><Link to="/categories/business-documents" className="hover:text-blue-400 transition-colors">Business Docs</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Support</Link></li>
              <li><Link to="/faq" className="hover:text-blue-400 transition-colors">FAQ</Link></li>
              <li><Link to="/blog" className="hover:text-blue-400 transition-colors">Blog & Resources</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/terms" className="hover:text-blue-400 transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/refund" className="hover:text-blue-400 transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} TrustedPVA. All rights reserved.
          </p>
          <div className="flex gap-4">
            {/* Social Icons (placeholders) */}
            <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-slate-800 transition-colors cursor-pointer"></div>
            <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-slate-800 transition-colors cursor-pointer"></div>
            <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-slate-800 transition-colors cursor-pointer"></div>
          </div>
        </div>
      </footer>
    </div>
  );
}
