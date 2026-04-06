import React from 'react';
import { User, Mail, Phone, MapPin, Shield, Bell, Lock, LogOut, ChevronRight, Camera, CreditCard, Globe } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/Button';
import { BackButton } from '../components/BackButton';
import { motion } from 'motion/react';

export const Profile: React.FC = () => {
  const { user, logout } = useAppContext();

  if (!user) return null;

  return (
    <div className="space-y-10 pb-20">
      <BackButton target={user?.role === 'admin' ? 'admin-dashboard' : 'dashboard'} label="Back to Dashboard" />

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">My Profile</h1>
          <p className="mt-1 text-zinc-500">Manage your personal information, security, and preferences.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="h-11 px-6" onClick={logout}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
          <Button size="sm" className="h-11 px-6">
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        {/* Profile Card */}
        <div className="lg:col-span-1 space-y-8">
          <div className="rounded-[2.5rem] border border-zinc-100 bg-white p-10 shadow-sm text-center">
            <div className="relative mx-auto h-32 w-32">
              <div className="h-full w-full overflow-hidden rounded-full bg-zinc-50 border-4 border-white shadow-xl">
                <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
              </div>
              <button className="absolute bottom-0 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/20 hover:scale-110 transition-transform">
                <Camera className="h-5 w-5" />
              </button>
            </div>
            
            <h2 className="mt-6 text-2xl font-extrabold text-zinc-900">{user.name}</h2>
            <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mt-1">{user.role}</p>
            
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-zinc-50 pt-8">
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Member Since</p>
                <p className="text-sm font-bold text-zinc-900 mt-1">Jan 2024</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Total Orders</p>
                <p className="text-sm font-bold text-zinc-900 mt-1">12 Orders</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-zinc-900 p-8 text-white shadow-2xl shadow-zinc-200">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold">Security Status</h4>
                <p className="text-xs text-zinc-400">Your account is well protected.</p>
              </div>
            </div>
            
            <div className="space-y-4">
              {[
                { label: 'Two-Factor Auth', active: true },
                { label: 'Email Verified', active: true },
                { label: 'Identity Verified', active: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm text-zinc-400">{item.label}</span>
                  <span className={`h-2 w-2 rounded-full ${item.active ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-zinc-700'}`} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="lg:col-span-2 space-y-10">
          {/* Personal Information */}
          <div className="space-y-6">
            <h3 className="text-xl font-extrabold text-zinc-900">Personal Information</h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                  <input 
                    type="text" 
                    defaultValue={user.name} 
                    className="h-12 w-full rounded-2xl border border-zinc-100 bg-white pl-12 pr-4 text-sm outline-none focus:border-primary shadow-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                  <input 
                    type="email" 
                    defaultValue={user.email} 
                    className="h-12 w-full rounded-2xl border border-zinc-100 bg-white pl-12 pr-4 text-sm outline-none focus:border-primary shadow-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                  <input 
                    type="tel" 
                    defaultValue="+1 (555) 000-0000" 
                    className="h-12 w-full rounded-2xl border border-zinc-100 bg-white pl-12 pr-4 text-sm outline-none focus:border-primary shadow-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Country/Region</label>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                  <select className="h-12 w-full rounded-2xl border border-zinc-100 bg-white pl-12 pr-4 text-sm outline-none focus:border-primary shadow-sm appearance-none">
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>Australia</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Preferences */}
          <div className="space-y-6">
            <h3 className="text-xl font-extrabold text-zinc-900">Account Preferences</h3>
            <div className="space-y-4">
              {[
                { icon: Bell, title: 'Notifications', desc: 'Manage how you receive alerts and updates.', action: 'Configure' },
                { icon: Lock, title: 'Privacy & Security', desc: 'Control your data and account security settings.', action: 'Manage' },
                { icon: CreditCard, title: 'Billing & Payments', desc: 'Update your payment methods and billing info.', action: 'Edit' },
                { icon: MapPin, title: 'Shipping Addresses', desc: 'Manage your saved delivery addresses.', action: 'View All' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between rounded-3xl border border-zinc-100 bg-white p-6 shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-50 text-zinc-400">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900">{item.title}</h4>
                      <p className="text-xs text-zinc-500">{item.desc}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary font-bold">
                    {item.action}
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
