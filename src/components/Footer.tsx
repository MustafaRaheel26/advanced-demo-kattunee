import React from 'react';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Globe, 
  CreditCard,
  ChevronRight
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Button } from './Button';

export const Footer: React.FC = () => {
  const { setCurrentPage } = useAppContext();

  const footerLinks = [
    {
      title: 'Company',
      links: [
        { label: 'About Us', id: 'about' },
        { label: 'Careers', id: 'home' },
        { label: 'Press', id: 'home' },
        { label: 'Blog', id: 'home' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', id: 'home' },
        { label: 'Shipping Info', id: 'home' },
        { label: 'Returns', id: 'home' },
        { label: 'Contact Us', id: 'home' },
      ],
    },
    {
      title: 'Services',
      links: [
        { label: 'Purchasing', id: 'shop' },
        { label: 'Quality Control', id: 'home' },
        { label: 'Warehousing', id: 'home' },
        { label: 'International Shipping', id: 'home' },
      ],
    },
  ];

  return (
    <footer className="relative mt-32 overflow-hidden bg-zinc-900 pt-24 pb-12 text-white">
      <div className="mx-auto max-w-7xl px-10 lg:px-20">
        {/* Newsletter Section */}
        <div className="relative z-10 grid grid-cols-1 gap-16 border-b border-white/5 pb-24 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-extrabold tracking-tight leading-tight">Stay updated with the latest deals.</h2>
            <p className="text-lg text-zinc-400 max-w-md">Subscribe to our newsletter and get exclusive offers delivered to your inbox.</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="h-16 w-full rounded-2xl bg-white/5 pl-12 pr-4 text-sm outline-none border border-white/10 focus:border-primary transition-all"
              />
            </div>
            <Button className="h-16 px-10 rounded-2xl font-bold shadow-xl shadow-primary/20">
              Subscribe
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="relative z-10 grid grid-cols-1 gap-16 py-24 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-8">
            <button 
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-2 text-3xl font-extrabold tracking-tighter text-white"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/20">
                <Sparkles className="h-7 w-7" />
              </div>
              GetUni<span className="text-primary">.</span>
            </button>
            <p className="text-lg text-zinc-400 leading-relaxed max-w-sm">
              Your premier gateway to global e-commerce. We simplify international shopping by handling purchasing, quality control, and logistics.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <button key={i} className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-zinc-400 transition-all hover:bg-primary hover:text-white hover:scale-110">
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </div>
          </div>

          {footerLinks.map((section, i) => (
            <div key={i} className="space-y-8">
              <h4 className="text-xs font-bold text-white uppercase tracking-[0.2em]">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link, j) => (
                  <li key={j}>
                    <button 
                      onClick={() => setCurrentPage(link.id as any)}
                      className="group flex items-center gap-2 text-sm text-zinc-400 transition-all hover:text-white"
                    >
                      <ChevronRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="relative z-10 flex flex-col items-center justify-between gap-10 border-t border-white/5 pt-12 lg:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-8 text-xs font-bold text-zinc-500 uppercase tracking-widest">
            <p>© 2024 GetUni Demo. All Rights Reserved.</p>
            <button className="hover:text-white transition-colors">Privacy Policy</button>
            <button className="hover:text-white transition-colors">Terms of Service</button>
            <button className="hover:text-white transition-colors">Cookie Policy</button>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Secure Payments
            </div>
            <div className="flex gap-3 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-4" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-5" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/1200px-PayPal.svg.png" alt="PayPal" className="h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[150px]" />
      <div className="absolute -left-40 -bottom-40 h-[600px] w-[600px] rounded-full bg-white/5 blur-[150px]" />
    </footer>
  );
};
