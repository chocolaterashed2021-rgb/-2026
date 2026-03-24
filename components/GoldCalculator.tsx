
import React, { useState, useMemo } from 'react';
import { Calculator, Info, Scale, Coins, Percent, Gem, ArrowDownCircle, TrendingUp, AlertCircle, Store, ShieldCheck, Clock, ShoppingCart, Landmark } from 'lucide-react';
import { useAppContext } from '../src/context/AppContext';
import { Region } from '../types';

type CalcMode = 'purity' | 'labor' | 'used' | 'stones' | 'zakat' | 'investment' | 'tax';

const KARATS = [
  { value: 24, label: '24K' },
  { value: 22, label: '22K' },
  { value: 21, label: '21K' },
  { value: 18, label: '18K' },
  { value: 14, label: '14K' },
  { value: 10, label: '10K' },
];

const REGIONAL_AVERAGES: Record<Region, number> = {
  UAE: 30, // AED per gram
  SA: 35,  // SAR per gram
  KW: 3,   // KWD per gram (approx)
  QA: 35,  // QAR per gram
  OM: 4,   // OMR per gram (approx)
  BH: 4,   // BHD per gram (approx)
};

const GoldCalculator: React.FC = () => {
  const { 
    language, 
    selectedCurrency: currency, 
    marketData, 
    userProfile,
    handleOpenTransaction 
  } = useAppContext();

  const pricePerGram24K = marketData.gold24K.price;
  const region = userProfile.preferredRegion || 'UAE';

  const [mode, setMode] = useState<CalcMode>('purity');
  const [weight, setWeight] = useState<string>('');
  const [selectedKarat, setSelectedKarat] = useState<number>(21);
  const [selectedRegion, setSelectedRegion] = useState<Region>(region as Region);
  
  // Labor Fee State
  const [laborFee, setLaborFee] = useState<string>('');
  
  // Used Gold State
  const [breakagePercent, setBreakagePercent] = useState<string>('5');
  
  // Stone Weight State
  const [stoneWeight, setStoneWeight] = useState<string>('');

  // Zakat State
  const [lunarYears, setLunarYears] = useState<string>('1');

  // Investment State
  const [investAmount, setInvestAmount] = useState<string>('1000');
  const [investPeriod, setInvestPeriod] = useState<'1Y' | '3Y' | '5Y'>('1Y');

  // Tax State
  const [taxPercent, setTaxPercent] = useState<string>('5');

  const results = useMemo(() => {
    const w = parseFloat(weight) || 0;
    const sW = parseFloat(stoneWeight) || 0;
    const netWeight = Math.max(0, w - sW);
    const purity = (selectedKarat / 24) * 100;
    const pureWeight = (netWeight * purity) / 100;
    const currentPrice = (selectedKarat / 24) * pricePerGram24K;
    const goldValue = netWeight * currentPrice;
    
    // Labor Analysis
    const lFee = parseFloat(laborFee) || 0;
    const totalWithLabor = goldValue + (lFee * netWeight);
    
    const avgLabor = REGIONAL_AVERAGES[selectedRegion] || 30;
    let laborStatus: 'low' | 'normal' | 'high' = 'normal';
    
    if (lFee < avgLabor * 0.7) laborStatus = 'low';
    else if (lFee > avgLabor * 1.3) laborStatus = 'high';

    const laborPercent = Math.min(100, (lFee / (avgLabor * 2)) * 100);

    // Used Gold Analysis
    const bP = parseFloat(breakagePercent) || 0;
    const usedGoldValue = goldValue * (1 - bP / 100);

    // Zakat Analysis
    const zakatNisab = 85; // 85g of 24K
    const pureWeightNum = pureWeight;
    const years = parseFloat(lunarYears) || 0;
    const isZakatEligible = pureWeightNum >= zakatNisab;
    const zakatAmount = isZakatEligible ? pureWeightNum * 0.025 * years : 0;
    const zakatValue = zakatAmount * pricePerGram24K;

    // Investment Analysis
    const invAmt = parseFloat(investAmount) || 0;
    const growthRates = { '1Y': 1.18, '3Y': 1.45, '5Y': 1.82 };
    const projectedValue = invAmt * growthRates[investPeriod];
    const profit = projectedValue - invAmt;

    // Tax Analysis
    const tP = parseFloat(taxPercent) || 0;
    const taxAmount = goldValue * (tP / 100);
    const totalWithTax = goldValue + taxAmount;

    return {
      purity: purity.toFixed(2),
      pureWeight: pureWeight.toFixed(3),
      netWeight: netWeight.toFixed(3),
      goldValue: goldValue.toLocaleString(language === 'ar' ? 'ar-AE' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      totalWithLabor: totalWithLabor.toLocaleString(language === 'ar' ? 'ar-AE' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      laborStatus,
      avgLabor,
      laborPercent,
      usedGoldValue: usedGoldValue.toLocaleString(language === 'ar' ? 'ar-AE' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      currentPrice: currentPrice.toLocaleString(language === 'ar' ? 'ar-AE' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      zakatAmount: zakatAmount.toFixed(3),
      zakatValue: zakatValue.toLocaleString(language === 'ar' ? 'ar-AE' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      isZakatEligible,
      projectedValue: projectedValue.toLocaleString(language === 'ar' ? 'ar-AE' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      profit: profit.toLocaleString(language === 'ar' ? 'ar-AE' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      taxAmount: taxAmount.toLocaleString(language === 'ar' ? 'ar-AE' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      totalWithTax: totalWithTax.toLocaleString(language === 'ar' ? 'ar-AE' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    };
  }, [weight, selectedKarat, pricePerGram24K, laborFee, breakagePercent, stoneWeight, region, lunarYears, language, investAmount, investPeriod, taxPercent]);

  const t = {
    title: language === 'ar' ? 'أدوات حساب الذهب الذكية' : 'Smart Gold Tools',
    purityTab: language === 'ar' ? 'حساب النقاء' : 'Purity',
    laborTab: language === 'ar' ? 'مقارنة المصنعية' : 'Labor Fee',
    usedTab: language === 'ar' ? 'الذهب المستعمل' : 'Used Gold',
    stonesTab: language === 'ar' ? 'خصم الفصوص' : 'Stones',
    zakatTab: language === 'ar' ? 'حاسبة الزكاة' : 'Zakat Calc',
    investmentTab: language === 'ar' ? 'محاكي الاستثمار' : 'Investment',
    taxTab: language === 'ar' ? 'حساب الضريبة' : 'Tax Calc',
    weightLabel: language === 'ar' ? 'الوزن الإجمالي (جرام)' : 'Total Weight (g)',
    netWeightLabel: language === 'ar' ? 'الوزن الصافي (جرام)' : 'Net Weight (g)',
    karatLabel: language === 'ar' ? 'العيار' : 'Karat',
    laborLabel: language === 'ar' ? 'المصنعية للجرام' : 'Labor per Gram',
    breakageLabel: language === 'ar' ? 'نسبة الخصم (الكسر) %' : 'Breakage %',
    stoneWeightLabel: language === 'ar' ? 'وزن الفصوص (جرام)' : 'Stone Weight (g)',
    purityResult: language === 'ar' ? 'نسبة النقاء' : 'Purity',
    goldValueResult: language === 'ar' ? 'قيمة الذهب' : 'Gold Value',
    totalResult: language === 'ar' ? 'الإجمالي مع المصنعية' : 'Total with Labor',
    usedValueResult: language === 'ar' ? 'سعر الشراء (مستعمل)' : 'Buy Price (Used)',
    zakatValueResult: language === 'ar' ? 'مقدار الزكاة المستحق' : 'Zakat Amount Due',
    investmentResult: language === 'ar' ? 'القيمة المتوقعة' : 'Projected Value',
    taxResult: language === 'ar' ? 'الإجمالي مع الضريبة' : 'Total with Tax',
    zakatYearsLabel: language === 'ar' ? 'عدد السنوات القمرية (الحول)' : 'Lunar Years (Hawl)',
    nisabLabel: language === 'ar' ? 'النصاب الشرعي (85 جرام عيار 24)' : 'Nisab (85g 24K)',
    avgLaborLabel: language === 'ar' ? 'متوسط المصنعية في منطقتك' : 'Avg Labor in your region',
    regionLabel: language === 'ar' ? 'المنطقة للمقارنة' : 'Region for Comparison',
    investAmountLabel: language === 'ar' ? 'مبلغ الاستثمار' : 'Investment Amount',
    investPeriodLabel: language === 'ar' ? 'فترة الاستثمار' : 'Investment Period',
    taxPercentLabel: language === 'ar' ? 'نسبة الضريبة (VAT) %' : 'Tax Percentage (VAT) %',
    laborStatus: {
      low: language === 'ar' ? 'مصنعية منخفضة (ممتاز)' : 'Low Labor (Great)',
      normal: language === 'ar' ? 'مصنعية طبيعية' : 'Normal Labor',
      high: language === 'ar' ? 'مصنعية عالية (تفاوض!)' : 'High Labor (Negotiate!)'
    }
  };

  return (
    <div className="glass-card rounded-[2.5rem] p-6 md:p-10 max-w-4xl mx-auto shadow-2xl relative overflow-hidden border border-amber-500/10">
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full -mr-32 -mt-32 blur-3xl" />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 relative z-10">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-amber-500/10 rounded-2xl text-amber-500 shadow-lg">
            <Calculator size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white serif tracking-tight">{t.title}</h2>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">
              {language === 'ar' ? 'أدوات احترافية لضمان أفضل سعر' : 'Professional tools for the best price'}
            </p>
          </div>
        </div>

        <div className="flex bg-slate-950/50 p-1 rounded-2xl border border-slate-800 overflow-x-auto scrollbar-hide">
          {(['purity', 'labor', 'used', 'stones', 'zakat', 'investment', 'tax'] as CalcMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                mode === m ? 'bg-amber-500 text-slate-950 shadow-lg' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {t[`${m}Tab` as keyof typeof t]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mode !== 'investment' && (
              <>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <Scale size={14} className="text-amber-500" />
                    {t.weightLabel}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 text-xl font-bold focus:border-amber-500/50 transition-all text-white"
                      placeholder="0.00"
                    />
                    <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold">g</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <Scale size={14} className="text-amber-500 opacity-50" />
                    {t.netWeightLabel}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={results.netWeight}
                      disabled
                      className="w-full bg-slate-900/30 border border-slate-800/50 rounded-2xl px-6 py-4 text-xl font-bold text-slate-400 cursor-not-allowed"
                    />
                    <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-600 font-bold">g</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <Coins size={14} className="text-amber-500" />
                    {t.karatLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {KARATS.map((k) => (
                      <button
                        key={k.value}
                        onClick={() => setSelectedKarat(k.value)}
                        className={`py-3 rounded-xl text-xs font-bold border transition-all ${
                          selectedKarat === k.value ? 'bg-amber-500 border-transparent text-slate-950' : 'bg-slate-950/50 border-slate-800 text-slate-400'
                        }`}
                      >
                        {k.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {mode === 'labor' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-top-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                      <TrendingUp size={14} className="text-amber-500" />
                      {t.laborLabel}
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={laborFee}
                        onChange={(e) => setLaborFee(e.target.value)}
                        className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 text-xl font-bold focus:border-amber-500/50 transition-all text-white"
                        placeholder="25.00"
                      />
                      <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold">{currency}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                      <Store size={14} className="text-amber-500" />
                      {t.regionLabel}
                    </label>
                    <select
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value as Region)}
                      className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 text-sm font-bold focus:border-amber-500/50 transition-all text-white appearance-none"
                    >
                      {Object.keys(REGIONAL_AVERAGES).map(r => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {mode === 'used' && (
              <div className="space-y-3 animate-in fade-in slide-in-from-top-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <ArrowDownCircle size={14} className="text-amber-500" />
                  {t.breakageLabel}
                </label>
                <input
                  type="number"
                  value={breakagePercent}
                  onChange={(e) => setBreakagePercent(e.target.value)}
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 text-xl font-bold focus:border-amber-500/50 transition-all text-white"
                />
              </div>
            )}

            {mode === 'stones' && (
              <div className="space-y-3 animate-in fade-in slide-in-from-top-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Gem size={14} className="text-amber-500" />
                  {t.stoneWeightLabel}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={stoneWeight}
                    onChange={(e) => setStoneWeight(e.target.value)}
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 text-xl font-bold focus:border-amber-500/50 transition-all text-white"
                    placeholder="0.00"
                  />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold">g</span>
                </div>
              </div>
            )}

            {mode === 'zakat' && (
              <div className="space-y-3 animate-in fade-in slide-in-from-top-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Clock size={14} className="text-amber-500" />
                  {t.zakatYearsLabel}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={lunarYears}
                    onChange={(e) => setLunarYears(e.target.value)}
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 text-xl font-bold focus:border-amber-500/50 transition-all text-white"
                    placeholder="1"
                    min="1"
                  />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold">{language === 'ar' ? 'سنة' : 'Year'}</span>
                </div>
              </div>
            )}

            {mode === 'investment' && (
              <div className="col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-top-2">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <Landmark size={14} className="text-amber-500" />
                    {t.investAmountLabel}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={investAmount}
                      onChange={(e) => setInvestAmount(e.target.value)}
                      className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 text-xl font-bold focus:border-amber-500/50 transition-all text-white"
                    />
                    <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold">{currency}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <Clock size={14} className="text-amber-500" />
                    {t.investPeriodLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['1Y', '3Y', '5Y'] as const).map((p) => (
                      <button
                        key={p}
                        onClick={() => setInvestPeriod(p)}
                        className={`py-3 rounded-xl text-xs font-bold border transition-all ${
                          investPeriod === p ? 'bg-amber-500 border-transparent text-slate-950' : 'bg-slate-950/50 border-slate-800 text-slate-400'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {mode === 'tax' && (
              <div className="space-y-3 animate-in fade-in slide-in-from-top-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Percent size={14} className="text-amber-500" />
                  {t.taxPercentLabel}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={taxPercent}
                    onChange={(e) => setTaxPercent(e.target.value)}
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 text-xl font-bold focus:border-amber-500/50 transition-all text-white"
                  />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold">%</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 bg-slate-950/50 border border-slate-800 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-amber-500">
              <Info size={18} />
              <span className="text-xs font-bold uppercase tracking-widest">{language === 'ar' ? 'معلومات السعر الحالي' : 'Current Price Info'}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-sm">{language === 'ar' ? 'سعر الجرام اليوم (بدون مصنعية):' : 'Price per gram today (no labor):'}</span>
              <span className="text-white font-bold">{results.currentPrice} {currency}</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-950/50 border border-slate-800 p-8 rounded-[2.5rem] flex flex-col items-center justify-center text-center relative group overflow-hidden">
            <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-2">
              {mode === 'used' ? t.usedValueResult : mode === 'labor' ? t.totalResult : mode === 'zakat' ? t.zakatValueResult : mode === 'investment' ? t.investmentResult : mode === 'tax' ? t.taxResult : t.goldValueResult}
            </div>
            <div className="text-4xl font-bold gold-text mb-1">
              {mode === 'used' ? results.usedGoldValue : mode === 'labor' ? results.totalWithLabor : mode === 'zakat' ? results.zakatValue : mode === 'investment' ? results.projectedValue : mode === 'tax' ? results.totalWithTax : results.goldValue}
            </div>
            <div className="text-amber-500 font-bold text-sm uppercase tracking-widest">{currency}</div>
          </div>

          {mode === 'investment' && (
            <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-3xl space-y-2 animate-in zoom-in">
              <div className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">{language === 'ar' ? 'الربح المتوقع' : 'Projected Profit'}</div>
              <div className="text-2xl font-bold text-emerald-500">+{results.profit} {currency}</div>
              <p className="text-[9px] text-slate-500 italic">
                {language === 'ar' ? '* بناءً على الأداء التاريخي المتوسط.' : '* Based on average historical performance.'}
              </p>
            </div>
          )}

          {mode === 'tax' && (
            <div className="p-6 bg-amber-500/10 border border-amber-500/20 rounded-3xl space-y-2 animate-in zoom-in">
              <div className="text-[10px] text-amber-500 font-bold uppercase tracking-widest">{language === 'ar' ? 'قيمة الضريبة' : 'Tax Amount'}</div>
              <div className="text-2xl font-bold text-white">{results.taxAmount} {currency}</div>
            </div>
          )}

          {mode === 'purity' && (
            <div className="grid grid-cols-2 gap-4 animate-in slide-in-from-bottom-2">
              <button 
                onClick={() => handleOpenTransaction?.('buy', parseFloat(weight) || 0, pricePerGram24K * (selectedKarat / 24))}
                className="py-4 rounded-2xl font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95"
              >
                <ShoppingCart size={18} />
                {language === 'ar' ? 'شراء' : 'Buy'}
              </button>
              <button 
                onClick={() => handleOpenTransaction?.('sell', parseFloat(weight) || 0, pricePerGram24K * (selectedKarat / 24))}
                className="py-4 rounded-2xl font-bold bg-slate-800 text-white border border-slate-700 hover:bg-slate-700 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Landmark size={18} />
                {language === 'ar' ? 'بيع' : 'Sell'}
              </button>
            </div>
          )}

          {mode === 'labor' && laborFee && (
            <div className="space-y-4 animate-in zoom-in duration-300">
              <div className={`p-8 rounded-[2.5rem] border flex flex-col gap-6 ${
                results.laborStatus === 'low' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' :
                results.laborStatus === 'high' ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' :
                'bg-amber-500/10 border-amber-500/20 text-amber-500'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl ${
                      results.laborStatus === 'low' ? 'bg-emerald-500/20' :
                      results.laborStatus === 'high' ? 'bg-rose-500/20' :
                      'bg-amber-500/20'
                    }`}>
                      <AlertCircle size={24} />
                    </div>
                    <div>
                      <div className="font-bold text-lg leading-none mb-1">{t.laborStatus[results.laborStatus]}</div>
                      <div className="text-[10px] uppercase tracking-widest opacity-60 font-bold">
                        {language === 'ar' ? 'تحليل السعر الإقليمي' : 'Regional Price Analysis'}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{laborFee} <span className="text-xs opacity-60">{currency}</span></div>
                    <div className="text-[10px] opacity-60 font-bold uppercase tracking-widest">{language === 'ar' ? 'سعرك' : 'Your Price'}</div>
                  </div>
                </div>
                
                {/* Enhanced Visual Gauge */}
                <div className="space-y-3">
                  <div className="relative h-4 bg-slate-900/50 rounded-full overflow-hidden flex">
                    {/* Segments */}
                    <div className="h-full bg-emerald-500/20 w-[35%] border-r border-white/5" />
                    <div className="h-full bg-amber-500/20 w-[30%] border-r border-white/5" />
                    <div className="h-full bg-rose-500/20 w-[35%]" />
                    
                    {/* Active Progress */}
                    <div 
                      className={`absolute top-0 bottom-0 left-0 transition-all duration-1000 opacity-30 ${
                        results.laborStatus === 'low' ? 'bg-emerald-500' :
                        results.laborStatus === 'high' ? 'bg-rose-500' :
                        'bg-amber-500'
                      }`}
                      style={{ width: `${results.laborPercent}%` }}
                    />

                    {/* Needle/Marker */}
                    <div 
                      className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)] z-20 transition-all duration-1000 rounded-full"
                      style={{ left: `${results.laborPercent}%`, transform: 'translateX(-50%)' }}
                    />
                  </div>

                  <div className="flex justify-between text-[9px] font-bold uppercase tracking-widest px-1">
                    <div className="flex flex-col items-start">
                      <span className="text-emerald-500">{language === 'ar' ? 'منخفض' : 'Low'}</span>
                      <span className="opacity-40 text-[7px]">{Math.round(results.avgLabor * 0.7)} {currency}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-amber-500">{language === 'ar' ? 'متوسط' : 'Average'}</span>
                      <span className="opacity-40 text-[7px]">{results.avgLabor} {currency}</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-rose-500">{language === 'ar' ? 'مرتفع' : 'High'}</span>
                      <span className="opacity-40 text-[7px]">{Math.round(results.avgLabor * 1.3)} {currency}</span>
                    </div>
                  </div>
                </div>

                <p className="text-[10px] opacity-70 leading-relaxed italic">
                  {results.laborStatus === 'low' 
                    ? (language === 'ar' ? 'هذا السعر ممتاز جداً مقارنة بمتوسط السوق. صفقة رابحة!' : 'This price is excellent compared to market average. A great deal!')
                    : results.laborStatus === 'high'
                    ? (language === 'ar' ? 'هذا السعر مرتفع. ننصح بالتفاوض للحصول على سعر أقرب للمتوسط.' : 'This price is high. We recommend negotiating for a price closer to average.')
                    : (language === 'ar' ? 'هذا السعر ضمن النطاق الطبيعي والمتعارف عليه في السوق.' : 'This price is within the normal and accepted market range.')}
                </p>
              </div>
              
              <div className="p-5 bg-slate-950/30 border border-slate-800 rounded-3xl flex justify-between items-center px-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                  <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">{t.avgLaborLabel}</span>
                </div>
                <span className="text-white font-bold text-lg">{results.avgLabor} <span className="text-xs opacity-50">{currency}</span></span>
              </div>
            </div>
          )}

          {mode === 'zakat' && (
            <div className="space-y-4 animate-in zoom-in duration-300">
              <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex justify-between items-center px-6">
                <span className="text-amber-500 text-xs font-bold">{t.nisabLabel}</span>
                <span className="text-white font-bold">85 g</span>
              </div>

              <div className={`p-6 rounded-3xl border flex flex-col gap-3 ${
                results.isZakatEligible ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-slate-800/50 border-slate-700 text-slate-400'
              }`}>
                <div className="flex items-center gap-3">
                  <ShieldCheck size={24} />
                  <div className="font-bold text-sm">
                    {results.isZakatEligible 
                      ? (language === 'ar' ? 'الوزن يتجاوز النصاب (85 جرام عيار 24)' : 'Weight exceeds Nisab (85g 24K)')
                      : (language === 'ar' ? 'الوزن أقل من النصاب' : 'Weight is below Nisab')}
                  </div>
                </div>
                <p className="text-[10px] opacity-70 leading-relaxed">
                  {language === 'ar' 
                    ? 'تجب الزكاة بنسبة 2.5% إذا بلغ الذهب الصافي (عيار 24) النصاب وحال عليه الحول.'
                    : 'Zakat is due at 2.5% if pure gold (24K) reaches Nisab and is held for one lunar year.'}
                </p>
              </div>
              
              {results.isZakatEligible && (
                <div className="space-y-3">
                  <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex justify-between items-center px-6">
                    <span className="text-slate-500 text-xs">{language === 'ar' ? 'وزن الزكاة (ذهب صافي)' : 'Zakat Weight (Pure)'}</span>
                    <span className="text-white font-bold">{results.zakatAmount} g</span>
                  </div>
                  <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex justify-between items-center px-6">
                    <span className="text-slate-500 text-xs">{t.zakatValueResult}</span>
                    <span className="text-amber-500 font-bold">{results.zakatValue} {currency}</span>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-2 px-2 pt-2 opacity-60">
                <Info size={12} className="mt-0.5 text-amber-500 shrink-0" />
                <p className="text-[9px] leading-relaxed italic">
                  {language === 'ar' 
                    ? 'تنبيه: تجب الزكاة بنسبة 2.5% من قيمة الذهب إذا بلغ النصاب (85 جرام عيار 24) وحال عليه الحول القمري.'
                    : 'Disclaimer: Zakat is due at 2.5% if the Nisab (85g 24K) is met and the gold has been held for one lunar year.'}
                </p>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div className="flex justify-between items-center px-4">
              <span className="text-slate-500 text-xs">{t.purityResult}</span>
              <span className="text-white font-bold">{results.purity}%</span>
            </div>
            <div className="flex justify-between items-center px-4">
              <span className="text-slate-500 text-xs">{language === 'ar' ? 'الوزن الصافي' : 'Net Weight'}</span>
              <span className="text-white font-bold">{results.netWeight}g</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoldCalculator;
