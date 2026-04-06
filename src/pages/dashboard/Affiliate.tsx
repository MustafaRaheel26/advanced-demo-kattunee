import React from 'react';
import { Button } from '../../components/Button';
import { Share2, Users, CreditCard, Clock, Copy, CheckCircle2 } from 'lucide-react';

export const Affiliate: React.FC = () => {
  const stats = [
    { label: 'Total Referrals', value: '12', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Earned Credits', value: '240', icon: CreditCard, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { label: 'Pending Credits', value: '30', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50' },
  ];

  const referrals = [
    { username: 'user_hawk92', date: '2024-03-10', status: 'Active', commission: '20 pts' },
    { username: 'shopper_mia', date: '2024-03-05', status: 'Active', commission: '20 pts' },
    { username: 'deals_king', date: '2024-02-28', status: 'Pending', commission: '0 pts' },
  ];

  return (
    <div className="space-y-10">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-zinc-900">Affiliate Program</h2>
        <p className="text-zinc-500">Invite your friends and earn credits for every purchase they make.</p>
      </div>
      
      <div className="rounded-[2.5rem] bg-zinc-900 p-12 text-white shadow-2xl shadow-zinc-200 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-8">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-primary shadow-lg shadow-primary/20">
            <Share2 className="h-10 w-10" />
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-black">Your Referral Link</h3>
            <div className="flex gap-2 p-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
              <input 
                type="text" 
                readOnly 
                value="https://cnfinds.com/ref/cnf430012" 
                className="flex-1 bg-transparent px-4 text-sm font-bold text-white/80 outline-none"
              />
              <Button className="h-11 rounded-xl px-8 font-black bg-primary">
                <Copy className="mr-2 h-4 w-4" />
                COPY LINK
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="flex items-center gap-6 rounded-[2rem] border border-zinc-100 bg-white p-8 shadow-sm transition-all hover:shadow-md">
            <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${stat.bg} ${stat.color}`}>
              <stat.icon className="h-8 w-8" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{stat.label}</p>
              <p className="text-3xl font-black text-zinc-900 mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-[2.5rem] bg-white border border-zinc-100 shadow-sm overflow-hidden">
        <div className="p-10 border-b border-zinc-100">
          <h3 className="text-xl font-black text-zinc-900">Referred Users</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/50 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                <th className="px-10 py-6">Username</th>
                <th className="px-10 py-6">Date Joined</th>
                <th className="px-10 py-6">Status</th>
                <th className="px-10 py-6">Commission</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {referrals.map((row, i) => (
                <tr key={i} className="text-sm">
                  <td className="px-10 py-6 font-bold text-zinc-900">{row.username}</td>
                  <td className="px-10 py-6 font-medium text-zinc-500">{row.date}</td>
                  <td className="px-10 py-6">
                    <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                      row.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-10 py-6 font-black text-zinc-900">{row.commission}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
