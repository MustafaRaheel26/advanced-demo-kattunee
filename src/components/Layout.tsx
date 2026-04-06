import React, { useState, useEffect } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import { BottomNavbar } from './BottomNavbar';
import { MobileDrawer } from './MobileDrawer';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../context/AppContext';
import { Search, Bell, ShoppingCart, Menu, X } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  type?: 'public' | 'dashboard' | 'admin';
}

export const Layout: React.FC<LayoutProps> = ({ children, type = 'public' }) => {
  const { currentPage, cart, user, setCurrentPage } = useAppContext();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const isDashboard = type === 'dashboard' || type === 'admin';

  // Prevent scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isDrawerOpen]);

  return (
    <div className="min-h-screen bg-background font-sans text-zinc-900 selection:bg-primary/20 selection:text-primary">
      {type === 'public' && (
        <div className="hidden lg:block">
          <Navbar />
        </div>
      )}
      
      {/* Mobile Header */}
      <header className="fixed top-0 left-0 right-0 z-[999] flex h-16 items-center justify-between border-b border-zinc-100 bg-white px-4 lg:hidden">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-500 transition-all active:bg-zinc-50 active:text-primary"
          >
            <Menu className="h-6 w-6" />
          </button>
          <div 
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white font-black text-lg">K</div>
            <span className="text-lg font-black tracking-tighter text-zinc-900">Katune<span className="text-primary">.</span></span>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-500 transition-all active:bg-zinc-50 active:text-primary"
          >
            <Search className="h-5 w-5" />
          </button>
          <button 
            onClick={() => setCurrentPage('notice')}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-zinc-500 transition-all active:bg-zinc-50 active:text-primary"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-primary border-2 border-white" />
          </button>
        </div>

        {/* Mobile Search Bar Overlay */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute inset-0 z-[1000] flex items-center bg-white px-4"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input 
                  autoFocus
                  type="text" 
                  placeholder="Search for items, orders..." 
                  className="h-10 w-full rounded-full border border-zinc-100 bg-zinc-50 pl-10 pr-4 text-sm outline-none focus:border-primary focus:bg-white"
                />
              </div>
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="ml-3 text-sm font-bold text-zinc-500"
              >
                Cancel
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      
      <div className={`flex ${type === 'public' ? 'pt-16 lg:pt-24' : 'h-screen overflow-hidden'}`}>
        {isDashboard && (
          <aside className="hidden w-72 flex-shrink-0 lg:block">
            <Sidebar />
          </aside>
        )}
        
        <div className="flex flex-1 flex-col overflow-hidden">
          {isDashboard && (
            <header className="hidden h-16 items-center justify-between border-b border-zinc-100 bg-white px-8 shadow-sm lg:flex">
              <div className="flex flex-1 items-center gap-4">
                <div className="relative w-full max-w-xl">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input 
                    type="text" 
                    placeholder="Search for items, orders, or tracking numbers..." 
                    className="h-10 w-full rounded-full border border-zinc-100 bg-zinc-50 pl-10 pr-4 text-sm outline-none focus:border-primary focus:bg-white"
                  />
                </div>
              </div>
              
              <div className="ml-8 flex items-center gap-4">
                <button className="relative flex h-10 w-10 items-center justify-center rounded-full text-zinc-500 transition-all hover:bg-zinc-50 hover:text-primary">
                  <Bell className="h-5 w-5" />
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary border-2 border-white" />
                </button>
                <button 
                  onClick={() => setCurrentPage('cart')}
                  className="relative flex h-10 w-10 items-center justify-center rounded-full text-zinc-500 transition-all hover:bg-zinc-50 hover:text-primary"
                >
                  <ShoppingCart className="h-5 w-5" />
                  {cart.length > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white border-2 border-white">
                      {cart.length}
                    </span>
                  )}
                </button>
                <div className="h-8 w-px bg-zinc-100" />
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-xs font-bold text-zinc-900">{user?.name}</p>
                    <p className="text-[10px] font-medium text-zinc-400">ID: CNF430012171992</p>
                  </div>
                  <div className="h-9 w-9 overflow-hidden rounded-full border border-zinc-100">
                    <img src={user?.avatar} alt={user?.name} className="h-full w-full object-cover" />
                  </div>
                </div>
              </div>
            </header>
          )}

          <main className={`flex-1 overflow-y-auto no-scrollbar pb-20 lg:pb-0 ${type === 'public' ? 'mx-auto w-full max-w-7xl px-4 lg:px-10' : 'bg-background p-4 lg:p-8 pt-20 lg:pt-8'}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="mx-auto max-w-6xl"
              >
                {children}
              </motion.div>
            </AnimatePresence>
            
            {type === 'public' && <Footer />}
          </main>
        </div>
      </div>

      <BottomNavbar />
    </div>
  );
};
