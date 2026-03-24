import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calculator, Scale, Coins, Info, ArrowRightLeft, Zap } from 'lucide-react';
import { useAppContext } from '../../src/context/AppContext';

const CalculatorUI: React.FC = () => {
  const { marketData, language, selectedCurrency: currency } = useAppContext();
  const isAr = language === 'ar';

  const [weight, setWeight] = useState<string>('10');
  const [karat, setKarat] = useState<string>('24');
  const [makingCharge, setMakingCharge] = useState<string>('25'); // Per gram
  const [commission, setCommission] = useState<string>('1.5'); // Percentage
  const [result, setResult] = useState<{
    finalPrice: number;
    buyPrice: number;
    sellPrice: number;
    profit: number;
  }>({
    finalPrice: 0,
    buyPrice: 0,
    sellPrice: 0,
    profit: 0
  });

  // Live UAE prices (AED per gram)
  const livePrices: Record<string, number> = {
    '24': marketData?.['24K']?.price || 0,
    '22': marketData?.['22K']?.price || 0,
    '21': marketData?.['21K']?.price || 0,
    '18': marketData?.['18K']?.price || 0
  };

  const calculate = (w: string, k: string, mc: string, comm: string) => {
    const weightNum = parseFloat(w) || 0;
    const makingChargePerGram = parseFloat(mc) || 0;
    const commissionPercent = parseFloat(comm) || 0;
    const gramPrice = livePrices[k] || 0;

    // Smart Pricing Formula: (Gram Price * Weight) + (Making Charge * Weight) + Commission
    const baseValue = gramPrice * weightNum;
    const totalMakingCharge = makingChargePerGram * weightNum;
    const commissionValue = (baseValue + totalMakingCharge) * (commissionPercent / 100);
    
    const finalPrice = baseValue + totalMakingCharge + commissionValue;
    
    // Buy price is usually the final price paid
    const buyPrice = finalPrice;
    
    // Sell price is usually just the gold value minus a small spread (e.g. 1%)
    const sellPrice = baseValue * 0.99; 
    
    const profit = sellPrice - buyPrice;

    setResult({
      finalPrice,
      buyPrice,
      sellPrice,
      profit
    });
  };

  React.useEffect(() => {
    calculate(weight, karat, makingCharge, commission);
  }, []);

  return (
    <div className="min-h-screen bg-[#05070A] pb-24 text-white p-6">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold serif gold-text">حاسبة الذهب الذكية</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-1">نظام تسعير دبي المتكامل</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#D4AF37]">
          <Calculator size={22} />
        </div>
      </header>

      {/* Live Market Prices Bar */}
      <div className="flex gap-4 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        {Object.entries(livePrices).map(([k, price]) => (
          <div key={k} className="glass-card min-w-[120px] p-3 rounded-xl border-white/5 flex flex-col items-center">
            <span className="text-[10px] text-gray-500 font-bold mb-1">{k}K UAE</span>
            <span className="text-sm font-bold text-[#D4AF37]">{price} {CURRENCY}</span>
          </div>
        ))}
      </div>

      {/* Main Calculator Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card rounded-[2.5rem] p-8 mb-8 border-[#D4AF37]/20 relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm text-gray-400 font-bold uppercase tracking-widest">السعر النهائي (شامل الرسوم)</h3>
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-[10px] font-bold">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              مباشر من دبي
            </div>
          </div>
          <h2 className="text-5xl font-bold mb-8 text-[#D4AF37]">{result.finalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-xl">{CURRENCY}</span></h2>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <span className="text-[10px] text-gray-500 font-bold uppercase block mb-1">سعر الشراء</span>
              <span className="text-lg font-bold text-white">{result.buyPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-[10px] opacity-50">{CURRENCY}</span></span>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <span className="text-[10px] text-gray-500 font-bold uppercase block mb-1">سعر البيع</span>
              <span className="text-lg font-bold text-white">{result.sellPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-[10px] opacity-50">{CURRENCY}</span></span>
            </div>
          </div>

          <div className="space-y-6">
            {/* Weight Input */}
            <div className="space-y-2">
              <label className="text-xs text-gray-500 font-bold flex items-center gap-2">
                <Scale size={14} />
                الوزن الإجمالي (جرام)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => { setWeight(e.target.value); calculate(e.target.value, karat, makingCharge, commission); }}
                  className="w-full bg-black/40 border-2 border-white/10 rounded-2xl py-4 px-6 text-xl font-bold focus:border-[#D4AF37] outline-none transition-all"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 font-bold">g</span>
              </div>
            </div>

            {/* Karat Selection */}
            <div className="space-y-2">
              <label className="text-xs text-gray-500 font-bold flex items-center gap-2">
                <Coins size={14} />
                العيار (الذهب الصافي)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['24', '22', '21', '18'].map((k) => (
                  <button
                    key={k}
                    onClick={() => { setKarat(k); calculate(weight, k, makingCharge, commission); }}
                    className={`py-3 rounded-xl text-sm font-bold transition-all ${karat === k ? 'bg-[#D4AF37] text-black shadow-[0_0_15px_rgba(212,175,55,0.4)]' : 'bg-white/5 text-gray-500 hover:bg-white/10 border border-white/5'}`}
                  >
                    {k}K
                  </button>
                ))}
              </div>
            </div>

            {/* Additional Charges */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] text-gray-500 font-bold uppercase">المصنعية (لكل جرام)</label>
                <div className="relative">
                  <input
                    type="number"
                    value={makingCharge}
                    onChange={(e) => { setMakingCharge(e.target.value); calculate(weight, karat, e.target.value, commission); }}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-sm font-bold focus:border-[#D4AF37] outline-none"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-600">{CURRENCY}</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-gray-500 font-bold uppercase">العمولة / الفائدة (%)</label>
                <div className="relative">
                  <input
                    type="number"
                    value={commission}
                    onChange={(e) => { setCommission(e.target.value); calculate(weight, karat, makingCharge, e.target.value); }}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-sm font-bold focus:border-[#D4AF37] outline-none"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-600">%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Glow */}
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-[100px]" />
      </motion.div>

      {/* Profit/Loss Analysis */}
      <section className={`rounded-2xl p-5 border-l-4 flex items-center gap-4 mb-8 ${result.profit >= 0 ? 'bg-emerald-500/10 border-emerald-500' : 'bg-rose-500/10 border-rose-500'}`}>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg ${result.profit >= 0 ? 'bg-emerald-500 shadow-emerald-500/40' : 'bg-rose-500 shadow-rose-500/40'}`}>
          <Zap size={24} fill="currentColor" />
        </div>
        <div>
          <h4 className={`text-sm font-bold ${result.profit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {result.profit >= 0 ? 'تحليل الربح المتوقع' : 'تحليل الخسارة المتوقعة'}
          </h4>
          <p className="text-xs text-gray-300 leading-relaxed">
            {result.profit >= 0 
              ? `بناءً على الأسعار الحالية، الربح المتوقع عند البيع الفوري هو ${Math.abs(result.profit).toFixed(2)} ${CURRENCY}.`
              : `بسبب رسوم المصنعية والعمولة، الخسارة المتوقعة عند البيع الفوري هي ${Math.abs(result.profit).toFixed(2)} ${CURRENCY}.`}
          </p>
        </div>
      </section>

      {/* Conversion Table */}
      <section className="space-y-4">
        <h3 className="font-bold text-sm text-gray-400 flex items-center gap-2">
          <ArrowRightLeft size={16} />
          تحويلات سريعة
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'أونصة', value: `${(parseFloat(weight) / 31.1035 || 0).toFixed(3)} oz` },
            { label: 'تولة', value: `${(parseFloat(weight) / 11.6638 || 0).toFixed(3)} tola` },
            { label: 'مثقال', value: `${(parseFloat(weight) / 4.25 || 0).toFixed(2)} m` },
            { label: 'جرام', value: `${(parseFloat(weight) || 0).toFixed(2)} g` },
          ].map((item, i) => (
            <div key={i} className="glass-card rounded-2xl p-4 border-white/5 flex justify-between items-center">
              <span className="text-xs text-gray-500">{item.label}</span>
              <span className="text-sm font-bold text-[#D4AF37]">{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 flex gap-3 items-start">
        <Info size={18} className="text-gray-500 mt-0.5 flex-shrink-0" />
        <p className="text-[10px] text-gray-500 leading-relaxed">
          الأسعار المعروضة هي أسعار السوق العالمية التقريبية لعيار 24 قيراط. قد تختلف الأسعار النهائية عند الشراء أو البيع الفعلي بناءً على رسوم المصنعية والضرائب المحلية في دبي.
        </p>
      </div>
    </div>
  );
};

export default CalculatorUI;
