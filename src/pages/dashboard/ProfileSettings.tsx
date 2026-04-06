import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Button } from '../../components/Button';
import { Camera } from 'lucide-react';

export const ProfileSettings: React.FC = () => {
  const { user } = useAppContext();

  if (!user) return null;

  return (
    <div className="max-w-2xl space-y-8">
      <h2 className="text-2xl font-black text-zinc-900">Profile Settings</h2>
      
      <div className="rounded-[2rem] bg-white p-8 border border-zinc-100 shadow-sm">
        <div className="flex flex-col items-center gap-4 mb-10">
          <div className="relative group">
            <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-white bg-zinc-100 shadow-lg">
              <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
            </div>
            <button className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 text-white opacity-0 transition-opacity group-hover:opacity-100">
              <Camera className="h-8 w-8" />
            </button>
          </div>
          <button className="text-sm font-bold text-primary hover:underline">Change Photo</button>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Username</label>
              <input 
                type="text" 
                defaultValue="cnfinds" 
                className="h-12 w-full rounded-xl border border-zinc-100 bg-zinc-50 px-4 text-sm font-bold outline-none focus:border-primary focus:bg-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Full Name</label>
              <input 
                type="text" 
                defaultValue={user.name} 
                className="h-12 w-full rounded-xl border border-zinc-100 bg-zinc-50 px-4 text-sm font-bold outline-none focus:border-primary focus:bg-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Email Address</label>
              <input 
                type="email" 
                defaultValue="kature137@gmail.com" 
                readOnly 
                className="h-12 w-full rounded-xl border border-zinc-100 bg-zinc-50/50 px-4 text-sm font-bold text-zinc-400 outline-none cursor-not-allowed"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Phone Number</label>
              <input 
                type="tel" 
                placeholder="+1 (555) 000-0000" 
                className="h-12 w-full rounded-xl border border-zinc-100 bg-zinc-50 px-4 text-sm font-bold outline-none focus:border-primary focus:bg-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Country</label>
              <select className="h-12 w-full rounded-xl border border-zinc-100 bg-zinc-50 px-4 text-sm font-bold outline-none focus:border-primary focus:bg-white appearance-none">
                <option>United States</option>
                <option>United Kingdom</option>
                <option>Canada</option>
                <option>Australia</option>
                <option>Germany</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Date of Birth</label>
              <input 
                type="date" 
                className="h-12 w-full rounded-xl border border-zinc-100 bg-zinc-50 px-4 text-sm font-bold outline-none focus:border-primary focus:bg-white"
              />
            </div>
          </div>

          <div className="pt-6">
            <Button className="h-12 w-full rounded-xl font-black bg-primary">SAVE CHANGES</Button>
          </div>
        </form>
      </div>
    </div>
  );
};
