import React from 'react';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownRight, History, Plus, CreditCard } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/Button';
import { BackButton } from '../components/BackButton';
import { motion } from 'motion/react';

export const Wallet: React.FC = () => {
  const { user, transactions } = useAppContext();

  if (!user) return null;

  return (
    <div className="space-y-10 pb-20">
      <BackButton target={user?.role === 'admin' ? 'admin-dashboard' : 'dashboard'} label="Back to Dashboard" />

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">My Wallet</h1>
          <p className="mt-1 text-zinc-500">Manage your balance and view transaction history.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="h-11 px-6">
            <History className="mr-2 h-4 w-4" />
            Withdraw
          </Button>
          <Button size="sm" className="h-11 px-6">
            <Plus className="mr-2 h-4 w-4" />
            Top Up
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Balance Card */}
        <div className="lg:col-span-1">
          <div className="rounded-[2.5rem] bg-zinc-900 p-10 text-white shadow-2xl shadow-zinc-200">
            <div className="flex items-center justify-between mb-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                <WalletIcon className="h-6 w-6" />
              </div>
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="" className="h-8" />
            </div>
            
            <p className="text-sm font-bold text-zinc-400 uppercase tracking-[0.2em]">Total Balance</p>
            <h2 className="text-5xl font-extrabold mt-2">${user.balance.toFixed(2)}</h2>
            
            <div className="mt-12 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Account Holder</p>
                <p className="font-bold">{user.name}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Expires</p>
                <p className="font-bold">12/28</p>
              </div>
            </div>
          </div>
        </div>

        {/* Transaction History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-extrabold text-zinc-900">Transaction History</h3>
            <Button variant="ghost" size="sm" className="text-primary font-bold">Download CSV</Button>
          </div>

          <div className="space-y-4">
            {transactions.map((tx, i) => (
              <motion.div 
                key={tx.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between rounded-3xl border border-zinc-100 bg-white p-6 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    tx.type === 'Deposit' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                  }`}>
                    {tx.type === 'Deposit' ? <ArrowDownRight className="h-6 w-6" /> : <ArrowUpRight className="h-6 w-6" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900">{tx.type}</h4>
                    <p className="text-xs text-zinc-500">{tx.date} • {tx.id}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className={`text-lg font-extrabold ${
                    tx.type === 'Deposit' ? 'text-emerald-600' : 'text-zinc-900'
                  }`}>
                    {tx.type === 'Deposit' ? '+' : '-'}${tx.amount.toFixed(2)}
                  </p>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{tx.status}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="space-y-6">
        <h3 className="text-xl font-extrabold text-zinc-900">Payment Methods</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { type: 'Visa', last4: '4242', expiry: '12/25' },
            { type: 'Mastercard', last4: '8888', expiry: '08/26' },
          ].map((card, i) => (
            <div key={i} className="flex items-center justify-between rounded-3xl border border-zinc-100 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-50">
                  <CreditCard className="h-5 w-5 text-zinc-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-900">{card.type} •••• {card.last4}</p>
                  <p className="text-xs text-zinc-500">Expires {card.expiry}</p>
                </div>
              </div>
              <button className="text-zinc-400 hover:text-rose-500">
                <Plus className="h-4 w-4 rotate-45" />
              </button>
            </div>
          ))}
          <button className="flex items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-zinc-200 bg-zinc-50 p-6 transition-all hover:border-primary hover:bg-white">
            <Plus className="h-5 w-5 text-zinc-400" />
            <span className="text-sm font-bold text-zinc-500">Add Method</span>
          </button>
        </div>
      </div>
    </div>
  );
};
