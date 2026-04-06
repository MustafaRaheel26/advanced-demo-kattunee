import React from 'react';
import { Check, Circle } from 'lucide-react';
import { OrderStatus } from '../types';

interface TimelineProps {
  currentStatus: OrderStatus;
}

export const Timeline: React.FC<TimelineProps> = ({ currentStatus }) => {
  const steps: OrderStatus[] = ['Pending', 'Purchased', 'Warehouse', 'Parcel', 'Shipped'];
  const currentIndex = steps.indexOf(currentStatus);

  return (
    <div className="relative flex w-full items-center justify-between px-2">
      {/* Background Line */}
      <div className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-zinc-100" />
      
      {/* Progress Line */}
      <div 
        className="absolute left-0 top-1/2 h-0.5 -translate-y-1/2 bg-black transition-all duration-500"
        style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
      />

      {steps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        
        return (
          <div key={step} className="relative z-10 flex flex-col items-center gap-2">
            <div 
              className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                isCompleted 
                  ? 'bg-black border-black text-white' 
                  : isCurrent 
                    ? 'bg-white border-black text-black' 
                    : 'bg-white border-zinc-200 text-zinc-300'
              }`}
            >
              {isCompleted ? <Check className="h-4 w-4" /> : <div className={`h-2 w-2 rounded-full ${isCurrent ? 'bg-black' : 'bg-transparent'}`} />}
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-wider ${
              isCurrent ? 'text-black' : 'text-zinc-400'
            }`}>
              {step}
            </span>
          </div>
        );
      })}
    </div>
  );
};
