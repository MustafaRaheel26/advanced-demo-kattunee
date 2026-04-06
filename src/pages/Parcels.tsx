import React from 'react';
import { Package, Truck, ExternalLink, Search, Filter, ChevronRight, Info, CheckCircle2, Clock, MapPin, CreditCard } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/Button';
import { BackButton } from '../components/BackButton';
import { motion } from 'motion/react';

export const Parcels: React.FC = () => {
  const { parcels, user } = useAppContext();

  return (
    <div className="space-y-10 pb-20">
      <BackButton target={user?.role === 'admin' ? 'admin-dashboard' : 'dashboard'} label="Back to Dashboard" />

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">My Parcels</h1>
          <p className="mt-1 text-zinc-500">Track your international shipments and view delivery status.</p>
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

      {/* Parcel Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-100 pb-6">
        {['All Parcels', 'Pending', 'In Transit', 'Delivered'].map((tab, i) => (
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

      <div className="space-y-8">
        {parcels.map((parcel, i) => (
          <motion.div 
            key={parcel.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="overflow-hidden rounded-[2.5rem] border border-zinc-100 bg-white shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5"
          >
            {/* Parcel Header */}
            <div className="border-b border-zinc-50 bg-zinc-50/50 px-10 py-6">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-primary shadow-sm">
                    <Truck className="h-7 w-7" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{parcel.id}</span>
                    <h3 className="text-xl font-extrabold text-zinc-900 leading-none mt-1">International Shipment</h3>
                  </div>
                </div>
                
                <div className="flex items-center gap-10">
                  <div className="text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Shipping Line</p>
                    <p className="text-sm font-bold text-zinc-900">{parcel.shippingLine}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Weight</p>
                    <p className="text-sm font-bold text-zinc-900">{parcel.weight}kg</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Total Cost</p>
                    <p className="text-sm font-bold text-zinc-900">${parcel.shippingCost.toFixed(2)}</p>
                  </div>
                  <div className={`rounded-full px-5 py-1.5 text-[10px] font-bold uppercase tracking-widest ${
                    parcel.status === 'Delivered' ? 'bg-emerald-100 text-emerald-600' : 'bg-primary/10 text-primary'
                  }`}>
                    {parcel.status}
                  </div>
                </div>
              </div>
            </div>

            {/* Parcel Content */}
            <div className="p-10">
              <div className="grid grid-cols-1 gap-16 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-10">
                  {/* Tracking Info */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Tracking Information</h4>
                      <button className="flex items-center gap-2 text-xs font-bold text-primary hover:underline">
                        Track on Carrier Site
                        <ExternalLink className="h-3 w-3" />
                      </button>
                    </div>
                    
                    <div className="relative space-y-8 pl-8 before:absolute before:left-[11px] before:top-2 before:h-[calc(100%-16px)] before:w-0.5 before:bg-zinc-100">
                      {[
                        { status: 'Arrived at Destination Country', date: '2024-03-21 14:30', active: true },
                        { status: 'Departed from Transit Hub', date: '2024-03-19 09:15', active: false },
                        { status: 'Handed over to Airline', date: '2024-03-17 22:45', active: false },
                        { status: 'Parcel Shipped from Warehouse', date: '2024-03-15 11:20', active: false },
                      ].map((step, i) => (
                        <div key={i} className="relative">
                          <div className={`absolute -left-8 top-1 h-6 w-6 rounded-full border-4 border-white shadow-sm ${
                            step.active ? 'bg-primary' : 'bg-zinc-200'
                          }`} />
                          <div>
                            <p className={`text-sm font-bold ${step.active ? 'text-zinc-900' : 'text-zinc-500'}`}>{step.status}</p>
                            <p className="text-[10px] font-bold text-zinc-400 mt-1">{step.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Items in Parcel */}
                  <div className="space-y-6">
                    <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Items in this Parcel ({parcel.items.length})</h4>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {parcel.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 rounded-2xl border border-zinc-50 p-4">
                          <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-zinc-50">
                            <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h5 className="truncate text-sm font-bold text-zinc-900">{item.name}</h5>
                            <p className="text-[10px] font-bold text-zinc-400 mt-1 uppercase tracking-widest">{item.id}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-8">
                  <div className="rounded-3xl border border-zinc-100 p-8 space-y-6">
                    <h4 className="font-bold text-zinc-900">Delivery Details</h4>
                    
                    <div className="space-y-6">
                      <div className="flex gap-4">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-zinc-50 text-zinc-400">
                          <MapPin className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Shipping Address</p>
                          <p className="text-sm font-bold text-zinc-900 mt-1 leading-relaxed">
                            John Doe<br />
                            123 Main Street, Apt 4B<br />
                            New York, NY 10001, USA
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-zinc-50 text-zinc-400">
                          <CreditCard className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Payment Method</p>
                          <p className="text-sm font-bold text-zinc-900 mt-1">Visa •••• 4242</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-zinc-50 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-500">Shipping Fee</span>
                        <span className="font-bold text-zinc-900">${parcel.shippingCost.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-500">Insurance</span>
                        <span className="font-bold text-zinc-900">$5.00</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-500">Value Added Service</span>
                        <span className="font-bold text-zinc-900">$2.50</span>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full h-12 rounded-2xl font-bold">
                      View Invoice
                    </Button>
                  </div>

                  <div className="rounded-3xl bg-emerald-50 p-8 border border-emerald-100">
                    <div className="flex items-start gap-4">
                      <CheckCircle2 className="h-6 w-6 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-sm font-bold text-emerald-600">Insurance Active</h5>
                        <p className="text-xs text-emerald-600/80 mt-1 leading-relaxed">
                          Your parcel is fully insured against loss or damage during international transit.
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
