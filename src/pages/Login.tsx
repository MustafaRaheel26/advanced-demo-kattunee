import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, ShieldCheck, Globe, Zap } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/Button';
import { motion } from 'motion/react';

export const Login: React.FC = () => {
  const { login } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const role = email === 'admin@getuni.com' ? 'admin' : 'user';
      login(email, role);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="flex min-h-[calc(100vh-128px)] items-center justify-center py-12">
      <div className="grid w-full max-w-5xl grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Left Side - Info */}
        <div className="hidden flex-col justify-center space-y-12 lg:flex">
          <div className="space-y-6">
            <h1 className="text-5xl font-extrabold tracking-tight text-zinc-900">
              Welcome to <span className="text-primary">Katune.</span>
            </h1>
            <p className="text-xl text-zinc-500 leading-relaxed">
              Your gateway to global e-commerce. Source, purchase, and ship with confidence.
            </p>
          </div>

          <div className="space-y-6">
            {[
              { icon: ShieldCheck, title: 'Secure Purchasing', desc: 'Every transaction is protected and verified by our agents.' },
              { icon: Globe, title: 'Global Logistics', desc: 'Ship to over 100 countries with real-time tracking.' },
              { icon: Zap, title: 'Instant Support', desc: '24/7 customer service to help with your orders.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-900">{item.title}</h3>
                  <p className="text-sm text-zinc-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-[2.5rem] border border-zinc-100 bg-white p-8 shadow-2xl shadow-zinc-200/50 lg:p-12"
        >
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-3xl font-extrabold text-zinc-900">Sign In</h2>
            <p className="mt-2 text-zinc-500">Enter your credentials to access your account.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-14 w-full rounded-2xl border border-zinc-100 bg-zinc-50 pl-12 pr-4 text-sm outline-none transition-all focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/5"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Password</label>
                <button type="button" className="text-xs font-bold text-primary hover:underline">Forgot Password?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-14 w-full rounded-2xl border border-zinc-100 bg-zinc-50 pl-12 pr-4 text-sm outline-none transition-all focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/5"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="h-4 w-4 rounded border-zinc-200 text-primary focus:ring-primary" />
              <label htmlFor="remember" className="text-sm font-medium text-zinc-600">Remember me for 30 days</label>
            </div>

            <Button 
              type="submit" 
              size="lg" 
              className="h-14 w-full text-lg" 
              isLoading={isLoading}
            >
              Sign In
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-sm text-zinc-500">
              Don't have an account?{' '}
              <button className="font-bold text-primary hover:underline">Create Account</button>
            </p>
          </div>

          <div className="mt-8 rounded-2xl bg-zinc-50 p-4">
            <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Demo Credentials</p>
            <div className="space-y-1 text-xs text-zinc-600">
              <p><span className="font-bold">User:</span> any email / any password</p>
              <p><span className="font-bold">Admin:</span> admin@getuni.com / admin123</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
