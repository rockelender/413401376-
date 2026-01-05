
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import TrialModal from '../components/TrialModal';
import { PRODUCTS } from '../constants';
import { SubCategory, Product } from '../types';
import { Language, translations } from '../translations';

interface HomeProps {
  onAddToCart?: (product: Product) => void;
  language: Language;
  isLoggedIn?: boolean;
}

const Home: React.FC<HomeProps> = ({ onAddToCart, language, isLoggedIn }) => {
  const [activeCategory, setActiveCategory] = useState<SubCategory | 'All'>('All');
  const [trialProduct, setTrialProduct] = useState<Product | null>(null);
  const t = translations[language].home;
  const heroT = translations[language].hero;
  
  const plugins = PRODUCTS.filter(p => p.category === 'PLUGIN');
  const filteredPlugins = activeCategory === 'All' 
    ? plugins 
    : plugins.filter(p => p.subCategory === activeCategory);

  const categories: (SubCategory | 'All')[] = ['All', 'Vocal', 'Guitar', 'Bass', 'Archetype', 'Multivoicer', 'Synth'];

  return (
    <div className="w-full bg-white">
      {/* Cinematic Light Hero */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-[#f9f9f9]">
        <div className="container mx-auto px-10 flex flex-col lg:flex-row items-center justify-between">
          <div className="z-10 text-center lg:text-left">
            <span className="text-[11px] font-black tracking-[0.4em] uppercase text-gray-400 mb-6 block">{heroT.newRelease}</span>
            <h1 className="text-6xl lg:text-[100px] font-black tracking-tighter mb-8 leading-[0.85] text-black uppercase italic">
              {heroT.title1} <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{heroT.title2}</span>
            </h1>
            <p className="text-gray-500 mb-12 text-lg font-light tracking-wide max-w-md leading-relaxed">
              {heroT.description}
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start">
              <Link to="/products">
                <Button size="lg" className="rounded-full shadow-2xl">{heroT.explore}</Button>
              </Link>
            </div>
          </div>
          <div className="mt-12 lg:mt-0 relative flex justify-center">
            <img 
              src={PRODUCTS.find(p => p.id === 'cortex-prime')?.image}
              className="w-[650px] h-auto object-contain drop-shadow-[0_40px_100px_rgba(0,0,0,0.1)] grayscale hover:grayscale-0 transition-all duration-1000"
              alt="Neural DSP Hardware"
            />
          </div>
        </div>
      </section>

      {/* Plugins Section (from screenshot style) */}
      <section className="py-32 container mx-auto px-10 lg:px-20">
        <div className="flex flex-col mb-20">
          <h2 className="text-8xl font-black tracking-tighter text-black mb-12 uppercase italic">{t.plugins}</h2>
          
          {/* Category Filter Pills - Modern Minimalist */}
          <div className="flex flex-wrap gap-4 overflow-x-auto pb-4 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-10 py-4 rounded-xl text-[12px] font-black tracking-widest uppercase transition-all duration-300 min-w-max ${
                  activeCategory === cat 
                  ? 'bg-black text-white shadow-2xl scale-105' 
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Plugin Grid - Using fixed gap and ensuring alignment */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 lg:gap-x-16 gap-y-32">
          {filteredPlugins.map(plugin => (
            <ProductCard 
              key={plugin.id} 
              product={plugin} 
              onAddToCart={onAddToCart} 
              onFreeTrial={(p) => setTrialProduct(p)}
              language={language}
              isLoggedIn={isLoggedIn}
            />
          ))}
        </div>
      </section>

      {/* Trust & Technology Section */}
      <section className="bg-black py-40 text-white overflow-hidden relative">
        <div className="container mx-auto px-10 relative z-10">
          <div className="max-w-4xl mb-24">
            <h3 className="text-5xl font-black italic tracking-tighter uppercase mb-8">{t.unmatchedPrecision}</h3>
            <p className="text-gray-400 text-xl font-light leading-relaxed">
              {t.techDesc}
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="space-y-4 group">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mb-8 group-hover:border-blue-500 transition-colors">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
              </div>
              <h4 className="text-sm font-black tracking-widest uppercase">{t.nativePerf}</h4>
              <p className="text-gray-400 text-sm font-light leading-relaxed">{t.nativePerfDesc}</p>
            </div>
            <div className="space-y-4 group">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mb-8 group-hover:border-purple-500 transition-colors">
                <div className="w-2 h-2 rounded-full bg-purple-500" />
              </div>
              <h4 className="text-sm font-black tracking-widest uppercase">{t.artistCurated}</h4>
              <p className="text-gray-400 text-sm font-light leading-relaxed">{t.artistCuratedDesc}</p>
            </div>
            <div className="space-y-4 group">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mb-8 group-hover:border-white transition-colors">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>
              <h4 className="text-sm font-black tracking-widest uppercase">{t.constantUpdates}</h4>
              <p className="text-gray-400 text-sm font-light leading-relaxed">{t.constantUpdatesDesc}</p>
            </div>
          </div>
        </div>
      </section>

      <TrialModal 
        isOpen={!!trialProduct} 
        product={trialProduct} 
        onClose={() => setTrialProduct(null)}
        language={language}
      />
    </div>
  );
};

export default Home;
