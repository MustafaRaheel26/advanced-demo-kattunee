import React from 'react';
import { Globe, ShieldCheck, Truck, Users, Sparkles, ChevronRight, Package, Zap } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { BackButton } from '../components/BackButton';
import { motion } from 'motion/react';

export const About: React.FC = () => {
  const { setCurrentPage } = useAppContext();

  return (
    <div className="space-y-24 pb-32">
      <div className="space-y-10">
        <BackButton target="home" label="Back to Home" />

        <div className="relative overflow-hidden rounded-[3rem] bg-zinc-900 py-24 text-center">
          <div className="absolute inset-0 opacity-20">
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" 
              alt="Global Logistics"
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 mx-auto max-w-3xl px-6">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary backdrop-blur-md">
              <Sparkles className="h-4 w-4" />
              Our Mission
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight text-white md:text-7xl">
              Connecting the <span className="text-primary">World</span> to China
            </h1>
            <p className="mt-8 text-xl leading-relaxed text-zinc-400">
              Katune Demo is a leading e-commerce and logistics platform that simplifies global shopping. 
              We bridge the gap between international buyers and Chinese marketplaces with seamless purchasing, 
              warehousing, and shipping solutions.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-3">
        <div className="space-y-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Globe className="h-8 w-8" />
          </div>
          <h3 className="text-2xl font-bold text-zinc-900">Global Reach</h3>
          <p className="text-lg leading-relaxed text-zinc-500">
            We operate a robust network that spans across continents, ensuring that products from China 
            can reach your doorstep, no matter where you are in the world.
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h3 className="text-2xl font-bold text-zinc-900">Secure Shopping</h3>
          <p className="text-lg leading-relaxed text-zinc-500">
            Your security is our priority. We provide secure payment gateways and rigorous quality 
            checks at our warehouse to ensure you get exactly what you ordered.
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Truck className="h-8 w-8" />
          </div>
          <h3 className="text-2xl font-bold text-zinc-900">Efficient Logistics</h3>
          <p className="text-lg leading-relaxed text-zinc-500">
            Our optimized logistics chain reduces shipping times and costs, providing you with 
            the most competitive rates and reliable delivery schedules.
          </p>
        </div>
      </div>

      <div className="rounded-[3rem] bg-zinc-50 p-12 md:p-20">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-extrabold tracking-tight text-zinc-900">Why Choose Katune?</h2>
            <div className="space-y-6">
              {[
                { icon: Package, title: 'Free Consolidation', desc: 'Combine multiple orders into one parcel to save up to 70% on shipping costs.' },
                { icon: Zap, title: 'Fast Purchasing', desc: 'Our automated system processes your orders within minutes of payment.' },
                { icon: Users, title: 'Expert Support', desc: 'Our multilingual team is available 24/7 to assist with your shopping journey.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-zinc-900">{item.title}</h4>
                    <p className="mt-1 text-zinc-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-[2rem]">
            <img 
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop" 
              alt="Our Team"
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      <div className="text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-zinc-900">Ready to start shopping?</h2>
        <p className="mt-4 text-xl text-zinc-500">Join thousands of global shoppers using Katune Demo today.</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button 
            onClick={() => setCurrentPage('shop')}
            className="h-14 w-full rounded-2xl bg-primary px-10 text-lg font-bold text-white shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95 sm:w-auto"
          >
            Explore Marketplace
          </button>
          <button 
            onClick={() => setCurrentPage('home')}
            className="h-14 w-full rounded-2xl border border-zinc-200 bg-white px-10 text-lg font-bold text-zinc-900 transition-all hover:bg-zinc-50 sm:w-auto"
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};
