import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Warehouse, 
  Package, 
  Wallet, 
  User, 
  Settings, 
  LogOut, 
  ShieldCheck,
  Users,
  BarChart3,
  Bell,
  Star,
  Mail,
  ShoppingCart,
  Heart,
  History,
  CreditCard,
  Ticket,
  Lock,
  MapPin,
  Clock,
  CheckCircle2,
  X
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose }) => {
  const { setCurrentPage, user, logout, cart } = useAppContext();

  if (!user) return null;

  const isAdmin = user.role === 'admin';

  const NavItem = ({ id, label, icon: Icon, badge }: { id: string, label: string, icon: any, badge?: number | string }) => (
    <button
      onClick={() => {
        setCurrentPage(id);
        onClose();
      }}
      className="flex w-full items-center justify-between px-6 py-4 transition-all hover:bg-zinc-50 active:bg-zinc-100"
    >
      <div className="flex items-center gap-4">
        <Icon className="h-5 w-5 text-zinc-400" />
        <span className="text-sm font-bold text-zinc-900">{label}</span>
      </div>
      {badge !== undefined && (
        <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-white">
          {badge}
        </span>
      )}
    </button>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[1001] bg-black/50 backdrop-blur-sm lg:hidden"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 z-[1002] w-[80%] max-w-sm bg-white shadow-2xl lg:hidden overflow-y-auto no-scrollbar"
          >
            {/* Header */}
            <div className="relative bg-zinc-900 p-8 text-white">
              <button 
                onClick={onClose}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-all active:scale-90"
              >
                <X className="h-5 w-5" />
              </button>
              
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16">
                  <div className="h-full w-full overflow-hidden rounded-full border-2 border-white/20 bg-zinc-800 shadow-lg">
                    <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white shadow-sm">
                    <ShieldCheck className="h-3 w-3" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-black tracking-tight">{user.name}</h3>
                    <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[8px] font-black uppercase tracking-widest text-white">Verified</span>
                  </div>
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">ID: CNF430012171992</p>
                </div>
              </div>

              {/* Assets Strip */}
              <div className="mt-8 flex gap-3">
                <div className="flex flex-1 flex-col rounded-2xl bg-white/5 p-3">
                  <span className="text-[8px] font-bold uppercase tracking-widest text-white/40">Balance</span>
                  <span className="text-sm font-black">$0.00</span>
                </div>
                <div className="flex flex-1 flex-col rounded-2xl bg-white/5 p-3">
                  <span className="text-[8px] font-bold uppercase tracking-widest text-white/40">Credits</span>
                  <span className="text-sm font-black">870 pts</span>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="py-4">
              {isAdmin ? (
                <>
                  <NavItem id="admin-dashboard" label="System Overview" icon={LayoutDashboard} />
                  <NavItem id="admin-users" label="User Management" icon={Users} />
                  <NavItem id="admin-orders" label="Order Control" icon={ShoppingBag} />
                  <NavItem id="admin-warehouse" label="Warehouse Ops" icon={Warehouse} />
                  <NavItem id="admin-parcels" label="Parcel Logistics" icon={Package} />
                  <NavItem id="admin-analytics" label="Platform Analytics" icon={BarChart3} />
                  <div className="my-2 px-6"><div className="h-px bg-zinc-100" /></div>
                  <NavItem id="admin-settings" label="Site Settings" icon={Settings} />
                  <NavItem id="notice" label="System Notices" icon={Bell} />
                </>
              ) : (
                <>
                  <NavItem id="dashboard" label="User Center" icon={LayoutDashboard} />
                  <div className="my-2 px-6"><div className="h-px bg-zinc-100" /></div>
                  
                  <p className="px-6 py-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">My Assets</p>
                  <NavItem id="wallet" label="Wallet Balance" icon={CreditCard} />
                  <NavItem id="credits" label="Credits/Points" icon={Star} />
                  <NavItem id="coupons" label="Coupons" icon={Ticket} />
                  
                  <div className="my-2 px-6"><div className="h-px bg-zinc-100" /></div>
                  <p className="px-6 py-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Account Settings</p>
                  <NavItem id="profile" label="Profile" icon={User} />
                  <NavItem id="password" label="Password" icon={Lock} />
                  <NavItem id="address-book" label="Address Book" icon={MapPin} />
                  
                  <div className="my-2 px-6"><div className="h-px bg-zinc-100" /></div>
                  <NavItem id="privilege" label="Privilege" icon={Star} />
                  <NavItem id="contact-mail" label="Contact / Mail" icon={Mail} badge={3} />
                  <NavItem id="notice" label="Notice" icon={Bell} />
                  
                  <div className="my-2 px-6"><div className="h-px bg-zinc-100" /></div>
                  <NavItem id="cart" label="Cart" icon={ShoppingCart} badge={cart.length} />
                  <NavItem id="favorites" label="Favorites" icon={Heart} />
                  <NavItem id="history" label="History" icon={History} />
                  <NavItem id="orders" label="Orders" icon={ShoppingBag} badge={2} />
                  <NavItem id="warehouse" label="Warehouse" icon={Warehouse} />
                  <NavItem id="packages-pending" label="Packages" icon={Package} />
                  <NavItem id="affiliate" label="Affiliate" icon={Users} />
                </>
              )}
            </div>

            {/* Logout */}
            <div className="mt-4 border-t border-zinc-100 p-6">
              <button 
                onClick={() => {
                  logout();
                  onClose();
                }}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-zinc-500 transition-all active:bg-rose-50 active:text-rose-500"
              >
                <LogOut className="h-5 w-5" />
                <span className="text-sm font-bold">Sign Out</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
