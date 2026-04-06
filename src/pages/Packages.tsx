import React, { useState } from 'react';
import { Package, Search, Filter, Truck, Clock, CheckCircle2, ChevronRight, Info } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/Button';
import { motion } from 'motion/react';

export const Packages: React.FC<{ initialTab?: string }> = ({ initialTab = 'All' }) => {
  const { parcels, user } = useAppContext();
  const [activeTab, setActiveTab] = useState(initialTab);

  const tabs = [
    { id: 'All', label: 'All Packages', icon: Package },
    { id: 'Pending', label: 'Pending', icon: Clock },
    { id: 'Shipped', label: 'Shipped', icon: Truck },
    { id: 'Delivered', label: 'Delivered', icon: CheckCircle2 },
  ];

  const filteredParcels = activeTab === 'All' 
    ? parcels 
    : parcels.filter(p => p.status === activeTab);

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">My Packages</h1>
          <p className="mt-1 text-zinc-500">Track and manage your international shipments.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Search by tracking number..."
              className="h-11 w-full rounded-2xl border border-zinc-100 bg-white pl-12 pr-4 text-sm outline-none transition-all focus:border-primary shadow-sm"
            />
          </div>
          <Button variant="outline" size="sm" className="h-11 px-6">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-100 pb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
              activeTab === tab.id 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'text-zinc-500 hover:bg-zinc-50 hover:text-primary'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {filteredParcels.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="h-24 w-24 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-300 mb-6">
              <Package className="h-12 w-12" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900">No packages found</h3>
            <p className="text-zinc-500 mt-2 max-w-xs">You don't have any packages in this status yet.</p>
          </div>
        ) : (
          filteredParcels.map((parcel, i) => (
            <motion.div 
              key={parcel.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="overflow-hidden rounded-[2rem] border border-zinc-100 bg-white shadow-sm transition-all hover:shadow-md"
            >
              <div className="border-b border-zinc-50 bg-zinc-50/50 px-8 py-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                      <Truck className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{parcel.id}</span>
                      <h3 className="font-bold text-zinc-900 leading-none mt-1">International Shipment</h3>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-8">
                    <div className="text-center">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Carrier</p>
                      <p className="text-sm font-bold text-zinc-900">{parcel.carrier}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Weight</p>
                      <p className="text-sm font-bold text-zinc-900">{parcel.weight}kg</p>
                    </div>
                    <div className={`rounded-full px-4 py-1 text-[10px] font-bold uppercase tracking-widest ${
                      parcel.status === 'Delivered' ? 'bg-emerald-100 text-emerald-600' : 'bg-primary/10 text-primary'
                    }`}>
                      {parcel.status}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-zinc-50 flex items-center justify-center text-zinc-400">
                      <Package className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-zinc-900">Contains {parcel.itemsCount} items</p>
                      <p className="text-xs text-zinc-500">Destination: {parcel.destination}</p>
                    </div>
                  </div>
                  <Button variant="outline" className="h-10 text-xs rounded-xl px-6">
                    Track Package
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
