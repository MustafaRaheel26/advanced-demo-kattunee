import React from 'react';
import { Search, Filter, ExternalLink, Package, ChevronRight, Info, Clock, CheckCircle2, Truck, Warehouse } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Timeline } from '../components/Timeline';
import { Button } from '../components/Button';
import { BackButton } from '../components/BackButton';
import { motion } from 'motion/react';

export const Orders: React.FC = () => {
  const { orders, user } = useAppContext();

  return (
    <div className="space-y-10 pb-20">
      <BackButton target={user?.role === 'admin' ? 'admin-dashboard' : 'dashboard'} label="Back to Dashboard" />

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">My Orders</h1>
          <p className="mt-1 text-zinc-500">Track and manage your purchasing orders from Chinese marketplaces.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Search by order ID or name..."
              className="h-11 w-full rounded-2xl border border-zinc-100 bg-white pl-12 pr-4 text-sm outline-none transition-all focus:border-primary shadow-sm"
            />
          </div>
          <Button variant="outline" size="sm" className="h-11 px-6">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
        </div>
      </div>

      {/* Order Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-100 pb-6">
        {['All Orders', 'Pending', 'Purchased', 'Warehouse', 'Shipped'].map((tab, i) => (
          <button
            key={tab}
            className={`rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
              i === 0 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'text-zinc-500 hover:bg-zinc-50 hover:text-primary'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-4 lg:space-y-6">
        {orders.map((order, i) => (
          <motion.div 
            key={order.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="overflow-hidden rounded-3xl lg:rounded-[2rem] border border-zinc-100 bg-white shadow-sm transition-all hover:shadow-md"
          >
            {/* Mobile Order Card */}
            <div className="block lg:hidden p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{order.id}</span>
                <div className={`rounded-full px-3 py-0.5 text-[8px] font-black uppercase tracking-widest ${
                  order.status === 'Warehouse' ? 'bg-emerald-100 text-emerald-600' : 'bg-primary/10 text-primary'
                }`}>
                  {order.status}
                </div>
              </div>
              
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl bg-zinc-50 border border-zinc-100">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="truncate text-sm font-bold text-zinc-900">{item.name}</h4>
                      <p className="text-[10px] text-zinc-500 mt-0.5">{order.date} • Qty: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-zinc-900">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Button className="w-full h-11 rounded-xl bg-primary font-black text-xs">Track Order</Button>
              </div>
            </div>

            {/* Desktop Order Header */}
            <div className="hidden lg:block border-b border-zinc-50 bg-zinc-50/50 px-8 py-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                    <Package className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{order.id}</span>
                    <h3 className="font-bold text-zinc-900 leading-none mt-1">Purchasing Order</h3>
                  </div>
                </div>
                
                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Date</p>
                    <p className="text-sm font-bold text-zinc-900">{order.date}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Total</p>
                    <p className="text-sm font-bold text-zinc-900">${order.total.toFixed(2)}</p>
                  </div>
                  <div className={`rounded-full px-4 py-1 text-[10px] font-bold uppercase tracking-widest ${
                    order.status === 'Warehouse' ? 'bg-emerald-100 text-emerald-600' : 'bg-primary/10 text-primary'
                  }`}>
                    {order.status}
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Order Content */}
            <div className="hidden lg:block p-8">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-8">
                  <div className="space-y-4">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 rounded-2xl border border-zinc-50 p-4">
                        <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-zinc-50">
                          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="truncate font-bold text-zinc-900">{item.name}</h4>
                            <span className="text-sm font-bold text-zinc-900">${item.price.toFixed(2)}</span>
                          </div>
                          <p className="text-xs text-zinc-500 mt-1">Qty: {item.quantity} • {item.category}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <button className="text-[10px] font-bold text-primary hover:underline">View Seller</button>
                            <span className="text-zinc-300">•</span>
                            <button className="text-[10px] font-bold text-primary hover:underline">Contact Agent</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-zinc-50 p-6">
                    <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-6">Order Progress</h4>
                    <Timeline currentStatus={order.status} />
                  </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                  <div className="rounded-2xl border border-zinc-100 p-6 space-y-4">
                    <h4 className="font-bold text-zinc-900">Order Information</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-500">Payment Status</span>
                        <span className="font-bold text-emerald-600">Paid</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-500">Purchasing Agent</span>
                        <span className="font-bold text-zinc-900">Agent #452</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-500">Estimated Arrival</span>
                        <span className="font-bold text-zinc-900">3-5 Days</span>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full h-10 text-xs rounded-xl">
                      View Full Details
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>

                  <div className="rounded-2xl bg-primary/5 p-6 border border-primary/10">
                    <div className="flex items-start gap-3">
                      <Info className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-sm font-bold text-primary">Agent Note</h5>
                        <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                          Your item has been purchased and is currently in transit to our warehouse. You will receive QC photos once it arrives.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
