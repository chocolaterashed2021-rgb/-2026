
import React, { useState, useEffect } from 'react';
import { Newspaper, ChevronRight, ChevronLeft, ExternalLink } from 'lucide-react';
import { Language } from '../types';

interface GoldNewsTickerProps {
  language: Language;
}

const GoldNewsTicker: React.FC<GoldNewsTickerProps> = ({ language }) => {
  const isAr = language === 'ar';
  const [currentIndex, setCurrentIndex] = useState(0);

  const news = [
    {
      title: isAr ? 'أسعار الذهب في دبي تشهد استقراراً ملحوظاً مع بداية التداولات' : 'Dubai gold prices see notable stability at start of trading',
      source: isAr ? 'دبي بيزنس' : 'Dubai Business',
      time: isAr ? 'منذ ساعتين' : '2h ago'
    },
    {
      title: isAr ? 'توقعات بارتفاع الطلب على المجوهرات في دبي خلال عطلة نهاية الأسبوع' : 'Expectations of rising jewelry demand in Dubai over the weekend',
      source: isAr ? 'أخبار الذهب' : 'Gold News',
      time: isAr ? 'منذ 4 ساعات' : '4h ago'
    },
    {
      title: isAr ? 'البنك المركزي يعلن عن تحديثات جديدة في احتياطيات الذهب' : 'Central Bank announces new updates in gold reserves',
      source: isAr ? 'الاقتصاد اليوم' : 'Economy Today',
      time: isAr ? 'منذ 6 ساعات' : '6h ago'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % news.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [news.length]);

  return (
    <div className="bg-slate-900/50 border-y border-slate-800 py-3 overflow-hidden relative group">
      <div className="max-w-7xl mx-auto px-6 flex items-center gap-4">
        <div className="flex items-center gap-2 text-amber-500 shrink-0">
          <Newspaper size={16} />
          <span className="text-[10px] font-bold uppercase tracking-widest">{isAr ? 'آخر الأخبار' : 'Latest News'}</span>
        </div>
        
        <div className="flex-1 relative h-6 overflow-hidden">
          {news.map((item, index) => (
            <div 
              key={index}
              className={`absolute inset-0 flex items-center justify-between transition-all duration-700 ${
                index === currentIndex 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-8 opacity-0'
              }`}
            >
              <p className="text-xs text-slate-300 truncate pr-4">{item.title}</p>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[10px] text-slate-500 font-bold">{item.source} • {item.time}</span>
                <ExternalLink size={12} className="text-slate-600 hover:text-amber-500 cursor-pointer transition-colors" />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => setCurrentIndex((prev) => (prev - 1 + news.length) % news.length)}
            className="p-1 hover:text-amber-500 transition-colors"
          >
            <ChevronLeft size={16} className={isAr ? 'rotate-180' : ''} />
          </button>
          <button 
            onClick={() => setCurrentIndex((prev) => (prev + 1) % news.length)}
            className="p-1 hover:text-amber-500 transition-colors"
          >
            <ChevronRight size={16} className={isAr ? 'rotate-180' : ''} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GoldNewsTicker;
