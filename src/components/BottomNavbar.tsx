import React from 'react';
import { Home, Mail, ShoppingCart, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const BottomNavbar: React.FC = () => {
  const { currentPage, setCurrentPage, cart } = useAppContext();

  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'contact-mail', label: 'Message', icon: Mail, badge: 99 },
    { id: 'cart', label: 'Cart', icon: ShoppingCart, badge: cart.length },
    { id: 'dashboard', label: 'Account', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[1000] flex h-16 items-center justify-around border-t border-zinc-100 bg-white px-2 pb-safe lg:hidden shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
      {tabs.map((tab) => {
        const isActive = currentPage === tab.id || (tab.id === 'dashboard' && ['wallet', 'credits', 'coupons', 'profile', 'password', 'address-book', 'privilege', 'notice', 'affiliate', 'favorites', 'history', 'orders', 'warehouse', 'packages-pending', 'packages-shipped', 'packages-delivered'].includes(currentPage));
        
        return (
          <button
            key={tab.id}
            onClick={() => setCurrentPage(tab.id)}
            className="relative flex flex-1 flex-col items-center justify-center gap-1 transition-all"
          >
            <div className="relative">
              <tab.icon className={`h-6 w-6 ${isActive ? 'text-primary' : 'text-zinc-400'}`} />
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="absolute -right-2 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary px-1 text-[8px] font-bold text-white border border-white">
                  {tab.badge > 99 ? '99+' : tab.badge}
                </span>
              )}
            </div>
            <span className={`text-[10px] font-bold ${isActive ? 'text-primary' : 'text-zinc-400'}`}>
              {tab.label}
            </span>
            {isActive && (
              <div className="absolute -bottom-1 h-1 w-1 rounded-full bg-primary" />
            )}
          </button>
        );
      })}
    </nav>
  );
};
