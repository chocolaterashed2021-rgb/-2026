
import React from 'react';
import { Award, Star, Gift, Zap, Shield, ChevronRight, Trophy, Crown } from 'lucide-react';
import { useAppContext } from '../src/context/AppContext';

const RewardsTab: React.FC = () => {
  const { language, userProfile } = useAppContext();
  const isAr = language === 'ar';
  
  const tiers = [
    { id: 'bronze', name: isAr ? 'برونزي' : 'Bronze', min: 0, color: 'text-orange-500', bg: 'bg-orange-500/10', icon: <Award size={20} /> },
    { id: 'silver', name: isAr ? 'فضي' : 'Silver', min: 1000, color: 'text-slate-400', bg: 'bg-slate-400/10', icon: <Star size={20} /> },
    { id: 'gold', name: isAr ? 'ذهبي' : 'Gold', min: 5000, color: 'text-amber-500', bg: 'bg-amber-500/10', icon: <Trophy size={20} /> },
    { id: 'platinum', name: isAr ? 'بلاتيني' : 'Platinum', min: 15000, color: 'text-emerald-400', bg: 'bg-emerald-400/10', icon: <Crown size={20} /> },
  ];

  const currentTier = [...tiers].reverse().find(t => userProfile.points >= t.min) || tiers[0];
  const nextTier = tiers[tiers.indexOf(currentTier) + 1];
  const progress = nextTier ? (userProfile.points / nextTier.min) * 100 : 100;

  const benefits = [
    { icon: <Zap size={18} />, title: isAr ? 'تنبيهات أسرع' : 'Faster Alerts', desc: isAr ? 'تحديثات أسعار فورية بدون تأخير' : 'Instant price updates with zero latency' },
    { icon: <Shield size={18} />, title: isAr ? 'تحليل VIP' : 'VIP Analysis', desc: isAr ? 'تقارير سوق حصرية من خبراء دبي' : 'Exclusive market reports from Dubai experts' },
    { icon: <Gift size={18} />, title: isAr ? 'هدايا حصرية' : 'Exclusive Gifts', desc: isAr ? 'دعوات لفعاليات سوق الذهب الخاصة' : 'Invitations to private Gold Souk events' },
  ];

  const t = {
    title: isAr ? 'المكافآت والمزايا' : 'Rewards & Benefits',
    points: isAr ? 'نقاط القيراط' : 'Karat Points',
    tier: isAr ? 'المستوى الحالي' : 'Current Tier',
    nextTier: isAr ? 'المستوى القادم' : 'Next Tier',
    howToEarn: isAr ? 'كيف تكسب النقاط؟' : 'How to earn points?',
    earn1: isAr ? 'استخدام الحاسبة يومياً' : 'Use the calculator daily',
    earn2: isAr ? 'إضافة مشتريات للمحفظة' : 'Add purchases to portfolio',
    earn3: isAr ? 'مشاركة التطبيق مع الأصدقاء' : 'Share the app with friends',
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white serif flex items-center gap-3">
            <Award className="text-amber-500" />
            {t.title}
          </h2>
          <p className="text-slate-500 text-sm mt-1">{isAr ? 'برنامج الولاء الحصري لعملاء قيراط دبي' : 'Exclusive loyalty program for Dubai Karat customers'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Points Card */}
          <div className="glass-card p-10 rounded-[3rem] border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-transparent relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full -mr-32 -mt-32 blur-3xl animate-pulse" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
              <div className="w-40 h-40 rounded-full border-4 border-amber-500/20 flex items-center justify-center relative">
                <div className="absolute inset-2 border-2 border-amber-500/40 rounded-full border-dashed animate-spin-slow" />
                <div className="text-center">
                  <p className="text-4xl font-bold text-white font-mono">{userProfile.points}</p>
                  <p className="text-[8px] font-bold text-amber-500 uppercase tracking-widest mt-1">{t.points}</p>
                </div>
              </div>

              <div className="flex-1 space-y-6 text-center md:text-left">
                <div>
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                    <div className={`p-2 rounded-lg ${currentTier.bg} ${currentTier.color}`}>
                      {currentTier.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white">{currentTier.name}</h3>
                  </div>
                  <p className="text-sm text-slate-500">
                    {isAr ? 'أنت ضمن أفضل 15% من مستخدمي دبي' : 'You are in the top 15% of Dubai users'}
                  </p>
                </div>

                {nextTier && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                      <span className="text-slate-500">{t.nextTier}: {nextTier.name}</span>
                      <span className="text-amber-500">{nextTier.min - userProfile.points} {isAr ? 'نقطة متبقية' : 'pts left'}</span>
                    </div>
                    <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full gold-gradient transition-all duration-1000" 
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <div key={i} className="glass-card p-6 rounded-3xl border border-white/5 hover:border-amber-500/20 transition-all group">
                <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-amber-500 mb-4 group-hover:scale-110 transition-transform">
                  {b.icon}
                </div>
                <h4 className="font-bold text-sm text-white mb-2">{b.title}</h4>
                <p className="text-[10px] text-slate-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 space-y-6">
            <h3 className="text-lg font-bold text-white serif">{t.howToEarn}</h3>
            <div className="space-y-4">
              {[t.earn1, t.earn2, t.earn3].map((item, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center text-amber-500 text-xs font-bold">
                      +{ (i + 1) * 50 }
                    </div>
                    <span className="text-xs text-slate-400 group-hover:text-white transition-colors">{item}</span>
                  </div>
                  <ChevronRight size={14} className="text-slate-700 group-hover:text-amber-500 transition-colors" />
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 bg-slate-950/50 border border-slate-800 rounded-3xl space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">{isAr ? 'المكافأة القادمة' : 'Next Reward'}</h4>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500">
                <Gift size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-white">{isAr ? 'قسيمة خصم 5%' : '5% Discount Voucher'}</p>
                <p className="text-[10px] text-slate-500">{isAr ? 'عند الوصول لـ 1000 نقطة' : 'At 1000 points'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RewardsTab;
