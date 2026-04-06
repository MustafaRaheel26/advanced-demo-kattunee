import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface BackButtonProps {
  target?: string;
  label?: string;
}

export const BackButton: React.FC<BackButtonProps> = ({ target = 'home', label = 'Back' }) => {
  const { setCurrentPage } = useAppContext();

  return (
    <button
      onClick={() => setCurrentPage(target)}
      className="group mb-6 flex items-center gap-2 text-sm font-bold text-zinc-400 transition-all hover:text-primary"
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-50 transition-all group-hover:bg-primary group-hover:text-white">
        <ArrowLeft className="h-4 w-4" />
      </div>
      {label}
    </button>
  );
};
