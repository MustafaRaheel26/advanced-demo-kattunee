import React, { useState } from 'react';
import { ShoppingCart, Heart, Share2, ShieldCheck, Truck, RotateCcw, Star, ChevronRight, Info, Plus, Minus, Sparkles, Package, Globe } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/Button';
import { BackButton } from '../components/BackButton';
import { motion } from 'motion/react';

export const ProductDetail: React.FC = () => {
  const { selectedProduct, addToCart, setCurrentPage } = useAppContext();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!selectedProduct) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-zinc-100">
          <Package className="h-10 w-10 text-zinc-300" />
        </div>
        <h2 className="text-2xl font-bold text-zinc-900">Product not found</h2>
        <p className="mt-2 text-zinc-500">The product you are looking for might have been removed or is unavailable.</p>
        <Button 
          variant="ghost" 
          className="mt-6 text-primary font-bold"
          onClick={() => setCurrentPage('shop')}
        >
          Back to Shop
        </Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity);
    setCurrentPage('cart');
  };

  return (
    <div className="space-y-10">
      <BackButton target="shop" label="Back to Shop" />

      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400">
        <button onClick={() => setCurrentPage('home')} className="hover:text-primary">Home</button>
        <ChevronRight className="h-3 w-3" />
        <button onClick={() => setCurrentPage('shop')} className="hover:text-primary">Shop</button>
        <ChevronRight className="h-3 w-3" />
        <span className="text-zinc-900">{selectedProduct.category}</span>
      </div>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
        {/* Product Images */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative aspect-square overflow-hidden rounded-[3rem] border border-zinc-100 bg-zinc-50 shadow-2xl shadow-zinc-200"
          >
            <img 
              src={selectedProduct.image} 
              alt={selectedProduct.name} 
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" 
            />
            {selectedProduct.discount > 0 && (
              <div className="absolute left-8 top-8">
                <span className="rounded-2xl bg-rose-500 px-6 py-2 text-sm font-extrabold text-white shadow-xl shadow-rose-500/30">
                  -{selectedProduct.discount}% OFF
                </span>
              </div>
            )}
          </motion.div>
          
          <div className="grid grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <button 
                key={i}
                onClick={() => setActiveImage(i)}
                className={`aspect-square overflow-hidden rounded-2xl border-2 transition-all ${
                  activeImage === i ? 'border-primary shadow-lg shadow-primary/10' : 'border-zinc-100 hover:border-zinc-300'
                }`}
              >
                <img src={selectedProduct.image} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col space-y-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary">
                {selectedProduct.category}
              </span>
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="h-4 w-4 fill-current" />
                <span className="text-sm font-bold text-zinc-900">{selectedProduct.rating}</span>
                <span className="text-xs text-zinc-400 font-bold">(124 Reviews)</span>
              </div>
            </div>
            
            <h1 className="text-5xl font-extrabold tracking-tight text-zinc-900 leading-tight">
              {selectedProduct.name}
            </h1>
            
            <div className="flex items-center gap-6 pt-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Current Price</span>
                <span className="text-5xl font-extrabold text-primary">${selectedProduct.price.toFixed(2)}</span>
              </div>
              {selectedProduct.originalPrice > selectedProduct.price && (
                <div className="flex flex-col self-end pb-1">
                  <span className="text-sm font-bold text-zinc-400 line-through">${selectedProduct.originalPrice.toFixed(2)}</span>
                  <span className="text-xs font-bold text-emerald-600">You save ${(selectedProduct.originalPrice - selectedProduct.price).toFixed(2)}</span>
                </div>
              )}
            </div>
          </div>

          <p className="text-lg text-zinc-500 leading-relaxed">
            Experience premium quality with our {selectedProduct.name}. Sourced directly from top manufacturers, this product offers exceptional performance and durability. Perfect for your daily needs.
          </p>

          <div className="space-y-6 pt-6 border-t border-zinc-100">
            <div className="flex items-center gap-8">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Quantity</span>
                <div className="flex items-center gap-2 rounded-2xl bg-zinc-50 p-1.5 border border-zinc-100">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-500 transition-all hover:bg-white hover:text-primary hover:shadow-sm disabled:opacity-30"
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-5 w-5" />
                  </button>
                  <span className="w-12 text-center text-lg font-extrabold text-zinc-900">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-500 transition-all hover:bg-white hover:text-primary hover:shadow-sm"
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Stock Status</span>
                <div className="flex h-14 items-center gap-2 px-6 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-sm font-bold">{selectedProduct.stock} Units Available</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button 
                className="flex-1 h-16 rounded-2xl text-lg font-bold shadow-2xl shadow-primary/20"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="mr-3 h-6 w-6" />
                Add to Cart
              </Button>
              <Button variant="outline" className="h-16 w-16 rounded-2xl p-0">
                <Heart className="h-6 w-6 text-zinc-400" />
              </Button>
              <Button variant="outline" className="h-16 w-16 rounded-2xl p-0">
                <Share2 className="h-6 w-6 text-zinc-400" />
              </Button>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-10">
            {[
              { icon: ShieldCheck, title: 'Safe Payment', desc: 'Secure checkout' },
              { icon: Truck, title: 'Fast Delivery', desc: '5-10 days' },
              { icon: RotateCcw, title: 'Easy Returns', desc: '30-day policy' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center p-4 rounded-2xl bg-zinc-50/50 border border-zinc-100">
                <item.icon className="h-6 w-6 text-primary mb-2" />
                <h4 className="text-xs font-bold text-zinc-900">{item.title}</h4>
                <p className="text-[10px] text-zinc-400 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="space-y-10 pt-16 border-t border-zinc-100">
        <div className="flex gap-10 border-b border-zinc-100">
          {['Description', 'Specifications', 'Shipping & Returns', 'Reviews'].map((tab, i) => (
            <button 
              key={tab}
              className={`pb-6 text-sm font-bold transition-all ${
                i === 0 ? 'text-primary border-b-2 border-primary' : 'text-zinc-400 hover:text-zinc-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-extrabold text-zinc-900">Product Overview</h3>
              <p className="text-zinc-500 leading-relaxed">
                This {selectedProduct.name} is meticulously crafted to meet the highest standards of quality and performance. Whether you're looking for style, functionality, or both, this product delivers on all fronts. Our sourcing agents in China have personally verified the manufacturer to ensure you receive only the best.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-bold text-zinc-900">Key Features</h4>
                <ul className="space-y-3">
                  {['Premium build quality', 'Ergonomic design', 'High-performance materials', 'Verified manufacturer'].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-zinc-500">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="font-bold text-zinc-900">What's in the Box</h4>
                <ul className="space-y-3">
                  {['Main product unit', 'User manual', 'Warranty card', 'Protective case'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-zinc-500">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="rounded-3xl bg-zinc-900 p-8 text-white shadow-2xl shadow-zinc-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <Globe className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold">Global Shipping</h4>
                  <p className="text-xs text-zinc-400">Direct from China to your door.</p>
                </div>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                We handle the entire logistics process. From purchasing at the source to international shipping and customs clearance.
              </p>
              <Button variant="secondary" className="w-full mt-6 h-12 rounded-xl font-bold">
                Estimate Shipping
              </Button>
            </div>

            <div className="rounded-3xl border border-zinc-100 p-8 space-y-6">
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-primary" />
                <h4 className="font-bold text-zinc-900">Agent Recommendation</h4>
              </div>
              <p className="text-sm text-zinc-500 leading-relaxed italic">
                "This is one of our top-selling items this month. The build quality is exceptional for the price point, and we've seen very low return rates."
              </p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-zinc-100" />
                <div>
                  <p className="text-xs font-bold text-zinc-900">Agent Zhang</p>
                  <p className="text-[10px] text-zinc-400">Senior Sourcing Expert</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
