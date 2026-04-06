import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Heart, ShoppingCart, Trash2, ExternalLink } from 'lucide-react';
import { Button } from '../components/Button';
import { motion } from 'motion/react';

export const Favorites: React.FC = () => {
  const { favorites, toggleFavorite, addToCart } = useAppContext();

  return (
    <div className="space-y-10 pb-20">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">My Favorites</h1>
        <p className="mt-1 text-zinc-500">Items you've saved for later.</p>
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="h-24 w-24 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-300 mb-6">
            <Heart className="h-12 w-12" />
          </div>
          <h3 className="text-xl font-bold text-zinc-900">No favorites yet</h3>
          <p className="text-zinc-500 mt-2 max-w-xs">Start exploring our shop and save items you love!</p>
          <Button className="mt-8 rounded-xl px-8 font-black bg-primary">GO SHOPPING</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {favorites.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-[2.5rem] bg-white border border-zinc-100 shadow-sm transition-all hover:shadow-xl"
            >
              <div className="aspect-square overflow-hidden bg-zinc-50">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <button 
                  onClick={() => toggleFavorite(product)}
                  className="absolute top-6 right-6 h-12 w-12 flex items-center justify-center rounded-2xl bg-white/90 backdrop-blur-md text-primary shadow-lg transition-all hover:scale-110"
                >
                  <Heart className="h-6 w-6 fill-current" />
                </button>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{product.category}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-zinc-900">4.8</span>
                    <span className="text-[10px] text-zinc-400">(124)</span>
                  </div>
                </div>
                <h3 className="text-lg font-black text-zinc-900 line-clamp-1">{product.name}</h3>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-2xl font-black text-zinc-900">${product.price}</span>
                  <Button 
                    onClick={() => addToCart(product)}
                    className="h-12 w-12 rounded-2xl bg-primary p-0 shadow-lg shadow-primary/20"
                  >
                    <ShoppingCart className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
