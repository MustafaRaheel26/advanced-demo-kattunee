import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Button } from '../../components/Button';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const WalletBalance: React.FC = () => {
  const { user } = useAppContext();

  const history = [
    { date: '2024-03-20', type: 'Top Up', amount: 50.00, status: 'Completed', note: 'PayPal' },
    { date: '2024-03-18', type: 'Order Payment', amount: -45.00, status: 'Completed', note: 'ORD-1003' },
    { date: '2024-03-15', type: 'Order Payment', amount: -129.00, status: 'Completed', note: 'ORD-1001' },
    { date: '2024-03-10', type: 'Top Up', amount: 200.00, status: 'Completed', note: 'Credit Card' },
    { date: '2024-03-05', type: 'Refund', amount: 25.00, status: 'Completed', note: 'ORD-0998' },
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-black text-zinc-900">Wallet Balance</h2>
      
      <div className="rounded-[2rem] bg-white p-8 border border-zinc-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Current Balance</p>
            <p className="text-5xl font-black text-zinc-900 mt-1">${user.balance.toFixed(2)}</p>
          </div>
          <div className="flex gap-3">
            <Button className="h-12 rounded-xl px-8 font-black bg-primary">Top Up</Button>
            <Button variant="outline" className="h-12 rounded-xl px-8 font-black border-zinc-200 text-zinc-600">Withdraw</Button>
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] bg-white border border-zinc-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-zinc-100">
          <h3 className="text-lg font-black text-zinc-900">Transaction History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/50 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                <th className="px-8 py-4">Date</th>
                <th className="px-8 py-4">Type</th>
                <th className="px-8 py-4">Amount</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {history.map((item, i) => (
                <tr key={i} className="text-sm">
                  <td className="px-8 py-4 font-medium text-zinc-500">{item.date}</td>
                  <td className="px-8 py-4 font-bold text-zinc-900">{item.type}</td>
                  <td className={`px-8 py-4 font-black ${item.amount > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {item.amount > 0 ? '+' : ''}${Math.abs(item.amount).toFixed(2)}
                  </td>
                  <td className="px-8 py-4">
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
                      {item.status}
                    </span>
                  </td>
                  <td className="px-8 py-4 text-zinc-500">{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
