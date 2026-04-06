import React from 'react';
import { 
  ArrowRight, 
  Search, 
  TrendingUp, 
  ShieldCheck, 
  Globe, 
  Clock, 
  ChevronRight, 
  Star, 
  Sparkles, 
  Zap, 
  Package, 
  Truck, 
  CreditCard,
  CheckCircle2,
  ArrowUpRight,
  Info,
  Smartphone,
  Calculator,
  MessageCircle,
  LayoutGrid,
  ZapIcon
} from 'lucide-react';
import { MOCK_PRODUCTS } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/Button';
import { useAppContext } from '../context/AppContext';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  const { setCurrentPage } = useAppContext();
  const trendingProducts = MOCK_PRODUCTS.filter(p => p.isTrending);
  const dealProducts = MOCK_PRODUCTS.filter(p => p.isDeal);

  const categories = [
    { name: 'Electronics', icon: Zap, count: '12k+', color: 'bg-blue-50 text-blue-600' },
    { name: 'Fashion', icon: ShoppingBag, count: '45k+', color: 'bg-rose-50 text-rose-600' },
    { name: 'Accessories', icon: Sparkles, count: '8k+', color: 'bg-amber-50 text-amber-600' },
    { name: 'Home & Living', icon: Package, count: '15k+', color: 'bg-emerald-50 text-emerald-600' },
    { name: 'Gadgets', icon: Globe, count: '5k+', color: 'bg-indigo-50 text-indigo-600' },
  ];

  return (
    <div className="space-y-8 lg:space-y-32 pb-20">
      {/* Mobile App Banner */}
      <div className="lg:hidden -mx-4 -mt-4 mb-6 flex items-center justify-between bg-zinc-900 px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-lg">
            <Smartphone className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-xs font-black">Katune App</p>
            <p className="text-[10px] font-bold text-zinc-400">Shop faster, save more</p>
          </div>
        </div>
        <Button size="sm" className="h-8 rounded-full px-4 text-[10px] font-black bg-primary">DOWNLOAD</Button>
      </div>

      {/* Mobile Search Bar */}
      <div className="lg:hidden space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" />
          <input 
            type="text" 
            placeholder="Search products or paste URL..." 
            className="h-14 w-full rounded-2xl bg-zinc-100 pl-12 pr-4 text-sm font-bold outline-none focus:bg-white focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl lg:rounded-[3rem] bg-zinc-900 px-6 py-12 lg:px-20 lg:py-32 text-white shadow-2xl shadow-zinc-200">
        <div className="relative z-10 grid grid-cols-1 gap-10 lg:gap-16 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6 lg:space-y-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 lg:px-6 lg:py-2 text-[10px] lg:text-sm font-bold tracking-widest text-primary backdrop-blur-md"
            >
              <Sparkles className="h-3 w-3 lg:h-4 lg:w-4" />
              GLOBAL SOURCING MADE SIMPLE
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl font-extrabold tracking-tight lg:text-8xl leading-[1] lg:leading-[0.9]"
            >
              Shop the <span className="text-primary">World</span> from Your Home.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-xl text-base lg:text-xl text-zinc-400 leading-relaxed"
            >
              Access millions of products from top Chinese marketplaces. We handle the purchasing, quality control, and international shipping.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Button 
                className="h-14 lg:h-16 px-8 lg:px-10 rounded-2xl text-base lg:text-lg font-bold shadow-2xl shadow-primary/40"
                onClick={() => setCurrentPage('shop')}
              >
                Start Shopping
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                className="hidden lg:flex h-16 px-10 rounded-2xl text-lg font-bold border-white/10 hover:bg-white/5"
              >
                How it Works
              </Button>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-square w-full rounded-[4rem] bg-gradient-to-br from-primary/20 to-transparent p-1">
              <div className="h-full w-full overflow-hidden rounded-[3.8rem] bg-zinc-800 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1000" 
                  alt="Shopping Experience" 
                  className="h-full w-full object-cover opacity-80"
                />
              </div>
              
              {/* Floating Cards */}
              <div className="absolute -left-10 top-20 rounded-3xl bg-white p-6 shadow-2xl text-zinc-900 animate-bounce-slow">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Status</p>
                    <p className="text-sm font-bold mt-1">QC Passed</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-10 bottom-20 rounded-3xl bg-white p-6 shadow-2xl text-zinc-900 animate-bounce-slow delay-300">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Truck className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Shipping</p>
                    <p className="text-sm font-bold mt-1">In Transit</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Background Elements */}
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -left-20 -bottom-20 h-96 w-96 rounded-full bg-white/5 blur-[120px]" />
      </section>

      {/* Mobile Quick Actions */}
      <section className="lg:hidden grid grid-cols-4 gap-4">
        {[
          { icon: LayoutGrid, label: 'Categories', color: 'bg-blue-50 text-blue-600' },
          { icon: ZapIcon, label: 'Flash Sale', color: 'bg-rose-50 text-rose-600' },
          { icon: Package, label: 'Warehouse', color: 'bg-amber-50 text-amber-600' },
          { icon: MessageCircle, label: 'Support', color: 'bg-emerald-50 text-emerald-600' },
        ].map((item, i) => (
          <button key={i} className="flex flex-col items-center gap-2">
            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.color} shadow-sm active:scale-95 transition-all`}>
              <item.icon className="h-7 w-7" />
            </div>
            <span className="text-[10px] font-black text-zinc-600">{item.label}</span>
          </button>
        ))}
      </section>

      {/* Mobile Estimation & Trustpilot */}
      <section className="lg:hidden grid grid-cols-2 gap-4">
        <div className="rounded-2xl bg-zinc-900 p-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Calculator className="h-4 w-4 text-primary" />
            <span className="text-xs font-black">Estimation</span>
          </div>
          <p className="text-[10px] font-bold text-zinc-400">Calculate shipping costs & time</p>
        </div>
        <div className="rounded-2xl bg-white border border-zinc-100 p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Star className="h-4 w-4 text-emerald-500 fill-emerald-500" />
            <span className="text-xs font-black">Trustpilot</span>
          </div>
          <p className="text-[10px] font-bold text-zinc-400">4.9/5 based on 50k reviews</p>
        </div>
      </section>

      {/* Trending Products */}
      <section className="space-y-6 lg:space-y-12">
        <div className="flex items-center justify-between">
          <div className="space-y-1 lg:space-y-2">
            <div className="flex items-center gap-2 text-[10px] lg:text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <TrendingUp className="h-3 w-3 lg:h-4 lg:w-4" />
              HOT THIS WEEK
            </div>
            <h2 className="text-2xl lg:text-4xl font-extrabold tracking-tight text-zinc-900">Trending Now</h2>
          </div>
          <Button variant="outline" className="hidden lg:flex h-12 px-6 rounded-2xl font-bold" onClick={() => setCurrentPage('shop')}>
            Explore Marketplace
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust Badges (Desktop Only) */}
      <section className="hidden lg:grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Globe, title: 'Global Sourcing', desc: 'Millions of products from top Chinese marketplaces.' },
          { icon: ShieldCheck, title: 'Quality Control', desc: 'Every item is inspected by our agents before shipping.' },
          { icon: Clock, title: 'Fast Logistics', desc: 'Optimized shipping lines for quick international delivery.' },
          { icon: CreditCard, title: 'Secure Payments', desc: 'Encrypted checkout and multiple payment options.' },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center text-center space-y-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-50 text-primary shadow-sm transition-all hover:scale-110 hover:bg-primary hover:text-white">
              <item.icon className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900">{item.title}</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Categories Section */}
      <section className="space-y-6 lg:space-y-12">
        <div className="flex items-center justify-between">
          <div className="space-y-1 lg:space-y-2">
            <h2 className="text-2xl lg:text-4xl font-extrabold tracking-tight text-zinc-900">Shop by Category</h2>
            <p className="hidden lg:block text-zinc-500">Explore our curated collections across various industries.</p>
          </div>
          <Button variant="ghost" className="text-primary font-bold hover:bg-primary/5 text-xs lg:text-sm">
            View All
            <ChevronRight className="ml-1 lg:ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat, i) => (
            <motion.button
              key={i}
              whileHover={{ y: -10 }}
              className="group flex flex-col items-center justify-center rounded-3xl lg:rounded-[2.5rem] border border-zinc-100 bg-white p-6 lg:p-10 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5"
              onClick={() => setCurrentPage('shop')}
            >
              <div className={`mb-4 lg:mb-6 flex h-14 w-14 lg:h-20 lg:w-20 items-center justify-center rounded-2xl lg:rounded-3xl transition-all group-hover:scale-110 ${cat.color}`}>
                <cat.icon className="h-7 w-7 lg:h-10 lg:w-10" />
              </div>
              <h3 className="text-sm lg:text-lg font-bold text-zinc-900">{cat.name}</h3>
              <p className="mt-1 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{cat.count} Items</p>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="relative overflow-hidden rounded-3xl lg:rounded-[3rem] bg-primary px-6 py-12 lg:px-20 lg:py-20 text-white shadow-2xl shadow-primary/20">
        <div className="relative z-10 flex flex-col items-center text-center lg:flex-row lg:text-left lg:justify-between">
          <div className="space-y-4 lg:space-y-6 max-w-2xl">
            <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight leading-tight">Join the Katune Community & Save Big!</h2>
            <p className="text-sm lg:text-xl text-white/80 leading-relaxed">
              Get exclusive access to flash sales, shipping discounts, and our premium sourcing network. Sign up today and get <span className="font-extrabold text-white">$20 off</span> your first international shipment.
            </p>
            <div className="flex flex-wrap gap-4 pt-4 justify-center lg:justify-start">
              <Button className="h-12 lg:h-14 px-8 lg:px-10 rounded-2xl bg-white text-primary hover:bg-zinc-100 text-sm lg:text-lg font-bold shadow-xl">
                Create Free Account
              </Button>
              <Button variant="outline" className="hidden lg:flex h-14 px-10 rounded-2xl text-lg font-bold border-white/20 hover:bg-white/10">
                Learn More
              </Button>
            </div>
          </div>
          
          <div className="mt-10 lg:mt-0 hidden lg:block">
            <div className="relative flex h-48 w-48 items-center justify-center rounded-full bg-white/10 backdrop-blur-md">
              <div className="text-center">
                <p className="text-5xl font-extrabold">20%</p>
                <p className="text-xs font-bold uppercase tracking-widest mt-1">Discount</p>
              </div>
              <div className="absolute -right-4 -top-4 h-12 w-12 rounded-full bg-amber-400 flex items-center justify-center text-zinc-900 shadow-lg">
                <Sparkles className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>
        
        {/* Abstract Shapes */}
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white/10 blur-[100px]" />
        <div className="absolute -left-20 -bottom-20 h-96 w-96 rounded-full bg-black/10 blur-[100px]" />
      </section>

      {/* Deals Section */}
      <section className="space-y-6 lg:space-y-12">
        <div className="flex items-center justify-between">
          <div className="space-y-1 lg:space-y-2">
            <div className="flex items-center gap-2 text-[10px] lg:text-xs font-bold uppercase tracking-[0.2em] text-rose-500">
              <Zap className="h-3 w-3 lg:h-4 lg:w-4" />
              FLASH DEALS
            </div>
            <h2 className="text-2xl lg:text-4xl font-extrabold tracking-tight text-zinc-900">Unbeatable Prices</h2>
          </div>
          <div className="flex items-center gap-2 lg:gap-4">
            <p className="hidden lg:block text-sm font-bold text-zinc-400">Ends in:</p>
            <div className="flex gap-1 lg:gap-2">
              {['12', '45', '30'].map((time, i) => (
                <div key={i} className="flex h-8 w-8 lg:h-10 lg:w-10 items-center justify-center rounded-lg lg:rounded-xl bg-zinc-900 text-white text-xs lg:text-base font-extrabold">
                  {time}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
          {dealProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust Section (Desktop Only) */}
      <section className="hidden lg:block rounded-[3rem] bg-zinc-50 p-16 lg:p-24">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-2 lg:items-center">
          <div className="space-y-10">
            <h2 className="text-5xl font-extrabold tracking-tight text-zinc-900 leading-tight">Why thousands of shoppers trust Katune.</h2>
            
            <div className="space-y-8">
              {[
                { title: 'Verified Sellers Only', desc: 'We only source from manufacturers with proven track records and high ratings.' },
                { title: 'Transparent Pricing', desc: 'No hidden fees. You see the exact cost of the item and shipping before you pay.' },
                { title: 'Dedicated Support', desc: 'Our multi-lingual agents are available 24/7 to help with your orders.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-white text-primary shadow-sm">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-zinc-900">{item.title}</h4>
                    <p className="mt-2 text-zinc-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <Button className="h-14 px-10 rounded-2xl font-bold">
              Read Our Reviews
              <ArrowUpRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="rounded-[2.5rem] bg-white p-8 shadow-sm">
                <p className="text-3xl font-extrabold text-primary">99%</p>
                <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mt-1">Satisfaction</p>
              </div>
              <div className="rounded-[2.5rem] bg-zinc-900 p-8 text-white shadow-xl">
                <p className="text-3xl font-extrabold">1M+</p>
                <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest mt-1">Items Shipped</p>
              </div>
            </div>
            <div className="space-y-6 pt-12">
              <div className="rounded-[2.5rem] bg-primary p-8 text-white shadow-xl">
                <p className="text-3xl font-extrabold">50k+</p>
                <p className="text-sm font-bold text-white/60 uppercase tracking-widest mt-1">Active Users</p>
              </div>
              <div className="rounded-[2.5rem] bg-white p-8 shadow-sm">
                <p className="text-3xl font-extrabold text-zinc-900">24/7</p>
                <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mt-1">Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Mock icon for Fashion
const ShoppingBag = (props: any) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);
