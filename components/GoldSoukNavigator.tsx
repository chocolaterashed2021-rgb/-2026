
import React, { useState } from 'react';
import { MapPin, Navigation, ShoppingBag, Info, Star, Search, Filter, Phone, Clock } from 'lucide-react';
import { Language } from '../types';

interface GoldSoukNavigatorProps {
  language: Language;
}

const GoldSoukNavigator: React.FC<GoldSoukNavigatorProps> = ({ language }) => {
  const isAr = language === 'ar';
  const [searchQuery, setSearchQuery] = useState('');

  const locations = [
    {
      id: 1,
      name: isAr ? 'سوق الذهب القديم (ديرة)' : 'Old Gold Souk (Deira)',
      type: isAr ? 'تاريخي' : 'Historical',
      rating: 4.8,
      desc: isAr ? 'القلب النابض لتجارة الذهب في دبي، يضم أكثر من 300 متجر.' : 'The heart of gold trade in Dubai, featuring over 300 retailers.',
      tags: [isAr ? 'سبائك' : 'Bullion', isAr ? 'مجوهرات تقليدية' : 'Traditional Jewelry'],
      image: 'https://picsum.photos/seed/souk1/400/200'
    },
    {
      id: 2,
      name: isAr ? 'مركز الذهب والألماس' : 'Gold & Diamond Park',
      type: isAr ? 'حديث' : 'Modern',
      rating: 4.6,
      desc: isAr ? 'وجهة عصرية للتصاميم المخصصة والألماس الفاخر على شارع الشيخ زايد.' : 'Modern destination for custom designs and fine diamonds on Sheikh Zayed Road.',
      tags: [isAr ? 'ألماس' : 'Diamonds', isAr ? 'تصميم خاص' : 'Custom Design'],
      image: 'https://picsum.photos/seed/souk2/400/200'
    },
    {
      id: 3,
      name: isAr ? 'سوق الذهب في دبي مول' : 'The Dubai Mall Gold Souk',
      type: isAr ? 'فاخر' : 'Luxury',
      rating: 4.9,
      desc: isAr ? 'تجربة تسوق فاخرة تجمع بين العمارة العربية التقليدية وأرقى الماركات.' : 'Luxury shopping experience blending traditional Arabic architecture with top brands.',
      tags: [isAr ? 'ماركات عالمية' : 'Global Brands', isAr ? 'ساعات' : 'Watches'],
      image: 'https://picsum.photos/seed/souk3/400/200'
    }
  ];

  const tips = [
    { title: isAr ? 'ساوم دائماً' : 'Always Bargain', desc: isAr ? 'سعر الذهب ثابت، لكن "المصنعية" قابلة للتفاوض.' : 'Gold price is fixed, but "making charges" are negotiable.' },
    { title: isAr ? 'اطلب الفاتورة' : 'Ask for Invoice', desc: isAr ? 'تأكد من وجود تفاصيل العيار والوزن والسعر.' : 'Ensure karat, weight, and price details are included.' },
    { title: isAr ? 'تحقق من الختم' : 'Check the Stamp', desc: isAr ? 'كل قطعة ذهب في دبي يجب أن تحمل ختماً رسمياً.' : 'Every piece of gold in Dubai must have an official stamp.' }
  ];

  const t = {
    title: isAr ? 'دليل أسواق الذهب في دبي' : 'Dubai Gold Souk Navigator',
    subtitle: isAr ? 'اكتشف أفضل الوجهات لشراء الذهب والمجوهرات' : 'Discover the best destinations for gold and jewelry',
    search: isAr ? 'ابحث عن سوق أو منطقة...' : 'Search for a souk or area...',
    bargaining: isAr ? 'أسرار المساومة' : 'Bargaining Secrets',
    visit: isAr ? 'زيارة الموقع' : 'Visit Location',
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white serif flex items-center gap-3">
            <MapPin className="text-amber-500" />
            {t.title}
          </h2>
          <p className="text-slate-500 text-sm mt-1">{t.subtitle}</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
        <input 
          type="text"
          placeholder={t.search}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl pl-12 pr-6 py-4 text-white focus:outline-none focus:border-amber-500/50 backdrop-blur-md"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {locations.map((loc) => (
            <div key={loc.id} className="glass-card rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-amber-500/20 transition-all group flex flex-col md:flex-row h-auto md:h-64">
              <div className="md:w-2/5 h-48 md:h-full overflow-hidden">
                <img src={loc.image} alt={loc.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="md:w-3/5 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full">{loc.type}</span>
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star size={14} fill="currentColor" />
                      <span className="text-xs font-bold">{loc.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{loc.name}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{loc.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {loc.tags.map((tag, i) => (
                      <span key={i} className="text-[8px] font-bold text-slate-400 border border-slate-800 px-2 py-1 rounded-lg">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-6">
                  <button className="flex-1 py-3 bg-amber-500 text-slate-950 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all">
                    <Navigation size={16} />
                    {t.visit}
                  </button>
                  <button className="p-3 bg-slate-800 text-slate-400 rounded-xl hover:text-white transition-all">
                    <Phone size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8 rounded-[2.5rem] border border-amber-500/20 bg-amber-500/5 space-y-6">
            <h3 className="text-xl font-bold serif text-white flex items-center gap-2">
              <ShoppingBag className="text-amber-500" />
              {t.bargaining}
            </h3>
            <div className="space-y-6">
              {tips.map((tip, i) => (
                <div key={i} className="space-y-2">
                  <h4 className="text-sm font-bold text-amber-500">{tip.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{tip.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 bg-slate-950/50 border border-slate-800 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-amber-500">
              <Clock size={18} />
              <span className="text-xs font-bold uppercase tracking-widest">{isAr ? 'أوقات العمل' : 'Opening Hours'}</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-500">{isAr ? 'السبت - الخميس' : 'Sat - Thu'}</span>
                <span className="text-white">10:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-500">{isAr ? 'الجمعة' : 'Friday'}</span>
                <span className="text-white">4:00 PM - 10:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoldSoukNavigator;
