import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Star } from 'lucide-react';

export const CreditPoints: React.FC = () => {
  const history = [
    { date: '2024-03-20', desc: 'Order Completed (ORD-1001)', points: 50, balance: 870 },
    { date: '2024-03-15', desc: 'Referral Bonus', points: 100, balance: 820 },
    { date: '2024-03-10', desc: 'Coupon Redemption', points: -30, balance: 720 },
    { date: '2024-03-01', desc: 'Sign Up Bonus', points: 200, balance: 750 },
    { date: '2024-02-20', desc: 'Order Completed (ORD-0990)', points: 50, balance: 550 },
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-black text-zinc-900">Credit Points</h2>
      
      <div className="rounded-[2rem] bg-white p-8 border border-zinc-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">
              <Star className="h-8 w-8 fill-current" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Current Points</p>
              <p className="text-5xl font-black text-zinc-900 mt-1">870</p>
            </div>
          </div>
          <p className="max-w-[200px] text-xs font-bold text-zinc-400 leading-relaxed">
            Use points to redeem coupons and discounts on your future orders.
          </p>
        </div>
      </div>

      <div className="rounded-[2rem] bg-white border border-zinc-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-zinc-100">
          <h3 className="text-lg font-black text-zinc-900">Points History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/50 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                <th className="px-8 py-4">Date</th>
                <th className="px-8 py-4">Description</th>
                <th className="px-8 py-4">Points</th>
                <th className="px-8 py-4">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {history.map((item, i) => (
                <tr key={i} className="text-sm">
                  <td className="px-8 py-4 font-medium text-zinc-500">{item.date}</td>
                  <td className="px-8 py-4 font-bold text-zinc-900">{item.desc}</td>
                  <td className={`px-8 py-4 font-black ${item.points > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {item.points > 0 ? '+' : ''}{item.points}
                  </td>
                  <td className="px-8 py-4 font-black text-zinc-900">{item.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
