import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Newspaper, Globe, TrendingUp, Clock, ChevronRight, Share2, Bookmark } from 'lucide-react';
import { GOLD_NEWS } from '../../src/constants';
import { useAppContext } from '../../src/context/AppContext';

const NewsUI: React.FC = () => {
  const { language } = useAppContext();
  const isAr = language === 'ar';
  const [activeCategory, setActiveCategory] = useState(isAr ? 'الكل' : 'All');
  const categories = isAr ? ['الكل', 'الإمارات', 'الخليج', 'العالم'] : ['All', 'UAE', 'Gulf', 'World'];

  const filteredNews = activeCategory === (isAr ? 'الكل' : 'All')
    ? GOLD_NEWS 
    : GOLD_NEWS.filter(news => news.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#05070A] pb-24 text-white p-6" dir={isAr ? 'rtl' : 'ltr'}>
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold serif gold-text">{isAr ? 'أخبار الذهب' : 'Gold News'}</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-1">
            {isAr ? 'تغطية شاملة للأسواق العالمية والمحلية' : 'Comprehensive coverage of global and local markets'}
          </p>
        </div>
        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#D4AF37]">
          <Newspaper size={22} />
        </div>
      </header>

      {/* Categories */}
      <div className="flex gap-3 mb-8 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
              activeCategory === cat 
                ? 'gold-gradient text-black shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
                : 'bg-white/5 border border-white/10 text-gray-400'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured News */}
      {activeCategory === (isAr ? 'الكل' : 'All') && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative rounded-[2.5rem] overflow-hidden mb-8 group cursor-pointer"
        >
          <img 
            src={GOLD_NEWS[0].image} 
            alt="Featured" 
            className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 bg-[#D4AF37] text-black text-[10px] font-bold rounded-full">
                {isAr ? 'خبر عاجل' : 'Breaking News'}
              </span>
              <span className="text-[10px] text-gray-300 flex items-center gap-1">
                <Clock size={10} /> {GOLD_NEWS[0].time}
              </span>
            </div>
            <h2 className="text-xl font-bold mb-2 leading-tight">{GOLD_NEWS[0].title}</h2>
            <p className="text-xs text-gray-400">{GOLD_NEWS[0].source}</p>
          </div>
        </motion.div>
      )}

      {/* News List */}
      <div className="space-y-6">
        {filteredNews.map((news, i) => (
          <motion.div
            key={news.id}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="flex gap-4 items-center group cursor-pointer"
          >
            <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
              <img 
                src={news.image} 
                alt={news.title} 
                className="w-full h-full object-cover transition-transform group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-[#D4AF37] font-bold">{news.category}</span>
                <div className="flex gap-2">
                  <Bookmark size={14} className="text-gray-600 hover:text-[#D4AF37]" />
                  <Share2 size={14} className="text-gray-600 hover:text-[#D4AF37]" />
                </div>
              </div>
              <h3 className="text-sm font-bold leading-snug mb-2 group-hover:text-[#D4AF37] transition-colors line-clamp-2">
                {news.title}
              </h3>
              <div className="flex items-center gap-3 text-[10px] text-gray-500">
                <span>{news.source}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock size={10} /> {news.time}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Market Sentiment */}
      <section className="mt-12">
        <h3 className="text-sm font-bold text-gray-400 mb-6 flex items-center gap-2">
          <TrendingUp size={18} className="text-emerald-500" />
          {isAr ? 'نبض السوق' : 'Market Sentiment'}
        </h3>
        <div className="glass-card rounded-3xl p-6 border-white/5 bg-emerald-500/5">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold">{isAr ? 'توقعات المحللين (24 ساعة)' : 'Analyst Forecasts (24h)'}</span>
            <span className="text-xs text-emerald-500 font-bold">{isAr ? 'إيجابي جداً' : 'Very Positive'}</span>
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden flex">
            <div className="h-full bg-emerald-500 w-[75%]" />
            <div className="h-full bg-gray-500 w-[15%]" />
            <div className="h-full bg-red-500 w-[10%]" />
          </div>
          <div className="flex justify-between mt-4">
            <div className="text-center">
              <p className="text-[10px] text-gray-500">{isAr ? 'شراء' : 'Buy'}</p>
              <p className="text-xs font-bold text-emerald-500">75%</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-gray-500">{isAr ? 'حياد' : 'Neutral'}</p>
              <p className="text-xs font-bold text-gray-400">15%</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-gray-500">{isAr ? 'بيع' : 'Sell'}</p>
              <p className="text-xs font-bold text-red-500">10%</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsUI;
