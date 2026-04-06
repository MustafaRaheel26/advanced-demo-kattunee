import React from 'react';
import { Button } from '../../components/Button';
import { Check, X, ShieldCheck, Sparkles, Crown } from 'lucide-react';
import { motion } from 'motion/react';

export const Privilege: React.FC = () => {
  const tiers = [
    {
      name: 'Regular',
      price: 'Free',
      icon: ShieldCheck,
      color: 'text-zinc-400',
      bg: 'bg-zinc-50',
      isCurrent: true,
      benefits: ['10% shipping discount', 'Standard support', 'Basic tracking'],
    },
    {
      name: 'Silver',
      price: '$9.99/mo',
      icon: Sparkles,
      color: 'text-primary',
      bg: 'bg-primary/5',
      isCurrent: false,
      benefits: ['14% shipping discount', 'Priority support', 'Free QC photos', 'Faster processing'],
    },
    {
      name: 'Gold',
      price: '$19.99/mo',
      icon: Crown,
      color: 'text-amber-500',
      bg: 'bg-amber-50',
      isCurrent: false,
      benefits: ['16% shipping discount', 'VIP support', 'Free QC photos', 'Dedicated agent', 'Priority shipping'],
    },
  ];

  const comparison = [
    { perk: 'Shipping Discount', regular: '10%', silver: '14%', gold: '16%' },
    { perk: 'Customer Support', regular: 'Standard', silver: 'Priority', gold: 'VIP' },
    { perk: 'QC Photos', regular: false, silver: true, gold: true },
    { perk: 'Dedicated Agent', regular: false, silver: false, gold: true },
    { perk: 'Priority Processing', regular: false, silver: true, gold: true },
  ];

  return (
    <div className="space-y-12">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-zinc-900">Membership Privilege</h2>
        <p className="text-zinc-500">Upgrade your tier to unlock exclusive benefits and save more on shipping.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {tiers.map((tier) => (
          <motion.div 
            key={tier.name} 
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className={`relative rounded-[2.5rem] bg-white p-10 border-2 transition-shadow hover:shadow-2xl hover:shadow-primary/10 ${
              tier.isCurrent ? 'border-primary shadow-lg shadow-primary/5' : 'border-zinc-100'
            }`}
          >
            {tier.isCurrent && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-[10px] font-black text-white uppercase tracking-widest">
                Current Tier
              </div>
            )}
            
            <div className={`mb-8 flex h-20 w-20 items-center justify-center rounded-3xl ${tier.bg}`}>
              <tier.icon className={`h-10 w-10 ${tier.color}`} />
            </div>

            <div className="mb-8">
              <h3 className="text-2xl font-black text-zinc-900">{tier.name}</h3>
              <p className="text-3xl font-black text-primary mt-1">{tier.price}</p>
            </div>

            <div className="space-y-4 mb-10">
              {tier.benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Check className="h-3 w-3" />
                  </div>
                  <p className="text-sm font-bold text-zinc-600">{benefit}</p>
                </div>
              ))}
            </div>

            <Button 
              className={`h-14 w-full rounded-2xl font-black transition-all active:scale-95 ${
                tier.isCurrent ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed' : 'bg-primary hover:shadow-lg hover:shadow-primary/30'
              }`}
              disabled={tier.isCurrent}
            >
              {tier.isCurrent ? 'ALREADY ACTIVE' : 'UPGRADE NOW'}
            </Button>
          </motion.div>
        ))}
      </div>

      <div className="rounded-[2.5rem] bg-white border border-zinc-100 shadow-sm overflow-hidden">
        <div className="p-10 border-b border-zinc-100">
          <h3 className="text-xl font-black text-zinc-900">Benefits Comparison</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/50 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                <th className="px-10 py-6">Perks & Benefits</th>
                <th className="px-10 py-6">Regular</th>
                <th className="px-10 py-6">Silver</th>
                <th className="px-10 py-6">Gold</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {comparison.map((row, i) => (
                <tr key={i} className="text-sm">
                  <td className="px-10 py-6 font-bold text-zinc-900">{row.perk}</td>
                  <td className="px-10 py-6">
                    {typeof row.regular === 'boolean' ? (
                      row.regular ? <Check className="h-5 w-5 text-emerald-500" /> : <X className="h-5 w-5 text-zinc-300" />
                    ) : (
                      <span className="font-bold text-zinc-600">{row.regular}</span>
                    )}
                  </td>
                  <td className="px-10 py-6">
                    {typeof row.silver === 'boolean' ? (
                      row.silver ? <Check className="h-5 w-5 text-emerald-500" /> : <X className="h-5 w-5 text-zinc-300" />
                    ) : (
                      <span className="font-bold text-zinc-600">{row.silver}</span>
                    )}
                  </td>
                  <td className="px-10 py-6">
                    {typeof row.gold === 'boolean' ? (
                      row.gold ? <Check className="h-5 w-5 text-emerald-500" /> : <X className="h-5 w-5 text-zinc-300" />
                    ) : (
                      <span className="font-bold text-zinc-600">{row.gold}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
