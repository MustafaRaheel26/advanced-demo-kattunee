import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  User, 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  Globe, 
  Bell, 
  LogOut, 
  LayoutDashboard, 
  ShieldCheck,
  ShoppingBag,
  Package,
  Warehouse,
  Wallet,
  Settings,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Button } from './Button';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const { currentPage, setCurrentPage, cart, user, logout, searchQuery, setSearchQuery } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'categories', label: 'Categories' },
    { id: 'about', label: 'About' },
  ];

  const handleNavClick = (id: any) => {
    setCurrentPage(id);
    setIsMenuOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setCurrentPage('shop');
    }
  };

  return (
    <nav className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/90 py-3 backdrop-blur-xl shadow-sm' : 'bg-white py-5'
    }`}>
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <button 
            onClick={() => setCurrentPage('home')}
            className="group flex items-center gap-2 text-2xl font-extrabold tracking-tighter text-zinc-900 transition-all hover:scale-105 shrink-0"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform">
              <Sparkles className="h-6 w-6" />
            </div>
            Katune<span className="text-primary">.</span>
          </button>

          {/* Search Bar - Responsive */}
          <form 
            onSubmit={handleSearch}
            className="flex max-w-[120px] sm:max-w-xs md:max-w-sm flex-1 items-center relative mx-2 sm:mx-4"
          >
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-zinc-100 bg-zinc-50 px-4 py-2 pl-10 text-xs font-medium transition-all focus:bg-white focus:ring-2 focus:ring-primary/20 outline-none sm:pl-12 sm:text-sm"
            />
            <Search className="absolute left-3 h-4 w-4 text-zinc-400 sm:left-4 sm:h-5 sm:w-5" />
            <button type="submit" className="hidden">Search</button>
          </form>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 lg:flex shrink-0">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-sm font-bold transition-all hover:text-primary ${
                  currentPage === link.id ? 'text-primary' : 'text-zinc-500'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 lg:gap-4 shrink-0">
            <button 
              onClick={() => setCurrentPage('cart')}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl text-zinc-400 transition-all hover:bg-zinc-50 hover:text-primary"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white shadow-lg shadow-primary/20">
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-3 rounded-2xl border border-zinc-100 bg-white p-1.5 pr-4 shadow-sm transition-all hover:shadow-md"
                >
                  <div className="h-8 w-8 overflow-hidden rounded-xl bg-zinc-50">
                    <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="hidden text-left sm:block">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Account</p>
                    <p className="text-xs font-bold text-zinc-900 mt-1">{user.name.split(' ')[0]}</p>
                  </div>
                  <ChevronDown className={`h-4 w-4 text-zinc-400 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-3 w-72 overflow-hidden rounded-[2rem] border border-zinc-100 bg-white p-2 shadow-2xl shadow-zinc-200"
                    >
                      <div className="p-6 border-b border-zinc-50">
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 overflow-hidden rounded-2xl bg-zinc-50 border-2 border-white shadow-sm">
                            <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                          </div>
                          <div>
                            <h4 className="font-bold text-zinc-900">{user.name}</h4>
                            <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{user.role}</p>
                          </div>
                        </div>
                        <div className="mt-4 rounded-xl bg-zinc-50 p-3 flex items-center justify-between">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Balance</span>
                          <span className="text-sm font-extrabold text-zinc-900">${user.balance.toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="p-2 space-y-1">
                        <button 
                          onClick={() => { handleNavClick(user.role === 'admin' ? 'admin-dashboard' : 'dashboard'); setIsProfileOpen(false); }}
                          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-zinc-500 transition-all hover:bg-zinc-50 hover:text-primary"
                        >
                          <LayoutDashboard className="h-4 w-4" />
                          Dashboard
                        </button>
                        <button 
                          onClick={() => { handleNavClick('orders'); setIsProfileOpen(false); }}
                          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-zinc-500 transition-all hover:bg-zinc-50 hover:text-primary"
                        >
                          <ShoppingBag className="h-4 w-4" />
                          My Orders
                        </button>
                        <button 
                          onClick={() => { handleNavClick('wallet'); setIsProfileOpen(false); }}
                          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-zinc-500 transition-all hover:bg-zinc-50 hover:text-primary"
                        >
                          <Wallet className="h-4 w-4" />
                          My Wallet
                        </button>
                        <button 
                          onClick={() => { handleNavClick('profile'); setIsProfileOpen(false); }}
                          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-zinc-500 transition-all hover:bg-zinc-50 hover:text-primary"
                        >
                          <Settings className="h-4 w-4" />
                          Settings
                        </button>
                      </div>

                      <div className="p-2 border-t border-zinc-50">
                        <button 
                          onClick={() => { logout(); setIsProfileOpen(false); }}
                          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-rose-500 transition-all hover:bg-rose-50"
                        >
                          <LogOut className="h-4 w-4" />
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setCurrentPage('login')}
                  className="hidden text-sm font-bold text-zinc-500 transition-all hover:text-primary sm:block px-4"
                >
                  Sign In
                </button>
                <Button 
                  size="sm" 
                  className="h-10 px-6 rounded-xl shadow-lg shadow-primary/20"
                  onClick={() => setCurrentPage('login')}
                >
                  Get Started
                </Button>
              </div>
            )}

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-400 transition-all hover:bg-zinc-50 hover:text-primary lg:hidden"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-white lg:hidden border-t border-zinc-50"
          >
            <div className="space-y-2 p-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-4 text-sm font-bold transition-all ${
                    currentPage === link.id ? 'bg-primary/5 text-primary' : 'text-zinc-500 hover:bg-zinc-50'
                  }`}
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4" />
                </button>
              ))}
              {!user && (
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <Button variant="outline" className="h-12 rounded-xl" onClick={() => handleNavClick('login')}>Sign In</Button>
                  <Button className="h-12 rounded-xl" onClick={() => handleNavClick('login')}>Sign Up</Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
