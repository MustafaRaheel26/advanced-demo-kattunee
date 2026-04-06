import React, { useState } from 'react';
import { Filter, Search, SlidersHorizontal, Grid, List, ChevronDown, Sparkles } from 'lucide-react';
import { MOCK_PRODUCTS } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/Button';
import { BackButton } from '../components/BackButton';
import { useAppContext } from '../context/AppContext';
import { motion } from 'motion/react';

export const Shop: React.FC = () => {
  const { searchQuery, setSearchQuery } = useAppContext();
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Electronics', 'Fashion', 'Accessories', 'Home & Living', 'Gadgets'];

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-10 pb-20">
      <BackButton target="home" label="Back to Home" />

      {/* Header */}
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <Sparkles className="h-4 w-4" />
            Global Marketplace
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">Discover Products</h1>
          <p className="text-zinc-500">Access millions of items from top Chinese marketplaces with local support.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" className="h-12 px-6 rounded-2xl">
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>
      </div>

      {/* Categories & Sorting */}
      <div className="flex flex-col gap-6 border-b border-zinc-100 pb-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
                activeCategory === cat 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'bg-white text-zinc-500 border border-zinc-100 hover:border-zinc-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-zinc-400">
            Sort by:
            <button className="flex items-center gap-1 text-zinc-900 hover:text-primary">
              Newest Arrivals
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
          <div className="hidden sm:flex rounded-xl border border-zinc-100 bg-white p-1 shadow-sm">
            <button className="rounded-lg bg-zinc-100 p-2 text-primary">
              <Grid className="h-4 w-4" />
            </button>
            <button className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-50">
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-zinc-100">
            <Search className="h-10 w-10 text-zinc-300" />
          </div>
          <h2 className="text-2xl font-bold text-zinc-900">No products found</h2>
          <p className="mt-2 text-zinc-500">Try adjusting your search or category filters.</p>
          <Button 
            variant="ghost" 
            className="mt-6 text-primary font-bold"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('All');
            }}
          >
            Clear all filters
          </Button>
        </div>
      )}

      {/* Pagination */}
      {filteredProducts.length > 0 && (
        <div className="flex items-center justify-center gap-2 pt-10">
          <Button variant="outline" size="sm" disabled className="rounded-xl">Previous</Button>
          {[1, 2, 3].map(i => (
            <button 
              key={i} 
              className={`h-10 w-10 rounded-xl text-sm font-bold transition-all ${
                i === 1 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-zinc-500 hover:bg-zinc-100'
              }`}
            >
              {i}
            </button>
          ))}
          <Button variant="outline" size="sm" className="rounded-xl">Next</Button>
        </div>
      )}
    </div>
  );
};
