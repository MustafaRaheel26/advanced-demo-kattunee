import React from 'react';
import { Warehouse as WarehouseIcon, Camera, PackagePlus, Info, Search, Filter, Grid, List, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/Button';
import { BackButton } from '../components/BackButton';
import { motion } from 'motion/react';

export const Warehouse: React.FC = () => {
  const { warehouse, user } = useAppContext();

  return (
    <div className="space-y-10 pb-20">
      <BackButton target={user?.role === 'admin' ? 'admin-dashboard' : 'dashboard'} label="Back to Dashboard" />

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">Warehouse</h1>
          <p className="mt-1 text-zinc-500">Manage items currently stored in our warehouse. Ready for parcel submission.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="h-11 px-6">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button size="sm" className="h-11 px-6">
            <PackagePlus className="mr-2 h-5 w-5" />
            Create Parcel
          </Button>
        </div>
      </div>

      {/* Warehouse Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {[
          { label: 'Total Items', value: warehouse.length, icon: WarehouseIcon, color: 'text-primary' },
          { label: 'QC Passed', value: warehouse.filter(i => i.qcStatus === 'Checked').length, icon: CheckCircle2, color: 'text-emerald-500' },
          { label: 'Pending QC', value: warehouse.filter(i => i.qcStatus === 'Pending').length, icon: Clock, color: 'text-amber-500' },
        ].map((stat, i) => (
          <div key={i} className="rounded-3xl border border-zinc-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-50">
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{stat.label}</p>
                <h3 className="text-2xl font-extrabold text-zinc-900">{stat.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-100 pb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Search items by name or ID..."
            className="h-11 w-full rounded-2xl border border-zinc-100 bg-white pl-12 pr-4 text-sm outline-none transition-all focus:border-primary shadow-sm"
          />
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-zinc-400">
            Sort by:
            <button className="flex items-center gap-1 text-zinc-900 hover:text-primary">
              Arrival Date
            </button>
          </div>
          <div className="hidden sm:flex rounded-xl border border-zinc-100 bg-white p-1 shadow-sm">
            <button className="rounded-lg bg-zinc-100 p-2 text-primary">
              <Grid className="h-4 w-4" />
            </button>
            <button className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-50">
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Warehouse Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {warehouse.map((item, i) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group flex flex-col overflow-hidden rounded-[2rem] border border-zinc-100 bg-white shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5"
          >
            <div className="relative aspect-square overflow-hidden bg-zinc-50">
              <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              
              <div className="absolute left-3 top-3">
                <span className={`rounded-lg px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest shadow-sm ${
                  item.qcStatus === 'Checked' ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'
                }`}>
                  QC {item.qcStatus}
                </span>
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <Button variant="secondary" size="sm" className="h-11 px-6 rounded-xl">
                  <Camera className="mr-2 h-5 w-5" />
                  View QC Photos
                </Button>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{item.id}</span>
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Arrived: {item.arrivalDate}</span>
              </div>
              <h3 className="mt-2 font-bold text-zinc-900 leading-tight">{item.name}</h3>
              
              <div className="mt-auto pt-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-6 w-6 items-center justify-center">
                    <input 
                      type="checkbox" 
                      className="peer h-6 w-6 cursor-pointer appearance-none rounded-lg border-2 border-zinc-200 bg-white transition-all checked:border-primary checked:bg-primary" 
                    />
                    <CheckCircle2 className="pointer-events-none absolute h-4 w-4 text-white opacity-0 transition-all peer-checked:opacity-100" />
                  </div>
                  <span className="text-sm font-bold text-zinc-600">Select</span>
                </div>
                
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" className="h-10 w-10 p-0 rounded-xl text-zinc-400 hover:text-primary">
                    <Info className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Storage Warning */}
      <div className="rounded-[2rem] border border-primary/10 bg-primary/5 p-8">
        <div className="flex gap-6">
          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-sm">
            <Info className="h-7 w-7" />
          </div>
          <div className="space-y-2">
            <h4 className="text-lg font-bold text-primary">Storage Information</h4>
            <p className="text-sm text-zinc-600 leading-relaxed max-w-3xl">
              Items can be stored in our warehouse for up to <span className="font-bold text-zinc-900">90 days for free</span>. After 90 days, a storage fee of $0.50 per day will apply. Make sure to submit your parcel before the free storage period ends to avoid extra charges.
            </p>
            <div className="pt-4 flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-primary font-bold p-0">View Storage Policy</Button>
              <span className="text-zinc-300">•</span>
              <Button variant="ghost" size="sm" className="text-primary font-bold p-0">Contact Warehouse</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
