import React from 'react';
import { Button } from '../../components/Button';
import { Lock } from 'lucide-react';

export const PasswordSettings: React.FC = () => {
  return (
    <div className="max-w-md space-y-8">
      <h2 className="text-2xl font-black text-zinc-900">Security Settings</h2>
      
      <div className="rounded-[2rem] bg-white p-8 border border-zinc-100 shadow-sm">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-500 mb-8">
          <Lock className="h-8 w-8" />
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Current Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="h-12 w-full rounded-xl border border-zinc-100 bg-zinc-50 px-4 text-sm font-bold outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">New Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="h-12 w-full rounded-xl border border-zinc-100 bg-zinc-50 px-4 text-sm font-bold outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Confirm New Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="h-12 w-full rounded-xl border border-zinc-100 bg-zinc-50 px-4 text-sm font-bold outline-none focus:border-primary focus:bg-white"
            />
          </div>

          <div className="pt-4">
            <Button className="h-12 w-full rounded-xl font-black bg-primary">UPDATE PASSWORD</Button>
            <p className="mt-4 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
              Password must be at least 8 characters long.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
