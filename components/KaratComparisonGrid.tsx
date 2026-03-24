
import React from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import { useAppContext } from '../src/context/AppContext';

const KaratComparisonGrid: React.FC = () => {
  const { language, selectedCurrency: currency, marketData } = useAppContext();
  const karats = [
    { key: 'gold24K', label: '24K' },
    { key: 'gold22K', label: '22K' },
    { key: 'gold21K', label: '21K' },
    { key: 'gold18K', label: '18K' },
    { key: 'gold14K', label: '14K' }
  ];

  // Helper to generate mock history if it's empty
  const getHistory = (karatKey: string, currentPrice: number) => {
    const data = (marketData as any)[karatKey];
    if (data.history && data.history.length > 0) return data.history;

    // Generate mock history
    const result = [];
    for (let i = 10; i >= 0; i--) {
      result.push({
        time: `${17 - i}:00`,
        price: currentPrice * (0.98 + Math.random() * 0.04)
      });
    }
    return result;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold serif">{language === 'ar' ? 'رسوم بيانية لجميع العيارات' : 'Charts for All Karats'}</h3>
        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
          {language === 'ar' ? 'مقارنة الأداء المباشر' : 'Live Performance Comparison'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {karats.map((k) => {
          const data = (marketData as any)[k.key];
          const history = getHistory(k.key, data.price);
          const isUp = data.trend === 'up';

          return (
            <div key={k.key} className="glass-card rounded-3xl p-6 border border-slate-800/50 hover:border-amber-500/30 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-lg text-white">{k.label}</h4>
                    <div className="flex items-center gap-1 px-1.5 py-0.5 bg-rose-500/10 rounded-md">
                      <div className="w-1 h-1 rounded-full bg-rose-500 animate-pulse" />
                      <span className="text-[6px] font-bold text-rose-500">LIVE</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold gold-text">{data.price.toFixed(2)}</span>
                    <span className="text-[8px] text-slate-500 font-bold uppercase">{currency}/g</span>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-lg text-[10px] font-bold ${isUp ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                  {isUp ? '+' : ''}{data.change}%
                </div>
              </div>

              <div className="h-[100px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={history}>
                    <defs>
                      <linearGradient id={`color${k.key}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={isUp ? '#10b981' : '#f43f5e'} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={isUp ? '#10b981' : '#f43f5e'} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#05070A', 
                        border: 'none', 
                        borderRadius: '12px',
                        fontSize: '10px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                      }}
                      itemStyle={{ color: '#D4AF37', fontWeight: 'bold' }}
                      labelStyle={{ display: 'none' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="price" 
                      stroke={isUp ? '#10b981' : '#f43f5e'} 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill={`url(#color${k.key})`} 
                      animationDuration={1000}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KaratComparisonGrid;
