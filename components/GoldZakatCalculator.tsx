
import React, { useState, useEffect } from 'react';
import { 
  Scale, Calculator, Info, AlertCircle, CheckCircle2, 
  ArrowRight, Coins, Landmark, HelpCircle, BookOpen
} from 'lucide-react';
import { Language, GoldMarketData, Currency } from '../types';

interface GoldZakatCalculatorProps {
  language: Language;
  marketData: GoldMarketData;
  currency: Currency;
}

const GoldZakatCalculator: React.FC<GoldZakatCalculatorProps> = ({ 
  language, 
  marketData, 
  currency 
}) => {
  const isAr = language === 'ar';
  const [weight, setWeight] = useState<number>(0);
  const [karat, setKarat] = useState<string>('24K');
  const [isJewelry, setIsJewelry] = useState<boolean>(false);
  const [result, setResult] = useState<{
    totalValue: number;
    isEligible: boolean;
    zakatAmount: number;
    nisabValue: number;
  } | null>(null);

  const NISAB_GRAMS_24K = 85;

  const calculateZakat = () => {
    const pricePerGram = marketData[`gold${karat}` as keyof GoldMarketData]?.price || 0;
    const price24K = marketData.gold24K.price;
    
    // Convert weight to 24K equivalent for Nisab check
    // Purity ratios: 24K=1, 22K=22/24, 21K=21/24, 18K=18/24
    const purityRatio = parseInt(karat) / 24;
    const weightIn24K = weight * purityRatio;
    
    const nisabValue = NISAB_GRAMS_24K * price24K;
    const totalValue = weight * pricePerGram;
    const isEligible = weightIn24K >= NISAB_GRAMS_24K;
    const zakatAmount = isEligible ? totalValue * 0.025 : 0;

    setResult({
      totalValue,
      isEligible,
      zakatAmount,
      nisabValue
    });
  };

  useEffect(() => {
    if (weight > 0) {
      calculateZakat();
    } else {
      setResult(null);
    }
  }, [weight, karat, marketData]);

  return (
    <div className="space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="p-4 bg-emerald-500 rounded-2xl text-slate-950 shadow-lg shadow-emerald-500/20">
          <Scale size={32} />
        </div>
        <div>
          <h2 className="text-3xl font-bold serif">{isAr ? 'حاسبة زكاة الذهب' : 'Gold Zakat Calculator'}</h2>
          <p className="text-slate-400 text-sm">
            {isAr ? 'احسب زكاتك بناءً على أسعار السوق الحالية في دبي' : 'Calculate your Zakat based on current Dubai market prices'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 space-y-6">
            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Calculator size={14} className="text-emerald-500" />
                {isAr ? 'وزن الذهب (جرام)' : 'Gold Weight (Grams)'}
              </label>
              <input 
                type="number"
                value={weight || ''}
                onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                className="w-full bg-slate-950/50 border border-white/10 rounded-2xl p-5 text-2xl font-bold focus:outline-none focus:border-emerald-500/50 transition-all"
              />
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Coins size={14} className="text-emerald-500" />
                {isAr ? 'عيار الذهب' : 'Gold Karat'}
              </label>
              <div className="grid grid-cols-2 gap-3">
                {['24K', '22K', '21K', '18K'].map((k) => (
                  <button
                    key={k}
                    onClick={() => setKarat(k)}
                    className={`py-3 rounded-xl font-bold text-sm border transition-all ${
                      karat === k 
                        ? 'bg-emerald-500 border-transparent text-slate-950 shadow-lg shadow-emerald-500/20' 
                        : 'bg-slate-950/50 border-white/5 text-slate-400 hover:border-emerald-500/30'
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/5">
              <div className="flex items-center justify-between p-4 bg-slate-950/50 rounded-2xl border border-white/5">
                <div className="flex items-center gap-3">
                  <HelpCircle size={18} className="text-slate-500" />
                  <span className="text-xs text-slate-300">{isAr ? 'هل هو للاستخدام الشخصي؟' : 'Is it for personal use?'}</span>
                </div>
                <button 
                  onClick={() => setIsJewelry(!isJewelry)}
                  className={`w-12 h-6 rounded-full transition-all relative ${isJewelry ? 'bg-emerald-500' : 'bg-slate-800'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isJewelry ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
              <p className="mt-3 text-[10px] text-slate-500 leading-relaxed italic">
                {isAr 
                  ? '* تختلف الفتاوى في زكاة الحلي الملبوس، يفضل استشارة أهل العلم.' 
                  : '* Fatwas vary regarding Zakat on worn jewelry; it is best to consult scholars.'}
              </p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-[2rem] border border-emerald-500/10 bg-emerald-500/5">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-500">
                <Info size={18} />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold">{isAr ? 'ما هو النصاب؟' : 'What is Nisab?'}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {isAr 
                    ? 'النصاب هو الحد الأدنى من المال الذي تجب فيه الزكاة، وهو ما يعادل 85 جراماً من الذهب الصافي (عيار 24).' 
                    : 'Nisab is the minimum amount of wealth required to pay Zakat, equivalent to 85g of pure gold (24K).'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Result Section */}
        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <div className="glass-card rounded-[2.5rem] overflow-hidden border border-white/5 flex flex-col h-full">
              <div className={`p-8 ${result.isEligible ? 'bg-emerald-500/10' : 'bg-amber-500/10'} border-b border-white/5`}>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    {result.isEligible ? (
                      <CheckCircle2 className="text-emerald-500" size={28} />
                    ) : (
                      <AlertCircle className="text-amber-500" size={28} />
                    )}
                    <h3 className="text-xl font-bold serif">
                      {result.isEligible 
                        ? (isAr ? 'تجب الزكاة' : 'Zakat is Due') 
                        : (isAr ? 'لم يبلغ النصاب' : 'Below Nisab')}
                    </h3>
                  </div>
                  <div className="px-4 py-1 bg-white/5 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    {isAr ? 'حساب فوري' : 'Instant Calculation'}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{isAr ? 'إجمالي القيمة السوقية' : 'Total Market Value'}</div>
                    <div className="text-4xl font-bold gold-text">
                      {result.totalValue.toLocaleString()} <span className="text-lg font-medium opacity-60">{currency}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{isAr ? 'قيمة الزكاة المستحقة (2.5%)' : 'Zakat Amount Due (2.5%)'}</div>
                    <div className={`text-4xl font-bold ${result.isEligible ? 'text-emerald-500' : 'text-slate-500'}`}>
                      {result.zakatAmount.toLocaleString()} <span className="text-lg font-medium opacity-60">{currency}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 flex-1 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 bg-slate-950/50 rounded-2xl border border-white/5 space-y-1">
                    <div className="text-[8px] text-slate-500 uppercase font-bold tracking-widest">{isAr ? 'سعر الجرام الحالي' : 'Current Gram Price'}</div>
                    <div className="text-lg font-bold">{(marketData[`gold${karat}` as keyof GoldMarketData]?.price || 0).toLocaleString()} {currency}</div>
                  </div>
                  <div className="p-4 bg-slate-950/50 rounded-2xl border border-white/5 space-y-1">
                    <div className="text-[8px] text-slate-500 uppercase font-bold tracking-widest">{isAr ? 'قيمة النصاب اليوم' : 'Today\'s Nisab Value'}</div>
                    <div className="text-lg font-bold">{result.nisabValue.toLocaleString()} {currency}</div>
                  </div>
                  <div className="p-4 bg-slate-950/50 rounded-2xl border border-white/5 space-y-1">
                    <div className="text-[8px] text-slate-500 uppercase font-bold tracking-widest">{isAr ? 'الوزن المعادل لـ 24K' : '24K Equivalent Weight'}</div>
                    <div className="text-lg font-bold">{(weight * (parseInt(karat) / 24)).toFixed(2)} {isAr ? 'جرام' : 'g'}</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold flex items-center gap-2">
                    <BookOpen size={18} className="text-emerald-500" />
                    {isAr ? 'خطوات إخراج الزكاة' : 'Steps to Pay Zakat'}
                  </h4>
                  <div className="space-y-3">
                    {[
                      { ar: 'تأكد من مرور عام هجري كامل على امتلاك النصاب.', en: 'Ensure one full Hijri year has passed since owning the Nisab.' },
                      { ar: 'احسب القيمة الإجمالية للذهب بناءً على سعر السوق يوم الإخراج.', en: 'Calculate the total value of gold based on the market price on the day of payment.' },
                      { ar: 'أخرج 2.5% من القيمة الإجمالية للفقراء والمساكين.', en: 'Pay 2.5% of the total value to the poor and needy.' }
                    ].map((step, i) => (
                      <div key={i} className="flex items-start gap-3 p-4 bg-white/5 rounded-2xl border border-white/5">
                        <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500 text-[10px] font-bold shrink-0">
                          {i + 1}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">{isAr ? step.ar : step.en}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <button className="w-full py-4 bg-emerald-500 text-slate-950 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 hover:scale-[1.02] transition-all">
                  <Landmark size={20} />
                  {isAr ? 'تبرع بزكاتك الآن' : 'Donate Your Zakat Now'}
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-card rounded-[2.5rem] border border-dashed border-white/10 flex flex-col items-center justify-center p-12 text-center h-full space-y-4">
              <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center text-slate-700">
                <Calculator size={40} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-400">{isAr ? 'في انتظار البيانات' : 'Waiting for Data'}</h3>
                <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
                  {isAr 
                    ? 'أدخل وزن الذهب في الحقول الجانبية لبدء عملية حساب الزكاة فوراً.' 
                    : 'Enter the gold weight in the side fields to start the Zakat calculation immediately.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GoldZakatCalculator;
