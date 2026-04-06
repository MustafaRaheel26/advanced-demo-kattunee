import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Warehouse, 
  Package, 
  Wallet, 
  ChevronRight, 
  Star,
  Ticket,
  Heart,
  History,
  Plus,
  ArrowRight,
  Search,
  Filter,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/Button';
import { motion, AnimatePresence } from 'motion/react';

export const Dashboard: React.FC = () => {
  const { user, setCurrentPage } = useAppContext();
  const [couponTab, setCouponTab] = useState('Available');

  if (!user) return null;

  const coupons = [
    { id: 'C1', title: '$10 OFF', desc: 'Minimum spend $100', expiry: '2024-12-31', status: 'Available' },
    { id: 'C2', title: '15% OFF', desc: 'Shipping fee discount', expiry: '2024-12-31', status: 'Available' },
    { id: 'C3', title: '$5 OFF', desc: 'No minimum spend', expiry: '2024-12-31', status: 'Available' },
    { id: 'C4', title: '$20 OFF', desc: 'Minimum spend $200', expiry: '2024-11-30', status: 'Used' },
  ];

  return (
    <div className="space-y-6 lg:space-y-8 pb-12">
      {/* User Info Strip */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between bg-white rounded-3xl lg:rounded-[2rem] p-6 lg:p-8 border border-zinc-100 shadow-sm">
        <div className="flex items-center gap-4 lg:gap-6">
          <div className="relative h-20 w-20 lg:h-24 lg:w-24">
            <div className="h-full w-full overflow-hidden rounded-full border-4 border-white bg-zinc-100 shadow-md">
              <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
            </div>
            <div className="absolute bottom-1 right-1 h-5 w-5 rounded-full border-2 border-white bg-orange-500 shadow-sm" />
          </div>
          <div className="space-y-0.5 lg:space-y-1">
            <div className="flex items-center gap-2 lg:gap-3">
              <h2 className="text-xl lg:text-2xl font-black text-zinc-900">cnfinds</h2>
              <span className="rounded-full bg-emerald-100 px-2 lg:px-3 py-0.5 text-[8px] lg:text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Activated</span>
            </div>
            <p className="text-xs lg:text-sm font-bold text-zinc-400">ID: CNF430012171992</p>
            <p className="text-xs lg:text-sm font-medium text-zinc-500">kature137@gmail.com</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Balance Card */}
          <div className="flex flex-1 min-w-0 lg:min-w-[240px] flex-col justify-between rounded-2xl lg:rounded-3xl bg-zinc-50 p-5 lg:p-6 border border-zinc-100">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Balance</p>
              <p className="text-2xl lg:text-3xl font-black text-zinc-900">$0.00</p>
            </div>
            <div className="mt-4 flex gap-2">
              <Button size="sm" className="h-9 flex-1 rounded-xl bg-primary px-4 text-xs font-bold" onClick={() => setCurrentPage('wallet')}>Top Up</Button>
              <Button size="sm" variant="outline" className="h-9 flex-1 rounded-xl px-4 text-xs font-bold border-zinc-200 text-zinc-600">Reimburse</Button>
            </div>
          </div>
          {/* Credits Card */}
          <div className="flex flex-1 min-w-0 lg:min-w-[200px] flex-col justify-between rounded-2xl lg:rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 p-5 lg:p-6 text-white shadow-lg shadow-orange-200">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Credits</p>
              <p className="text-2xl lg:text-3xl font-black">870 pts</p>
            </div>
            <div className="mt-4">
              <Button size="sm" className="h-9 w-full lg:w-auto rounded-xl bg-white/20 px-4 text-xs font-bold backdrop-blur-md hover:bg-white/30" onClick={() => setCurrentPage('credits')}>Detail</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Coupon Section */}
      <div className="rounded-3xl lg:rounded-[2rem] border border-zinc-100 bg-white p-6 lg:p-8 shadow-sm">
        <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h3 className="text-lg lg:text-xl font-black text-zinc-900">Redeem Coupon</h3>
            <p className="text-xs lg:text-sm text-zinc-500">Enter your code below to claim your discount.</p>
          </div>
          <div className="flex flex-col sm:flex-row max-w-md flex-1 gap-2">
            <input 
              type="text" 
              placeholder="Enter coupon code..." 
              className="h-12 w-full rounded-xl border border-zinc-100 bg-zinc-50 px-4 text-sm outline-none focus:border-primary focus:bg-white"
            />
            <Button className="h-12 rounded-xl px-8 font-black">EXCHANGE</Button>
          </div>
        </div>

        <div className="mb-6 flex items-center gap-2 border-b border-zinc-100 overflow-x-auto no-scrollbar">
          {['Available', 'Used', 'Expired'].map(tab => (
            <button
              key={tab}
              onClick={() => setCouponTab(tab)}
              className={`relative whitespace-nowrap px-4 lg:px-6 py-3 text-xs lg:text-sm font-bold transition-all ${
                couponTab === tab ? 'text-primary' : 'text-zinc-400 hover:text-zinc-600'
              }`}
            >
              {tab} Coupon
              {couponTab === tab && (
                <motion.div layoutId="couponTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {coupons.filter(c => couponTab === 'Available' ? c.status === 'Available' : c.status === couponTab).map((coupon) => (
            <motion.div 
              key={coupon.id} 
              whileHover={{ y: -4 }}
              className="group relative flex overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-sm transition-all hover:shadow-xl hover:border-primary/20"
            >
              {/* Left Side - Discount Info */}
              <div className="flex flex-[2.5] flex-col justify-between p-6 bg-gradient-to-br from-white to-zinc-50/50">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-black text-primary">{coupon.title}</span>
                    <div className="h-1.5 w-1.5 rounded-full bg-zinc-200" />
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Store Coupon</span>
                  </div>
                  <p className="text-sm font-bold text-zinc-900">{coupon.desc}</p>
                </div>
                
                <div className="flex items-center gap-4 mt-6">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Valid Until</span>
                    <span className="text-xs font-bold text-zinc-600">{coupon.expiry}</span>
                  </div>
                  <div className="h-8 w-px bg-zinc-100" />
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Code</span>
                    <span className="text-xs font-mono font-bold text-primary">{coupon.id}</span>
                  </div>
                </div>
              </div>

              {/* Perforated Divider */}
              <div className="relative flex flex-col items-center justify-between py-2">
                <div className="h-4 w-4 -translate-y-4 rounded-full bg-zinc-50 border border-zinc-100" />
                <div className="h-full w-px border-l-2 border-dashed border-zinc-100" />
                <div className="h-4 w-4 translate-y-4 rounded-full bg-zinc-50 border border-zinc-100" />
              </div>

              {/* Right Side - Action */}
              <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50/30 p-4 group-hover:bg-primary/5 transition-colors">
                <Button 
                  size="sm" 
                  variant={coupon.status === 'Available' ? 'default' : 'outline'} 
                  disabled={coupon.status !== 'Available'}
                  className={`rounded-xl px-4 py-6 text-[10px] font-black transition-all active:scale-95 ${
                    coupon.status === 'Available' 
                      ? 'bg-primary hover:shadow-lg hover:shadow-primary/20' 
                      : 'bg-zinc-100 text-zinc-400 border-none'
                  }`}
                >
                  {coupon.status === 'Available' ? 'USE NOW' : coupon.status.toUpperCase()}
                </Button>
                {coupon.status === 'Available' && (
                  <p className="mt-2 text-[8px] font-bold text-zinc-400 uppercase tracking-tighter">T&C Apply</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
