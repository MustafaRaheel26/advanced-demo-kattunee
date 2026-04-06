import React from 'react';
import { LayoutGrid, ChevronRight, Sparkles, Smartphone, Shirt, Watch, Home, Zap } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { BackButton } from '../components/BackButton';
import { motion } from 'motion/react';

const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: Smartphone, count: 1240, color: 'bg-blue-500' },
  { id: 'fashion', name: 'Fashion', icon: Shirt, count: 3500, color: 'bg-pink-500' },
  { id: 'accessories', name: 'Accessories', icon: Watch, count: 890, color: 'bg-amber-500' },
  { id: 'home', name: 'Home & Living', icon: Home, count: 2100, color: 'bg-emerald-500' },
  { id: 'gadgets', name: 'Gadgets', icon: Zap, count: 1560, color: 'bg-violet-500' },
];

export const Categories: React.FC = () => {
  const { setCurrentPage } = useAppContext();

  return (
    <div className="space-y-10 pb-20">
      <BackButton target="home" label="Back to Home" />

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          <LayoutGrid className="h-4 w-4" />
          Browse Categories
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">Explore by Category</h1>
        <p className="text-zinc-500">Find exactly what you're looking for across our curated collections.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((category, index) => (
          <motion.button
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setCurrentPage('shop')}
            className="group relative overflow-hidden rounded-3xl border border-zinc-100 bg-white p-8 text-left transition-all hover:border-primary hover:shadow-xl hover:shadow-primary/5"
          >
            <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${category.color} text-white shadow-lg shadow-${category.color.split('-')[1]}-500/20`}>
              <category.icon className="h-7 w-7" />
            </div>
            
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-zinc-900 group-hover:text-primary transition-colors">{category.name}</h3>
              <p className="text-sm text-zinc-500">{category.count.toLocaleString()}+ Products Available</p>
            </div>

            <div className="absolute bottom-8 right-8 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-50 text-zinc-400 transition-all group-hover:bg-primary group-hover:text-white">
              <ChevronRight className="h-5 w-5" />
            </div>
          </motion.button>
        ))}
      </div>

      {/* Featured Collections */}
      <div className="mt-20 space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-zinc-900">Featured Collections</h2>
        </div>
        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="group relative h-64 overflow-hidden rounded-3xl bg-zinc-900">
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" 
              alt="Summer Collection"
              className="h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <span className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">New Arrival</span>
              <h3 className="text-3xl font-bold text-white">Summer Collection 2026</h3>
              <p className="mt-2 text-zinc-300">Lightweight fabrics and vibrant colors for the season.</p>
              <button 
                onClick={() => setCurrentPage('shop')}
                className="mt-6 flex w-fit items-center gap-2 font-bold text-white hover:text-primary transition-colors"
              >
                Shop Now <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="group relative h-64 overflow-hidden rounded-3xl bg-zinc-900">
            <img 
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop" 
              alt="Tech Essentials"
              className="h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <span className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Limited Edition</span>
              <h3 className="text-3xl font-bold text-white">Tech Essentials</h3>
              <p className="mt-2 text-zinc-300">The latest gadgets and accessories for your digital life.</p>
              <button 
                onClick={() => setCurrentPage('shop')}
                className="mt-6 flex w-fit items-center gap-2 font-bold text-white hover:text-primary transition-colors"
              >
                Shop Now <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
