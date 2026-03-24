
import React, { useState } from 'react';
import { BookOpen, Clock, ExternalLink, TrendingUp, TrendingDown, X, ChevronRight, Share2 } from 'lucide-react';
import { Language } from '../types';

interface MarketNewsProps {
  language: Language;
}

interface NewsItem {
  id: string;
  title: { ar: string; en: string };
  content: { ar: string; en: string };
  time: { ar: string; en: string };
  category: { ar: string; en: string };
  impact: 'neutral' | 'bullish' | 'bearish';
  source: string;
  image: string;
}

const NEWS_ITEMS: NewsItem[] = [
  {
    id: '1',
    title: {
      ar: 'أسعار الذهب في دبي تسجل استقراراً ملحوظاً مع بداية التداولات الأسبوعية',
      en: 'Dubai gold prices record notable stability at the start of weekly trading'
    },
    content: {
      ar: 'شهدت أسواق الذهب في دبي استقراراً في الأسعار مع افتتاح التداولات الأسبوعية، حيث استقر عيار 24 عند مستويات قريبة من 250 درهماً للجرام. يأتي هذا الاستقرار وسط ترقب المستثمرين لبيانات التضخم الأمريكية التي قد تؤثر على قرارات الفيدرالي القادمة بشأن أسعار الفائدة.',
      en: 'Dubai gold markets saw price stability as weekly trading opened, with 24K gold steadying near 250 AED per gram. This stability comes as investors await US inflation data that could influence the Federal Reserve\'s upcoming interest rate decisions.'
    },
    time: { ar: 'منذ ساعتين', en: '2h ago' },
    category: { ar: 'أخبار السوق', en: 'Market News' },
    impact: 'neutral',
    source: 'Dubai Financial',
    image: 'https://picsum.photos/seed/gold1/800/400'
  },
  {
    id: '2',
    title: {
      ar: 'توقعات بارتفاع الطلب على السبائك الذهبية في الربع القادم',
      en: 'Expectations of rising demand for gold bars in the next quarter'
    },
    content: {
      ar: 'يتوقع محللون ماليون في دبي زيادة في الطلب على السبائك والعملات الذهبية بنسبة 15% خلال الربع القادم. يعزو الخبراء هذا التوجه إلى رغبة المستثمرين في التحوط ضد التقلبات الجيوسياسية العالمية، مما يجعل الذهب الملاذ الآمن المفضل في المنطقة.',
      en: 'Financial analysts in Dubai expect a 15% increase in demand for gold bars and coins during the next quarter. Experts attribute this trend to investors\' desire to hedge against global geopolitical fluctuations, making gold the preferred safe haven in the region.'
    },
    time: { ar: 'منذ 5 ساعات', en: '5h ago' },
    category: { ar: 'تحليل', en: 'Analysis' },
    impact: 'bullish',
    source: 'Market Insights',
    image: 'https://picsum.photos/seed/gold2/800/400'
  },
  {
    id: '3',
    title: {
      ar: 'البنك المركزي الأمريكي يلمح لتثبيت أسعار الفائدة، والذهب يترقب',
      en: 'US Central Bank hints at holding interest rates, gold awaits'
    },
    content: {
      ar: 'ألمح مسؤولون في البنك المركزي الأمريكي إلى إمكانية تثبيت أسعار الفائدة في الاجتماع القادم، وهو ما أعطى دفعة إيجابية لأسعار الذهب عالمياً. في دبي، تفاعل السوق بشكل إيجابي مع هذه الأنباء، حيث شهدت محلات الصاغة إقبالاً متزايداً من المشترين.',
      en: 'US Central Bank officials hinted at the possibility of holding interest rates steady at the next meeting, which gave a positive boost to global gold prices. In Dubai, the market reacted positively to this news, with jewelry shops seeing increased footfall from buyers.'
    },
    time: { ar: 'منذ يوم', en: '1d ago' },
    category: { ar: 'اقتصاد عالمي', en: 'Global Economy' },
    impact: 'bullish',
    source: 'Global Finance',
    image: 'https://picsum.photos/seed/gold3/800/400'
  }
];

const MarketNews: React.FC<MarketNewsProps> = ({ language }) => {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const isAr = language === 'ar';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500/10 rounded-xl text-amber-500">
            <BookOpen size={20} />
          </div>
          <h3 className="font-bold text-white text-sm uppercase tracking-widest">
            {isAr ? 'آخر أخبار الذهب' : 'Latest Gold News'}
          </h3>
        </div>
        <button className="text-[10px] font-bold text-amber-500 uppercase tracking-widest hover:underline">
          {isAr ? 'عرض الكل' : 'View All'}
        </button>
      </div>

      <div className="space-y-4">
        {NEWS_ITEMS.map(item => (
          <div 
            key={item.id} 
            onClick={() => setSelectedNews(item)}
            className="glass-card rounded-2xl p-5 border-white/5 hover:border-amber-500/20 transition-all cursor-pointer group"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 bg-white/5 rounded text-[8px] font-bold text-slate-500 uppercase tracking-widest">
                    {isAr ? item.category.ar : item.category.en}
                  </span>
                  <div className="flex items-center gap-1 text-[8px] text-slate-500 font-bold">
                    <Clock size={10} />
                    {isAr ? item.time.ar : item.time.en}
                  </div>
                </div>
                <h4 className="text-sm font-bold text-white leading-relaxed group-hover:text-amber-500 transition-colors">
                  {isAr ? item.title.ar : item.title.en}
                </h4>
                <div className="flex items-center gap-1 text-[10px] text-amber-500 font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  {isAr ? 'اقرأ المزيد' : 'Read More'}
                  <ChevronRight size={12} className={isAr ? 'rotate-180' : ''} />
                </div>
              </div>
              <div className={`p-2 rounded-lg ${
                item.impact === 'bullish' ? 'text-emerald-500 bg-emerald-500/10' :
                item.impact === 'bearish' ? 'text-rose-500 bg-rose-500/10' :
                'text-slate-500 bg-white/5'
              }`}>
                {item.impact === 'bullish' ? <TrendingUp size={16} /> : 
                 item.impact === 'bearish' ? <TrendingDown size={16} /> : 
                 <ExternalLink size={16} />}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* News Detail Modal */}
      {selectedNews && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="glass-card w-full max-w-2xl rounded-[2.5rem] border border-white/10 overflow-hidden relative animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setSelectedNews(null)}
              className="absolute top-6 right-6 z-10 p-2 bg-slate-900/50 text-white rounded-full hover:bg-rose-500 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="h-64 overflow-hidden relative">
              <img src={selectedNews.image} alt="News" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
              <div className="absolute bottom-6 left-8 right-8">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-0.5 bg-amber-500 text-slate-950 rounded text-[10px] font-bold uppercase tracking-widest">
                    {isAr ? selectedNews.category.ar : selectedNews.category.en}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] text-slate-300 font-bold">
                    <Clock size={12} />
                    {isAr ? selectedNews.time.ar : selectedNews.time.en}
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-white serif leading-tight">
                  {isAr ? selectedNews.title.ar : selectedNews.title.en}
                </h2>
              </div>
            </div>

            <div className="p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center text-amber-500">
                    <BookOpen size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{isAr ? 'المصدر' : 'Source'}</p>
                    <p className="text-xs font-bold text-white">{selectedNews.source}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-slate-400 transition-colors">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed text-sm">
                {isAr ? selectedNews.content.ar : selectedNews.content.en}
              </p>

              <div className="pt-4 flex justify-between items-center">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold ${
                  selectedNews.impact === 'bullish' ? 'text-emerald-500 bg-emerald-500/10 border border-emerald-500/20' :
                  selectedNews.impact === 'bearish' ? 'text-rose-500 bg-rose-500/10 border border-rose-500/20' :
                  'text-slate-500 bg-white/5 border border-white/10'
                }`}>
                  {selectedNews.impact === 'bullish' ? <TrendingUp size={16} /> : 
                   selectedNews.impact === 'bearish' ? <TrendingDown size={16} /> : 
                   <ExternalLink size={16} />}
                  {isAr ? 'تأثير السوق' : 'Market Impact'}: {
                    selectedNews.impact === 'bullish' ? (isAr ? 'إيجابي' : 'Bullish') :
                    selectedNews.impact === 'bearish' ? (isAr ? 'سلبي' : 'Bearish') :
                    (isAr ? 'محايد' : 'Neutral')
                  }
                </div>
                <button 
                  onClick={() => setSelectedNews(null)}
                  className="px-6 py-2 bg-amber-500 text-slate-950 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-amber-400 transition-all"
                >
                  {isAr ? 'إغلاق' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketNews;
