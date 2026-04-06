import React from 'react';
import { Star, ShoppingCart, Eye, TrendingUp, Zap } from 'lucide-react';
import { Product } from '../types';
import { useAppContext } from '../context/AppContext';
import { Button } from './Button';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setSelectedProduct, setCurrentPage } = useAppContext();

  const handleViewDetails = () => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-100 bg-white p-2 transition-all hover:shadow-xl hover:shadow-zinc-200/50"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-zinc-50">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Badges */}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {product.discount && (
            <span className="rounded-lg bg-accent px-2 py-1 text-[10px] font-bold text-white shadow-sm">
              -{product.discount}%
            </span>
          )}
          {product.isTrending && (
            <span className="flex items-center gap-1 rounded-lg bg-primary px-2 py-1 text-[10px] font-bold text-white shadow-sm">
              <TrendingUp className="h-3 w-3" />
              TRENDING
            </span>
          )}
          {product.isDeal && (
            <span className="flex items-center gap-1 rounded-lg bg-emerald-500 px-2 py-1 text-[10px] font-bold text-white shadow-sm">
              <Zap className="h-3 w-3" />
              HOT DEAL
            </span>
          )}
        </div>

        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
          <Button 
            size="sm" 
            variant="secondary" 
            className="h-10 w-10 rounded-full p-0"
            onClick={handleViewDetails}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button 
            size="sm" 
            variant="primary" 
            className="h-10 w-10 rounded-full p-0"
            onClick={() => addToCart(product)}
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-3 flex flex-1 flex-col px-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{product.category}</span>
          <div className="flex items-center gap-1 text-[10px] font-bold text-zinc-900">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            {product.rating}
          </div>
        </div>
        
        <h3 
          className="mt-1 line-clamp-2 cursor-pointer text-sm font-bold text-zinc-900 hover:text-primary transition-colors leading-tight"
          onClick={handleViewDetails}
        >
          {product.name}
        </h3>
        
        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-zinc-900">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-xs text-zinc-400 line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          
          <div className="mt-2 flex items-center justify-between">
            <span className={`text-[10px] font-bold uppercase tracking-wider ${
              product.stock < 20 ? 'text-red-500' : 'text-zinc-400'
            }`}>
              {product.stock < 20 ? `Only ${product.stock} Left` : 'In Stock'}
            </span>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 px-3 text-[10px] font-bold text-primary hover:bg-primary/5"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
