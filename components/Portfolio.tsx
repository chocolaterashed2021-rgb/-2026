
import React, { useState } from 'react';
import { ShoppingCart, Plus, Scale, Coins, TrendingUp, TrendingDown, Trash2, History, Briefcase, DollarSign } from 'lucide-react';
import { useAppContext } from '../src/context/AppContext';
import { PurchaseRecord, GoldMarketData } from '../types';

const Portfolio: React.FC = () => {
  const { 
    language, 
    selectedCurrency: currency, 
    userProfile, 
    marketData, 
    handleAddPurchase: onAddPurchase, 
    handleDeletePurchase: onDeletePurchase 
  } = useAppContext();

  const purchases = userProfile.portfolio.purchases;

  const [isAdding, setIsAdding] = useState(false);
  const [newPurchase, setNewPurchase] = useState<Omit<PurchaseRecord, 'id'>>({
    date: new Date().toISOString().split('T')[0],
    weight: 0,
    karat: '24K',
    assetType: 'gold',
    pricePerGram: 0,
    laborFee: 0,
    totalPrice: 0,
    notes: ''
  });

  const stats = purchases.reduce((acc, p) => {
    let currentPrice = 0;
    if (p.assetType === 'gold') {
      const currentPriceKey = `gold${p.karat}` as keyof GoldMarketData;
      currentPrice = (marketData[currentPriceKey] as any)?.price || 0;
    } else if (p.assetType === 'silver') {
      currentPrice = marketData.silver.price;
    } else if (p.assetType === 'diamond') {
      // For diamonds, we use the purchase price as current value for now or a mock appreciation
      currentPrice = p.pricePerGram * 1.05; // 5% appreciation mock
    }

    const currentValue = p.weight * currentPrice;
    const profit = currentValue - p.totalPrice;
    
    return {
      totalInvested: acc.totalInvested + p.totalPrice,
      currentValue: acc.currentValue + currentValue,
      totalProfit: acc.totalProfit + profit,
      totalWeight: acc.totalWeight + (p.assetType === 'gold' ? p.weight : 0)
    };
  }, { totalInvested: 0, currentValue: 0, totalProfit: 0, totalWeight: 0 });

  const profitPercent = stats.totalInvested > 0 ? (stats.totalProfit / stats.totalInvested) * 100 : 0;

  const t = {
    title: language === 'ar' ? 'محفظة الأصول الخاصة بي' : 'My Asset Portfolio',
    addBtn: language === 'ar' ? 'إضافة عملية شراء' : 'Add Purchase',
    totalInvested: language === 'ar' ? 'إجمالي المستثمر' : 'Total Invested',
    currentValue: language === 'ar' ? 'القيمة الحالية' : 'Current Value',
    totalProfit: language === 'ar' ? 'إجمالي الربح/الخسارة' : 'Total Profit/Loss',
    weight: language === 'ar' ? 'الوزن' : 'Weight',
    karat: language === 'ar' ? 'العيار / النوع' : 'Karat / Type',
    assetType: language === 'ar' ? 'نوع الأصل' : 'Asset Type',
    price: language === 'ar' ? 'السعر' : 'Price',
    labor: language === 'ar' ? 'المصنعية' : 'Labor',
    date: language === 'ar' ? 'التاريخ' : 'Date',
    save: language === 'ar' ? 'حفظ' : 'Save',
    cancel: language === 'ar' ? 'إلغاء' : 'Cancel',
    empty: language === 'ar' ? 'لا يوجد عمليات شراء مسجلة بعد.' : 'No purchases recorded yet.',
    gold: language === 'ar' ? 'ذهب' : 'Gold',
    silver: language === 'ar' ? 'فضة' : 'Silver',
    diamond: language === 'ar' ? 'ألماس' : 'Diamond'
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-3xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <Briefcase size={48} className="text-amber-500" />
          </div>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{t.totalInvested}</p>
          <p className="text-2xl font-bold text-white tracking-tight">{stats.totalInvested.toLocaleString()} <span className="text-xs text-amber-500">{currency}</span></p>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <TrendingUp size={48} className="text-emerald-500" />
          </div>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{t.currentValue}</p>
          <p className="text-2xl font-bold text-white tracking-tight">{stats.currentValue.toLocaleString()} <span className="text-xs text-amber-500">{currency}</span></p>
        </div>

        <div className={`glass-card p-6 rounded-3xl border relative overflow-hidden group ${stats.totalProfit >= 0 ? 'border-emerald-500/20' : 'border-rose-500/20'}`}>
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            {stats.totalProfit >= 0 ? <TrendingUp size={48} className="text-emerald-500" /> : <TrendingDown size={48} className="text-rose-500" />}
          </div>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{t.totalProfit}</p>
          <div className="flex items-baseline gap-2">
            <p className={`text-2xl font-bold tracking-tight ${stats.totalProfit >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
              {stats.totalProfit.toLocaleString()} <span className="text-xs">{currency}</span>
            </p>
            <span className={`text-xs font-bold ${stats.totalProfit >= 0 ? 'text-emerald-500/50' : 'text-rose-500/50'}`}>
              ({profitPercent.toFixed(1)}%)
            </span>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-white serif flex items-center gap-3">
          <History className="text-amber-500" />
          {t.title}
        </h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="px-6 py-3 gold-gradient rounded-2xl text-slate-950 text-xs font-bold shadow-lg shadow-amber-500/20 flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <Plus size={16} />
          {t.addBtn}
        </button>
      </div>

      {isAdding && (
        <div className="glass-card p-8 rounded-[2.5rem] border border-amber-500/20 animate-in zoom-in duration-300">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.assetType}</label>
              <select 
                value={newPurchase.assetType}
                onChange={e => setNewPurchase({...newPurchase, assetType: e.target.value as any})}
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 outline-none"
              >
                <option value="gold">{t.gold}</option>
                <option value="silver">{t.silver}</option>
                <option value="diamond">{t.diamond}</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.date}</label>
              <input 
                type="date" 
                value={newPurchase.date}
                onChange={e => setNewPurchase({...newPurchase, date: e.target.value})}
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.weight} ({newPurchase.assetType === 'diamond' ? 'ct' : 'g'})</label>
              <input 
                type="number" 
                placeholder="0.00"
                onChange={e => {
                  const w = parseFloat(e.target.value) || 0;
                  setNewPurchase({...newPurchase, weight: w, totalPrice: w * newPurchase.pricePerGram + (w * newPurchase.laborFee)});
                }}
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 outline-none"
              />
            </div>
            {newPurchase.assetType === 'gold' && (
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.karat}</label>
                <select 
                  value={newPurchase.karat}
                  onChange={e => setNewPurchase({...newPurchase, karat: e.target.value})}
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 outline-none"
                >
                  {['24K', '22K', '21K', '18K', '14K'].map(k => <option key={k} value={k}>{k}</option>)}
                </select>
              </div>
            )}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.price} / {newPurchase.assetType === 'diamond' ? 'ct' : 'g'}</label>
              <input 
                type="number" 
                placeholder="0.00"
                onChange={e => {
                  const p = parseFloat(e.target.value) || 0;
                  setNewPurchase({...newPurchase, pricePerGram: p, totalPrice: newPurchase.weight * p + (newPurchase.weight * newPurchase.laborFee)});
                }}
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.labor} / {newPurchase.assetType === 'diamond' ? 'ct' : 'g'}</label>
              <input 
                type="number" 
                placeholder="0.00"
                onChange={e => {
                  const l = parseFloat(e.target.value) || 0;
                  setNewPurchase({...newPurchase, laborFee: l, totalPrice: newPurchase.weight * newPurchase.pricePerGram + (newPurchase.weight * l)});
                }}
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-amber-500/50 outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total</label>
              <div className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-amber-500 font-bold">
                {newPurchase.totalPrice.toLocaleString()} {currency}
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-4">
            <button onClick={() => setIsAdding(false)} className="px-6 py-3 bg-slate-800 text-slate-300 rounded-xl text-xs font-bold hover:bg-slate-700 transition-colors">{t.cancel}</button>
            <button 
              onClick={() => {
                onAddPurchase(newPurchase);
                setIsAdding(false);
              }}
              className="px-8 py-3 gold-gradient text-slate-950 rounded-xl text-xs font-bold shadow-lg shadow-amber-500/20"
            >
              {t.save}
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {purchases.length === 0 ? (
          <div className="text-center py-20 bg-slate-950/30 rounded-[2.5rem] border border-dashed border-slate-800">
            <ShoppingCart size={48} className="mx-auto text-slate-700 mb-4 opacity-20" />
            <p className="text-slate-500 font-medium">{t.empty}</p>
          </div>
        ) : (
          purchases.map((p) => {
            let currentPrice = 0;
            if (p.assetType === 'gold') {
              const currentPriceKey = `gold${p.karat}` as keyof GoldMarketData;
              currentPrice = (marketData[currentPriceKey] as any)?.price || 0;
            } else if (p.assetType === 'silver') {
              currentPrice = marketData.silver.price;
            } else if (p.assetType === 'diamond') {
              currentPrice = p.pricePerGram * 1.05;
            }

            const currentValue = p.weight * currentPrice;
            const profit = currentValue - p.totalPrice;
            const isProfit = profit >= 0;

            return (
              <div key={p.id} className="glass-card p-6 rounded-3xl border border-white/5 hover:border-amber-500/20 transition-all group">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                      {p.assetType === 'gold' ? <Coins size={24} /> : p.assetType === 'silver' ? <Scale size={24} /> : <DollarSign size={24} />}
                    </div>
                    <div>
                      <h3 className="font-bold text-white flex items-center gap-2">
                        {p.weight}{p.assetType === 'diamond' ? 'ct' : 'g'} {p.assetType === 'gold' ? p.karat : p.assetType}
                        <span className="text-[10px] px-2 py-0.5 bg-slate-800 rounded-full text-slate-400 font-normal">{p.date}</span>
                      </h3>
                      <p className="text-xs text-slate-500">
                        {t.price}: {p.pricePerGram} | {t.labor}: {p.laborFee}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{t.currentValue}</p>
                      <p className="font-bold text-white">{currentValue.toLocaleString()} <span className="text-[10px] text-amber-500">{currency}</span></p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{t.totalProfit}</p>
                      <p className={`font-bold flex items-center gap-1 justify-end ${isProfit ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {isProfit ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        {Math.abs(profit).toLocaleString()}
                      </p>
                    </div>
                    <button 
                      onClick={() => onDeletePurchase(p.id)}
                      className="p-3 bg-rose-500/10 text-rose-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity hover:bg-rose-500 hover:text-white"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Portfolio;
