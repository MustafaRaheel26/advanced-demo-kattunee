import React, { useState } from 'react';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Truck, Info, Sparkles, Search, ChevronRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/Button';
import { BackButton } from '../components/BackButton';
import { motion, AnimatePresence } from 'motion/react';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, setCurrentPage } = useAppContext();
  const [selectedItems, setSelectedItems] = useState<string[]>(cart.map(i => i.id));

  const subtotal = cart.reduce((sum, item) => selectedItems.includes(item.id) ? sum + item.price * item.quantity : sum, 0);
  const shipping = subtotal > 0 ? 15.00 : 0;
  const total = subtotal + shipping;

  const toggleSelect = (id: string) => {
    setSelectedItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedItems.length === cart.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cart.map(i => i.id));
    }
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center px-6">
        <div className="relative mb-10">
          <div className="absolute -inset-4 rounded-full bg-primary/5 blur-2xl" />
          <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-zinc-50 text-zinc-300">
            <ShoppingCart className="h-14 w-14" />
          </div>
        </div>
        <h2 className="text-2xl lg:text-3xl font-extrabold text-zinc-900">Your cart is empty</h2>
        <p className="mt-4 text-sm lg:text-zinc-500 max-w-md mx-auto leading-relaxed">
          Looks like you haven't added any items yet. Explore our global marketplace to find amazing products at unbeatable prices.
        </p>
        <Button 
          className="mt-10 h-14 px-10 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20"
          onClick={() => setCurrentPage('shop')}
        >
          Start Shopping
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 lg:space-y-10 pb-32 lg:pb-20">
      <div className="hidden lg:block">
        <BackButton target="shop" label="Back to Shop" />
      </div>

      {/* Mobile Header Title */}
      <div className="flex items-center justify-between lg:hidden">
        <h1 className="text-xl font-black text-zinc-900">Cart ({cart.length})</h1>
        <div className="flex items-center gap-4">
          <Search className="h-5 w-5 text-zinc-400" />
          <button className="text-sm font-bold text-primary">Manage</button>
        </div>
      </div>

      <div className="hidden lg:flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          <ShoppingCart className="h-4 w-4" />
          Shopping Cart
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">Review Your Items</h1>
        <p className="text-zinc-500">You have {cart.length} items in your cart.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:gap-12 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4 lg:space-y-6">
          <AnimatePresence mode="popLayout">
            {cart.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="group relative flex flex-col lg:flex-row gap-4 lg:gap-6 rounded-3xl lg:rounded-[2.5rem] border border-zinc-100 bg-white p-4 lg:p-8 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5 sm:items-center"
              >
                <div className="flex items-center gap-4 flex-1">
                  {/* Checkbox */}
                  <div 
                    onClick={() => toggleSelect(item.id)}
                    className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
                      selectedItems.includes(item.id) ? 'bg-primary border-primary' : 'border-zinc-200'
                    }`}
                  >
                    {selectedItems.includes(item.id) && <div className="h-2 w-2 rounded-full bg-white" />}
                  </div>

                  <div className="h-24 w-24 lg:h-32 lg:w-32 flex-shrink-0 overflow-hidden rounded-2xl bg-zinc-50 border border-zinc-100">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm lg:text-xl font-black text-zinc-900">{item.name}</h3>
                        <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                          <span>Color: White; Size: L</span>
                          <ChevronRight className="h-3 w-3" />
                        </div>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="hidden lg:flex h-10 w-10 items-center justify-center rounded-xl text-zinc-300 transition-all hover:bg-rose-50 hover:text-rose-500"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                    
                    <div className="mt-3 lg:mt-6 flex items-center justify-between gap-4">
                      <div className="flex flex-col">
                        <p className="text-sm lg:text-2xl font-black text-primary">${item.price.toFixed(2)}</p>
                        <p className="text-[10px] font-bold text-zinc-400">Shipping: $1.19</p>
                      </div>

                      <div className="flex items-center gap-1 rounded-xl bg-zinc-50 p-1 border border-zinc-100">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 transition-all hover:bg-white hover:text-primary disabled:opacity-30"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-black text-zinc-900">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 transition-all hover:bg-white hover:text-primary"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Note Field (Mobile Only) */}
                <div className="lg:hidden">
                  <input 
                    type="text" 
                    placeholder="Add a note..." 
                    className="h-10 w-full rounded-xl border border-zinc-100 bg-zinc-50 px-4 text-[10px] font-medium outline-none focus:border-primary focus:bg-white"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="hidden lg:block rounded-[2rem] border border-zinc-100 bg-zinc-50/50 p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-primary shadow-sm">
                <Info className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-zinc-900">Purchasing Information</h4>
                <p className="mt-1 text-sm text-zinc-500 leading-relaxed">
                  Items will be purchased by our agents from the original sellers. Once they arrive at our warehouse, you will receive QC photos and can then submit them for international shipping.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary (Desktop) */}
        <div className="hidden lg:block space-y-8">
          <div className="rounded-[2.5rem] border border-zinc-100 bg-white p-10 shadow-sm">
            <h3 className="text-2xl font-extrabold text-zinc-900">Order Summary</h3>
            
            <div className="mt-10 space-y-6">
              <div className="flex items-center justify-between text-zinc-500">
                <span className="font-bold">Subtotal</span>
                <span className="font-extrabold text-zinc-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-zinc-500">
                <span className="font-bold">Purchasing Fee</span>
                <span className="font-extrabold text-emerald-600">FREE</span>
              </div>
              <div className="flex items-center justify-between text-zinc-500">
                <span className="font-bold">Estimated Shipping</span>
                <span className="font-extrabold text-zinc-900">${shipping.toFixed(2)}</span>
              </div>
              
              <div className="border-t border-zinc-100 pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-extrabold text-zinc-900">Total</span>
                  <span className="text-3xl font-extrabold text-primary">${total.toFixed(2)}</span>
                </div>
                <p className="mt-2 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Excludes international shipping fees</p>
              </div>
            </div>

            <div className="mt-10 space-y-4">
              <Button 
                className="w-full h-14 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20"
                onClick={() => setCurrentPage('dashboard')}
              >
                Proceed to Checkout
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                className="w-full h-14 rounded-2xl font-bold"
                onClick={() => setCurrentPage('shop')}
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Bottom Bar (Mobile Only) */}
      <div className="fixed bottom-16 left-0 right-0 z-[999] flex h-20 items-center justify-between border-t border-zinc-100 bg-white px-4 lg:hidden shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
        <div className="flex items-center gap-2">
          <div 
            onClick={toggleSelectAll}
            className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
              selectedItems.length === cart.length ? 'bg-primary border-primary' : 'border-zinc-200'
            }`}
          >
            {selectedItems.length === cart.length && <div className="h-2 w-2 rounded-full bg-white" />}
          </div>
          <span className="text-xs font-bold text-zinc-500">Select All</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Total</p>
            <p className="text-lg font-black text-primary">${total.toFixed(2)}</p>
          </div>
          <Button 
            className="h-12 rounded-full px-8 font-black text-sm bg-primary shadow-lg shadow-primary/20 active:scale-95 transition-all"
            onClick={() => setCurrentPage('dashboard')}
          >
            Checkout
          </Button>
        </div>
      </div>
    </div>
  );
};
