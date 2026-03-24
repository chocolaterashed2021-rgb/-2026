
import React, { useState, useMemo } from 'react';
import { RefreshCw, DollarSign, ArrowRightLeft, Globe } from 'lucide-react';
import { Language, ExchangeRates } from '../types';

interface CurrencyConverterProps {
  language: Language;
  exchangeRates: ExchangeRates;
}

const CurrencyConverter: React.FC<CurrencyConverterProps> = ({ language, exchangeRates }) => {
  const isAr = language === 'ar';
  const [amount, setAmount] = useState<number>(1000);
  const [fromCurrency, setFromCurrency] = useState<string>('AED');
  const [toCurrency, setToCurrency] = useState<string>('USD');

  const currencies = [
    { code: 'AED', name: isAr ? 'درهم إماراتي' : 'UAE Dirham' },
    { code: 'USD', name: isAr ? 'دولار أمريكي' : 'US Dollar' },
    { code: 'EUR', name: isAr ? 'يورو' : 'Euro' },
    { code: 'GBP', name: isAr ? 'جنيه إسترليني' : 'British Pound' },
    { code: 'INR', name: isAr ? 'روبية هندية' : 'Indian Rupee' },
    { code: 'SAR', name: isAr ? 'ريال سعودي' : 'Saudi Riyal' },
  ];

  const convertedAmount = useMemo(() => {
    if (fromCurrency === toCurrency) return amount;
    
    // Convert from source to AED first
    const inAED = fromCurrency === 'AED' ? amount : amount / (exchangeRates[fromCurrency as keyof ExchangeRates] || 1);
    
    // Convert from AED to target
    const result = toCurrency === 'AED' ? inAED : inAED * (exchangeRates[toCurrency as keyof ExchangeRates] || 1);
    
    return result;
  }, [amount, fromCurrency, toCurrency, exchangeRates]);

  const t = {
    title: isAr ? 'محول العملات' : 'Currency Converter',
    amount: isAr ? 'المبلغ' : 'Amount',
    from: isAr ? 'من' : 'From',
    to: isAr ? 'إلى' : 'To',
    result: isAr ? 'النتيجة التقريبية' : 'Approximate Result',
  };

  return (
    <div className="glass-card p-6 rounded-3xl border border-white/5 space-y-6">
      <div className="flex items-center gap-2 text-amber-500 mb-2">
        <Globe size={18} />
        <h3 className="text-sm font-bold uppercase tracking-widest">{t.title}</h3>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t.amount}</label>
          <input 
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500/50"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t.from}</label>
            <select 
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none"
            >
              {currencies.map(c => <option key={c.code} value={c.code}>{c.code} - {c.name}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t.to}</label>
            <select 
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none"
            >
              {currencies.map(c => <option key={c.code} value={c.code}>{c.code} - {c.name}</option>)}
            </select>
          </div>
        </div>

        <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl text-center">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">{t.result}</p>
          <div className="flex items-center justify-center gap-2">
            <span className="text-2xl font-bold text-white font-mono">{convertedAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
            <span className="text-amber-500 font-bold">{toCurrency}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;
