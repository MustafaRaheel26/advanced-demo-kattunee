import React, { useState } from 'react';
import { Button } from '../../components/Button';
import { MapPin, Phone, User, Edit2, Trash2, Plus } from 'lucide-react';

export const AddressBook: React.FC = () => {
  const [isAdding, setIsAdding] = useState(false);

  const addresses = [
    {
      id: 1,
      name: 'John Doe',
      phone: '+1 555-0123',
      address: '123 Main Street, Apt 4B, New York, NY 10001, United States',
      isDefault: true,
    },
  ];

  return (
    <div className="max-w-4xl space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-zinc-900">Address Book</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {addresses.map((addr) => (
          <div key={addr.id} className="relative rounded-[2rem] bg-white p-8 border border-zinc-100 shadow-sm transition-all hover:border-primary/20 hover:shadow-md">
            <div className="flex items-start justify-between mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/5 text-primary">
                <MapPin className="h-6 w-6" />
              </div>
              <div className="flex gap-2">
                <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-50 text-zinc-400 transition-all hover:bg-primary/10 hover:text-primary">
                  <Edit2 className="h-4 w-4" />
                </button>
                <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-50 text-zinc-400 transition-all hover:bg-rose-50 hover:text-rose-500">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-zinc-400" />
                <p className="text-sm font-bold text-zinc-900">{addr.name}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-zinc-400" />
                <p className="text-sm font-bold text-zinc-900">{addr.phone}</p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-zinc-400 shrink-0 mt-1" />
                <p className="text-sm font-medium text-zinc-500 leading-relaxed">{addr.address}</p>
              </div>
            </div>

            {addr.isDefault && (
              <div className="mt-6">
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Default Address</span>
              </div>
            )}
          </div>
        ))}

        {!isAdding ? (
          <button 
            onClick={() => setIsAdding(true)}
            className="flex flex-col items-center justify-center gap-4 rounded-[2rem] border-2 border-dashed border-zinc-200 bg-zinc-50/30 p-8 transition-all hover:border-primary/40 hover:bg-white hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-zinc-400 shadow-sm">
              <Plus className="h-6 w-6" />
            </div>
            <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest">Add New Address</p>
          </button>
        ) : (
          <div className="rounded-[2rem] bg-white p-8 border border-primary/20 shadow-lg">
            <h3 className="text-lg font-black text-zinc-900 mb-6">New Address</h3>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsAdding(false); }}>
              <input type="text" placeholder="Full Name" className="h-12 w-full rounded-xl border border-zinc-100 bg-zinc-50 px-4 text-sm font-bold outline-none focus:border-primary focus:bg-white" />
              <input type="tel" placeholder="Phone Number" className="h-12 w-full rounded-xl border border-zinc-100 bg-zinc-50 px-4 text-sm font-bold outline-none focus:border-primary focus:bg-white" />
              <textarea placeholder="Full Address" rows={3} className="w-full rounded-xl border border-zinc-100 bg-zinc-50 p-4 text-sm font-bold outline-none focus:border-primary focus:bg-white resize-none" />
              <div className="flex gap-3 pt-2">
                <Button className="h-12 flex-1 rounded-xl font-black bg-primary">SAVE ADDRESS</Button>
                <Button variant="outline" className="h-12 rounded-xl px-6 font-black border-zinc-200 text-zinc-600" onClick={() => setIsAdding(false)}>CANCEL</Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
