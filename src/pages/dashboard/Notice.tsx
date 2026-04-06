import React from 'react';
import { Info, Bell, AlertTriangle, Sparkles, Clock } from 'lucide-react';

export const Notice: React.FC = () => {
  const notices = [
    {
      id: 1,
      type: 'Info',
      title: 'Platform Maintenance',
      content: 'Scheduled maintenance on April 10, 2024 from 2:00–4:00 AM UTC. Some services may be temporarily unavailable.',
      date: '2024-04-05',
      color: 'text-blue-500',
      bg: 'bg-blue-50',
      icon: Info,
    },
    {
      id: 2,
      type: 'Promo',
      title: 'Spring Sale Event',
      content: 'Get up to 20% off on all shipping fees this April. Check your coupons for exclusive discounts.',
      date: '2024-04-01',
      color: 'text-rose-500',
      bg: 'bg-rose-50',
      icon: Sparkles,
    },
    {
      id: 3,
      type: 'Warning',
      title: 'Rate Update',
      content: 'International shipping rates have been updated due to fuel surcharges. Please review before placing orders.',
      date: '2024-03-28',
      color: 'text-amber-500',
      bg: 'bg-amber-50',
      icon: AlertTriangle,
    },
    {
      id: 4,
      type: 'Info',
      title: 'New Feature: QC Videos',
      content: 'You can now request QC videos for your warehouse items to see detailed product quality before shipping.',
      date: '2024-03-20',
      color: 'text-blue-500',
      bg: 'bg-blue-50',
      icon: Bell,
    },
  ];

  return (
    <div className="max-w-4xl space-y-8">
      <h2 className="text-2xl font-black text-zinc-900">System Notices</h2>
      
      <div className="space-y-4">
        {notices.map((notice) => (
          <div key={notice.id} className="group relative overflow-hidden rounded-[2rem] bg-white p-8 border border-zinc-100 shadow-sm transition-all hover:border-primary/20 hover:shadow-md">
            <div className="flex items-start gap-6">
              <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${notice.bg} ${notice.color}`}>
                <notice.icon className="h-7 w-7" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-black text-zinc-900">{notice.title}</h3>
                  <span className={`rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider ${notice.bg} ${notice.color}`}>
                    {notice.type}
                  </span>
                </div>
                <p className="text-sm font-medium text-zinc-500 leading-relaxed">{notice.content}</p>
                <div className="flex items-center gap-2 pt-2 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                  <Clock className="h-3 w-3" />
                  {notice.date}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
