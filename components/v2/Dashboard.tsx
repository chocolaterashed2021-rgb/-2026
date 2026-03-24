import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, TrendingDown, Zap, ArrowUpRight, ArrowDownLeft, RefreshCw, BarChart3, Info, Calendar, Clock, Bell, Calculator, Diamond, Globe, Newspaper, ChevronRight } from 'lucide-react';
import { UAE_GOLD_PRICES, UAE_GOLD_BUY_PRICES, GOLD_STATS_30D, CURRENCY } from '../../src/constants';
import { useAppContext } from '../../src/context/AppContext';

const Dashboard: React.FC<{ onNavigate?: (tab: string) => void }> = ({ onNavigate }) => {
  const { 
    marketData: contextMarketData, 
    language, 
    selectedCurrency: currency,
    setIsAnalysisOpen
  } = useAppContext();
  const isAr = language === 'ar';

  const marketData = [
    { 
      name: isAr ? 'عيار 24' : '24K Karat', 
      price: contextMarketData.gold24K.price.toLocaleString(), 
      buy: contextMarketData.gold24K.buyPrice.toLocaleString(), 
      change: contextMarketData.gold24K.change24h > 0 ? `+${contextMarketData.gold24K.change24h}%` : `${contextMarketData.gold24K.change24h}%`, 
      trend: contextMarketData.gold24K.change24h >= 0 ? 'up' : 'down', 
      color: 'text-[#D4AF37]' 
    },
    { 
      name: isAr ? 'عيار 22' : '22K Karat', 
      price: contextMarketData.gold22K.price.toLocaleString(), 
      buy: contextMarketData.gold22K.buyPrice.toLocaleString(), 
      change: contextMarketData.gold22K.change24h > 0 ? `+${contextMarketData.gold22K.change24h}%` : `${contextMarketData.gold22K.change24h}%`, 
      trend: contextMarketData.gold22K.change24h >= 0 ? 'up' : 'down', 
      color: 'text-[#D4AF37]/80' 
    },
    { 
      name: isAr ? 'عيار 21' : '21K Karat', 
      price: contextMarketData.gold21K.price.toLocaleString(), 
      buy: contextMarketData.gold21K.buyPrice.toLocaleString(), 
      change: contextMarketData.gold21K.change24h > 0 ? `+${contextMarketData.gold21K.change24h}%` : `${contextMarketData.gold21K.change24h}%`, 
      trend: contextMarketData.gold21K.change24h >= 0 ? 'up' : 'down', 
      color: 'text-[#D4AF37]/60' 
    },
    { 
      name: isAr ? 'عيار 18' : '18K Karat', 
      price: contextMarketData.gold18K.price.toLocaleString(), 
      buy: contextMarketData.gold18K.buyPrice.toLocaleString(), 
      change: contextMarketData.gold18K.change24h > 0 ? `+${contextMarketData.gold18K.change24h}%` : `${contextMarketData.gold18K.change24h}%`, 
      trend: contextMarketData.gold18K.change24h >= 0 ? 'up' : 'down', 
      color: 'text-[#D4AF37]/40' 
    },
  ];

  const stats = [
    { label: isAr ? 'أعلى سعر للأونصة (30 يوم)' : 'Ounce High (30d)', value: GOLD_STATS_30D.ounceHigh.toLocaleString(), icon: ArrowUpRight, color: 'text-emerald-500' },
    { label: isAr ? 'أقل سعر للأونصة (30 يوم)' : 'Ounce Low (30d)', value: GOLD_STATS_30D.ounceLow.toLocaleString(), icon: ArrowDownLeft, color: 'text-rose-500' },
    { label: isAr ? 'أعلى سعر لعيار 21 (30 يوم)' : '21K High (30d)', value: GOLD_STATS_30D.karat21High.toLocaleString(), icon: ArrowUpRight, color: 'text-emerald-500' },
    { label: isAr ? 'أقل سعر لعيار 21 (30 يوم)' : '21K Low (30d)', value: GOLD_STATS_30D.karat21Low.toLocaleString(), icon: ArrowDownLeft, color: 'text-rose-500' },
  ];

  const fullTable = [
    { unit: isAr ? 'عيار 24' : '24K Karat', weight: '1', sell: contextMarketData.gold24K.price, buy: contextMarketData.gold24K.buyPrice },
    { unit: isAr ? 'عيار 22' : '22K Karat', weight: '1', sell: contextMarketData.gold22K.price, buy: contextMarketData.gold22K.buyPrice },
    { unit: isAr ? 'عيار 21' : '21K Karat', weight: '1', sell: contextMarketData.gold21K.price, buy: contextMarketData.gold21K.buyPrice },
    { unit: isAr ? 'عيار 18' : '18K Karat', weight: '1', sell: contextMarketData.gold18K.price, buy: contextMarketData.gold18K.buyPrice },
    { unit: isAr ? 'عيار 14' : '14K Karat', weight: '1', sell: contextMarketData.gold14K.price, buy: contextMarketData.gold14K.buyPrice },
    { unit: isAr ? 'عيار 12' : '12K Karat', weight: '1', sell: contextMarketData.gold12K.price, buy: contextMarketData.gold12K.buyPrice },
    { unit: isAr ? 'عيار 10' : '10K Karat', weight: '1', sell: contextMarketData.gold10K.price, buy: contextMarketData.gold10K.buyPrice },
    { unit: isAr ? 'عيار 9' : '9K Karat', weight: '1', sell: contextMarketData.gold9K.price, buy: contextMarketData.gold9K.buyPrice },
    { unit: isAr ? 'عيار 8' : '8K Karat', weight: '1', sell: contextMarketData.gold8K.price, buy: contextMarketData.gold8K.buyPrice },
    { unit: isAr ? 'عيار 6' : '6K Karat', weight: '1', sell: contextMarketData.gold6K.price, buy: contextMarketData.gold6K.buyPrice },
    { unit: isAr ? 'الجنيه 24k' : '24K Gold Coin', weight: '1', sell: contextMarketData.gold24K.price * 8, buy: contextMarketData.gold24K.buyPrice * 8 },
    { unit: isAr ? 'الجنيه 21k' : '21K Gold Coin', weight: '1', sell: contextMarketData.gold21K.price * 8, buy: contextMarketData.gold21K.buyPrice * 8 },
    { unit: isAr ? 'سبيكة ذهب عيار 24' : '24K Gold Bar', weight: '2.5', sell: contextMarketData.gold24K.price * 2.5, buy: contextMarketData.gold24K.buyPrice * 2.5 },
    { unit: isAr ? 'الأونصة' : 'Ounce', weight: '1', sell: contextMarketData.gold24K.price * 31.1035, buy: contextMarketData.gold24K.buyPrice * 31.1035 },
    { unit: isAr ? 'كيلو الذهب' : 'Gold Kilo', weight: '1', sell: contextMarketData.gold24K.price * 1000, buy: contextMarketData.gold24K.buyPrice * 1000 },
  ];

  return (
    <div className="min-h-screen bg-[#05070A] pb-24 text-white">
      {/* Header */}
      <header className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center sticky top-0 z-50 bg-[#05070A]/80 backdrop-blur-md border-b border-white/5 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gold-gradient p-[1px]">
            <div className="w-full h-full bg-black rounded-xl flex items-center justify-center text-xl">
              💎
            </div>
          </div>
          <div>
            <h1 className="text-lg font-bold serif gold-text">{isAr ? 'دبي قيراط' : 'Dubai Karat'}</h1>
            <p className="text-[10px] text-gray-500 tracking-widest uppercase">{isAr ? 'الفخامة الرقمية' : 'Digital Luxury'}</p>
          </div>
        </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsAnalysisOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-500 rounded-xl border border-amber-500/20 hover:bg-amber-500/20 transition-all text-xs font-bold"
            >
              <BarChart3 size={16} />
              {isAr ? 'تحليل السوق' : 'Market Analysis'}
            </button>
            <div className="text-right">
              <p className="text-[10px] text-gray-500 uppercase">{isAr ? 'آخر تحديث' : 'Last Update'}</p>
              <p className="text-xs font-bold text-[#D4AF37]">{new Date().toLocaleString(isAr ? 'ar-AE' : 'en-US')}</p>
            </div>
          </div>
      </header>

      <main className="p-6 space-y-8">
        {/* Market Overview Hero */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            whileHover={{ y: -5 }}
            className="glass-card rounded-[2.5rem] p-8 border-[#D4AF37]/20 relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{isAr ? 'سعر الأونصة اليوم' : 'Ounce Price Today'}</span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => onNavigate?.('alerts')}
                    className="p-2 rounded-xl bg-white/5 text-gray-400 hover:text-[#D4AF37] transition-colors"
                  >
                    <Bell size={14} />
                  </button>
                  <span className={`${contextMarketData.gold24K.change24h >= 0 ? 'text-emerald-500' : 'text-rose-500'} text-xs font-bold flex items-center gap-1`}>
                    {contextMarketData.gold24K.change24h >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {Math.abs(contextMarketData.gold24K.change24h)}%
                  </span>
                </div>
              </div>
              <h2 className="text-4xl font-bold mb-2">
                {(contextMarketData.gold24K.price * 31.1035).toLocaleString()}
                <span className="text-sm ml-2 text-gray-500">{currency}</span>
              </h2>
              <p className={`text-xs ${contextMarketData.gold24K.change24h >= 0 ? 'text-emerald-500' : 'text-rose-500'} font-bold`}>
                {contextMarketData.gold24K.change24h >= 0 ? '▲' : '▼'} {(contextMarketData.gold24K.price * 31.1035 * Math.abs(contextMarketData.gold24K.change24h) / 100).toLocaleString()} {currency}
              </p>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#D4AF37]/5 rounded-full blur-3xl" />
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="glass-card rounded-[2.5rem] p-8 border-white/5 relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{isAr ? 'سعر جرام عيار 21' : '21K Gram Price'}</span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => onNavigate?.('alerts')}
                    className="p-2 rounded-xl bg-white/5 text-gray-400 hover:text-[#D4AF37] transition-colors"
                  >
                    <Bell size={14} />
                  </button>
                  <span className={`${contextMarketData.gold21K.change24h >= 0 ? 'text-emerald-500' : 'text-rose-500'} text-xs font-bold flex items-center gap-1`}>
                    {contextMarketData.gold21K.change24h >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {Math.abs(contextMarketData.gold21K.change24h)}%
                  </span>
                </div>
              </div>
              <h2 className="text-4xl font-bold mb-2">
                {contextMarketData.gold21K.price.toLocaleString()}
                <span className="text-sm ml-2 text-gray-500">{currency}</span>
              </h2>
              <p className={`text-xs ${contextMarketData.gold21K.change24h >= 0 ? 'text-emerald-500' : 'text-rose-500'} font-bold`}>
                {contextMarketData.gold21K.change24h >= 0 ? '▲' : '▼'} {(contextMarketData.gold21K.price * Math.abs(contextMarketData.gold21K.change24h) / 100).toLocaleString()} {currency}
              </p>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl" />
          </motion.div>
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-4 gap-4">
          {[
            { id: 'calculator', icon: Calculator, label: isAr ? 'حاسبة الذهب' : 'Gold Calc', color: 'bg-[#D4AF37]/10 text-[#D4AF37]' },
            { id: 'zakat', icon: Zap, label: isAr ? 'حاسبة الزكاة' : 'Zakat Calc', color: 'bg-emerald-500/10 text-emerald-500' },
            { id: 'alerts', icon: Bell, label: isAr ? 'تنبيهات' : 'Alerts', color: 'bg-orange-500/10 text-orange-500' },
            { id: 'diamond', icon: Diamond, label: isAr ? 'الألماس' : 'Diamonds', color: 'bg-blue-500/10 text-blue-500' },
          ].map((action, i) => (
            <motion.button
              key={i}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate?.(action.id)}
              className="flex flex-col items-center gap-2"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${action.color} border border-white/5`}>
                <action.icon size={24} />
              </div>
              <span className="text-[10px] text-gray-400 font-bold">{action.label}</span>
            </motion.button>
          ))}
        </section>

        {/* 30-Day Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="glass-card rounded-2xl p-4 border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <stat.icon size={14} className={stat.color} />
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">{stat.label}</span>
              </div>
              <div className="text-sm font-bold">
                {stat.value}
                <span className="text-[10px] ml-1 text-gray-500">{CURRENCY}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Price Table */}
        <section className="glass-card rounded-[2.5rem] p-8 border-white/5 overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold serif flex items-center gap-3">
              <BarChart3 className="text-[#D4AF37]" />
              {isAr ? 'أسعار الذهب في الامارات اليوم' : 'Gold Prices in UAE Today'}
            </h3>
            <div className="bg-white/5 px-3 py-1 rounded-full text-[10px] font-bold text-gray-500 uppercase">
              {isAr ? 'تحديث مباشر' : 'Live Update'}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead>
                <tr className="text-gray-500 text-xs uppercase tracking-widest border-b border-white/5">
                  <th className="pb-4 font-bold">{isAr ? 'الوحدة' : 'Unit'}</th>
                  <th className="pb-4 font-bold">{isAr ? 'الوزن' : 'Weight'}</th>
                  <th className="pb-4 font-bold">{isAr ? 'سعر البيع' : 'Sell Price'}</th>
                  <th className="pb-4 font-bold">{isAr ? 'سعر الشراء' : 'Buy Price'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {fullTable.map((row, i) => (
                  <tr key={i} className="group hover:bg-white/5 transition-colors">
                    <td className="py-4 font-bold text-sm">{row.unit}</td>
                    <td className="py-4 text-xs text-gray-500">{row.weight}</td>
                    <td className="py-4 font-bold text-[#D4AF37]">{row.sell.toLocaleString()}</td>
                    <td className="py-4 font-bold text-emerald-500">{row.buy.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Info Section */}
        <div className="bg-[#D4AF37]/10 border-l-4 border-[#D4AF37] p-6 rounded-3xl flex gap-4 items-start">
          <Info size={24} className="text-[#D4AF37] mt-1 shrink-0" />
          <div>
            <h4 className="text-lg font-bold text-[#D4AF37] mb-2">{isAr ? 'ملاحظة حول الأسعار' : 'Price Note'}</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              {isAr 
                ? 'نوفر لك أسعار الذهب المحدثة لحظة بلحظة في الإمارات العربية المتحدة بشكل مباشر لكل العيارات المختلفة. يتم تحديث البيانات لضمان دقة الأسعار في السوق الإماراتي.' 
                : 'We provide you with real-time updated gold prices in the UAE for all different karats. Data is updated to ensure price accuracy in the UAE market.'}
            </p>
          </div>
        </div>

        {/* Global Markets Section */}
        <section className="mt-12">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold text-gray-400 flex items-center gap-2">
              <Globe size={18} className="text-blue-400" />
              {isAr ? 'الأسواق العالمية' : 'Global Markets'}
            </h3>
            <button className="text-xs text-[#D4AF37]">{isAr ? 'عرض الخريطة' : 'View Map'}</button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { country: isAr ? 'الولايات المتحدة' : 'USA', price: '2,440.12', currency: 'USD', flag: '🇺🇸' },
              { country: isAr ? 'المملكة المتحدة' : 'UK', price: '1,932.45', currency: 'GBP', flag: '🇬🇧' },
              { country: isAr ? 'السعودية' : 'Saudi Arabia', price: '9,150.34', currency: 'SAR', flag: '🇸🇦' },
              { country: isAr ? 'الكويت' : 'Kuwait', price: '750.34', currency: 'KWD', flag: '🇰🇼' },
            ].map((market, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="glass-card rounded-2xl p-4 border-white/5"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xl">{market.flag}</span>
                  <span className="text-[10px] text-gray-500 font-bold uppercase">{market.currency}</span>
                </div>
                <p className="text-[10px] text-gray-400 mb-1">{market.country}</p>
                <p className="text-sm font-bold text-white">{market.price}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Market News Preview */}
        <section className="mt-12">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold text-gray-400 flex items-center gap-2">
              <Newspaper size={18} className="text-[#D4AF37]" />
              {isAr ? 'آخر الأخبار' : 'Latest News'}
            </h3>
            <button onClick={() => onNavigate?.('news')} className="text-xs text-[#D4AF37]">{isAr ? 'عرض الكل' : 'View All'}</button>
          </div>
          <div className="space-y-4">
            {[
              { title: isAr ? 'توقعات بارتفاع أسعار الذهب في الإمارات مع نهاية الربع الأول' : 'Forecasts of rising gold prices in UAE by end of Q1', time: isAr ? 'منذ ساعتين' : '2h ago' },
              { title: isAr ? 'أسعار الذهب تستقر عالمياً مع انتظار المستثمرين لاجتماع الفيدرالي' : 'Gold prices steady globally as investors await Fed meeting', time: isAr ? 'منذ 3 ساعات' : '3h ago' },
            ].map((news, i) => (
              <div key={i} className="flex gap-4 items-center p-3 bg-white/5 rounded-2xl border border-white/5 cursor-pointer hover:bg-white/10 transition-all">
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                  <Newspaper size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold line-clamp-1">{news.title}</p>
                  <p className="text-[10px] text-gray-500 mt-1">{news.time}</p>
                </div>
                <ChevronRight size={14} className="text-gray-700" />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
