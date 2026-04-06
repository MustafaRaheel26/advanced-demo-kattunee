import React from 'react';
import { History as HistoryIcon, Search, Filter, ExternalLink, Package, ChevronRight, Info, Clock, CheckCircle2, Truck, Warehouse } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/Button';
import { motion } from 'motion/react';

export const History: React.FC = () => {
  const { orders, user } = useAppContext();

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">Order History</h1>
          <p className="mt-1 text-zinc-500">View and manage your past orders and transactions.</p>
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

      <div className="space-y-6">
        {orders.map((order, i) => (
          <motion.div 
            key={order.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="overflow-hidden rounded-[2rem] border border-zinc-100 bg-white shadow-sm transition-all hover:shadow-md"
          >
            <div className="border-b border-zinc-50 bg-zinc-50/50 px-8 py-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                    <HistoryIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{order.id}</span>
                    <h3 className="font-bold text-zinc-900 leading-none mt-1">Order Completed</h3>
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
                  <div className="rounded-full bg-emerald-100 px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-600">
                    Completed
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-4 overflow-hidden">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="inline-block h-12 w-12 rounded-full ring-4 ring-white overflow-hidden bg-zinc-50">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-zinc-900">{order.items.length} Items</p>
                    <p className="text-xs text-zinc-500">Delivered successfully to your address.</p>
                  </div>
                </div>
                <Button variant="outline" className="h-10 text-xs rounded-xl px-6">
                  Reorder Items
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
