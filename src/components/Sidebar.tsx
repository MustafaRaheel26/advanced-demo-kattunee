import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Warehouse, 
  Package, 
  Wallet, 
  User, 
  Settings, 
  LogOut, 
  ChevronRight, 
  ShieldCheck,
  Users,
  BarChart3,
  Bell,
  Star,
  Mail,
  ShoppingCart,
  Heart,
  History,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Ticket,
  Lock,
  MapPin,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

export const Sidebar: React.FC = () => {
  const { currentPage, setCurrentPage, user, logout, cart } = useAppContext();
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['assets', 'settings', 'packages']);

  const toggleMenu = (menuId: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuId) ? prev.filter(id => id !== menuId) : [...prev, menuId]
    );
  };

  if (!user) return null;

  const NavItem = ({ id, label, icon: Icon, badge, subItems }: { id: string, label: string, icon: any, badge?: number | string, subItems?: { id: string, label: string, icon: any }[] }) => {
    const isActive = currentPage === id || subItems?.some(si => si.id === currentPage);
    const isExpanded = expandedMenus.includes(id);

    return (
      <div className="w-full">
        <button
          onClick={() => subItems ? toggleMenu(id) : setCurrentPage(id)}
          className={`group relative flex w-full items-center justify-between px-6 py-3 transition-all ${
            isActive && !subItems
              ? 'bg-primary/5 text-primary border-l-4 border-primary' 
              : 'text-zinc-600 hover:bg-zinc-50 hover:text-primary border-l-4 border-transparent'
          }`}
        >
          <div className="flex items-center gap-3">
            <Icon className={`h-5 w-5 ${isActive ? 'text-primary' : 'text-zinc-400 group-hover:text-primary'}`} />
            <span className={`text-sm ${isActive ? 'font-bold' : 'font-medium'}`}>{label}</span>
          </div>
          <div className="flex items-center gap-2">
            {badge !== undefined && (
              <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-white">
                {badge}
              </span>
            )}
            {subItems && (
              isExpanded ? <ChevronUp className="h-4 w-4 text-zinc-400" /> : <ChevronDown className="h-4 w-4 text-zinc-400" />
            )}
          </div>
        </button>
        
        <AnimatePresence>
          {subItems && isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-zinc-50/50"
            >
              {subItems.map((subItem) => (
                <button
                  key={subItem.id}
                  onClick={() => setCurrentPage(subItem.id)}
                  className={`flex w-full items-center gap-3 py-2.5 pl-14 pr-6 text-xs transition-all ${
                    currentPage === subItem.id 
                      ? 'font-bold text-primary' 
                      : 'font-medium text-zinc-500 hover:text-primary'
                  }`}
                >
                  <subItem.icon className="h-3.5 w-3.5" />
                  {subItem.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const isAdmin = user.role === 'admin';

  return (
    <div className="flex h-full flex-col bg-white border-r border-zinc-100 shadow-sm overflow-y-auto">
      {/* Brand Logo */}
      <div className="px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-black text-xl">K</div>
          <span className="text-xl font-black tracking-tighter text-zinc-900">
            Katune<span className="text-primary">.</span>
            {isAdmin && <span className="ml-2 text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full uppercase tracking-widest">Admin</span>}
          </span>
        </div>
      </div>

      {/* User Info */}
      <div className="px-8 py-4 mb-4">
        <div className="flex flex-col items-center text-center">
          <div className="relative h-20 w-20 mb-3">
            <div className="h-full w-full overflow-hidden rounded-full bg-zinc-100 border-4 border-white shadow-md">
              <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
            </div>
            <div className="absolute bottom-1 right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-primary text-white shadow-sm">
              <ShieldCheck className="h-3.5 w-3.5" />
            </div>
          </div>
          <h3 className="font-bold text-zinc-900">{user.name}</h3>
          <div className="mt-1 flex items-center gap-1.5">
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${isAdmin ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'}`}>
              {isAdmin ? 'System Admin' : 'Verified'}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 space-y-1">
        {isAdmin ? (
          <>
            <NavItem id="admin-dashboard" label="System Overview" icon={LayoutDashboard} />
            <NavItem id="admin-users" label="User Management" icon={Users} />
            <NavItem id="admin-orders" label="Order Control" icon={ShoppingBag} />
            <NavItem id="admin-warehouse" label="Warehouse Ops" icon={Warehouse} />
            <NavItem id="admin-parcels" label="Parcel Logistics" icon={Package} />
            <NavItem id="admin-analytics" label="Platform Analytics" icon={BarChart3} />
            <div className="my-4 px-6">
              <div className="h-px bg-zinc-100" />
            </div>
            <NavItem id="admin-settings" label="Site Settings" icon={Settings} />
            <NavItem id="notice" label="System Notices" icon={Bell} />
          </>
        ) : (
          <>
            <NavItem id="dashboard" label="User Center" icon={LayoutDashboard} />
            
            <NavItem 
              id="assets" 
              label="My Assets" 
              icon={Wallet} 
              subItems={[
                { id: 'wallet', label: 'Wallet Balance', icon: CreditCard },
                { id: 'credits', label: 'Credits/Points', icon: Star },
                { id: 'coupons', label: 'Coupons', icon: Ticket }
              ]}
            />

            {/* Assets Summary Strip */}
            <div className="mx-6 mb-2 rounded-xl bg-zinc-50 p-3">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                <span>Balance</span>
                <span className="text-zinc-900">$0.00</span>
              </div>
              <div className="mt-1 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                <span>Credits</span>
                <span className="text-zinc-900">870 pts</span>
              </div>
            </div>

            <NavItem 
              id="settings" 
              label="Account Settings" 
              icon={User} 
              subItems={[
                { id: 'profile', label: 'Profile', icon: User },
                { id: 'password', label: 'Password', icon: Lock },
                { id: 'address-book', label: 'Address Book', icon: MapPin }
              ]}
            />

            <NavItem id="privilege" label="Privilege" icon={Star} />
            <NavItem id="contact-mail" label="Contact / Mail" icon={Mail} badge={3} />
            <NavItem id="notice" label="Notice" icon={Bell} />

            <div className="my-4 px-6">
              <div className="h-px bg-zinc-100" />
            </div>

            <NavItem id="cart" label="Cart" icon={ShoppingCart} badge={cart.length} />
            <NavItem id="favorites" label="Favorites" icon={Heart} />
            <NavItem id="history" label="History" icon={History} />
            <NavItem id="orders" label="Orders" icon={ShoppingBag} badge={2} />
            <NavItem id="warehouse" label="Warehouse" icon={Warehouse} />

            <NavItem 
              id="packages" 
              label="Packages" 
              icon={Package} 
              subItems={[
                { id: 'packages-pending', label: 'Pending', icon: Clock },
                { id: 'packages-shipped', label: 'Shipped', icon: Package },
                { id: 'packages-delivered', label: 'Delivered', icon: CheckCircle2 }
              ]}
            />

            <div className="my-4 px-6">
              <div className="h-px bg-zinc-100" />
            </div>

            <NavItem id="affiliate" label="Affiliate" icon={Users} />
          </>
        )}
      </div>

      {/* Logout */}
      <div className="p-6 border-t border-zinc-50">
        <button 
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-zinc-500 transition-all hover:bg-rose-50 hover:text-rose-500"
        >
          <LogOut className="h-5 w-5" />
          <span className="text-sm font-bold">Sign Out</span>
        </button>
      </div>
    </div>
  );
};
