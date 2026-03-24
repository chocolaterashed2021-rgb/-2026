
import React, { useState } from 'react';
import { Bell, Plus, Trash2, Globe, Coins, Target, History, CheckCircle2 } from 'lucide-react';
import { useAppContext } from '../src/context/AppContext';
import { Region } from '../types';
import { useAppSounds } from '../hooks/useAppSounds';

const PriceAlerts: React.FC = () => {
  const { 
    language, 
    alerts, 
    handleAddAlert: onAddAlert, 
    handleToggleAlert: onToggleAlert, 
    handleDeleteAlert: onDeleteAlert,
    marketData,
    selectedCurrency: currency,
    triggeredAlerts = []
  } = useAppContext();

  const currentPrices: Record<string, number> = {
    gold24K: marketData.gold24K.price,
    gold22K: marketData.gold22K.price,
    gold21K: marketData.gold21K.price,
    gold18K: marketData.gold18K.price,
    gold14K: marketData.gold14K.price,
    silver: marketData.silver.price,
  };

  const { playClick, playSuccess, playAlert } = useAppSounds();
  const [isAdding, setIsAdding] = useState(false);
  const [newAlert, setNewAlert] = useState({
    karat: '24K',
    region: 'UAE' as Region,
    type: 'target_price' as const,
    targetValue: 0,
    channels: ['in-app' as const]
  });

  const t = {
    title: language === 'ar' ? 'تنبيهات الأسعار' : 'Price Alerts',
    addBtn: language === 'ar' ? 'إضافة تنبيه جديد' : 'Add New Alert',
    noAlerts: language === 'ar' ? 'لا توجد تنبيهات نشطة حالياً' : 'No active alerts currently',
    karat: language === 'ar' ? 'العيار' : 'Karat',
    region: language === 'ar' ? 'المنطقة' : 'Region',
    targetPrice: language === 'ar' ? 'السعر المستهدف' : 'Target Price',
    save: language === 'ar' ? 'حفظ التنبيه' : 'Save Alert',
    cancel: language === 'ar' ? 'إلغاء' : 'Cancel',
    current: language === 'ar' ? 'السعر الحالي' : 'Current Price',
    status: language === 'ar' ? 'الحالة' : 'Status',
    active: language === 'ar' ? 'نشط' : 'Active',
    inactive: language === 'ar' ? 'متوقف' : 'Inactive',
  };

  const karats = ['24K', '22K', '21K', '18K', '14K'];
  const regions: Region[] = ['UAE', 'SA'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddAlert(newAlert);
    setIsAdding(false);
    playSuccess();
    setNewAlert({ ...newAlert, targetValue: 0 });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3 serif tracking-tight">
            <Bell className="text-amber-500" />
            {t.title}
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            {language === 'ar' ? 'احصل على إشعارات فورية عند وصول الذهب للسعر المطلوب' : 'Get instant notifications when gold reaches your target price'}
          </p>
        </div>
        {!isAdding && (
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 px-6 py-3 gold-gradient text-slate-950 rounded-2xl font-bold hover:opacity-90 transition-all shadow-lg shadow-amber-500/20"
          >
            <Plus size={18} />
            {t.addBtn}
          </button>
        )}
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="glass-card border border-amber-500/30 p-8 rounded-[2.5rem] space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Coins size={14} className="text-amber-500" />
                {t.karat}
              </label>
              <select 
                value={newAlert.karat}
                onChange={(e) => setNewAlert({...newAlert, karat: e.target.value})}
                className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-amber-500/50 backdrop-blur-md"
              >
                {karats.map(k => <option key={k} value={k}>{k}</option>)}
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Globe size={14} className="text-amber-500" />
                {t.region}
              </label>
              <select 
                value={newAlert.region}
                onChange={(e) => setNewAlert({...newAlert, region: e.target.value as Region})}
                className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-amber-500/50 backdrop-blur-md"
              >
                {regions.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Target size={14} className="text-amber-500" />
                {t.targetPrice} ({currency})
              </label>
              <input 
                type="number" 
                required
                value={newAlert.targetValue || ''}
                onChange={(e) => setNewAlert({...newAlert, targetValue: parseFloat(e.target.value)})}
                placeholder="0.00"
                className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-amber-500/50 backdrop-blur-md"
              />
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <button 
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-8 py-3 text-slate-400 hover:text-white transition-colors font-bold uppercase tracking-widest text-[10px]"
            >
              {t.cancel}
            </button>
            <button 
              type="submit"
              className="px-10 py-3 gold-gradient text-slate-950 rounded-2xl font-bold hover:opacity-90 transition-all shadow-lg shadow-amber-500/20"
            >
              {t.save}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-6">
        {alerts.length === 0 ? (
          <div className="glass-card border border-slate-800 border-dashed rounded-[2.5rem] p-16 text-center">
            <Bell size={64} className="text-slate-800 mx-auto mb-6" />
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">{t.noAlerts}</p>
          </div>
        ) : (
          alerts.map(alert => {
            const currentPrice = currentPrices[`gold${alert.karat}`] || 0;
            const isReached = alert.type === 'target_price' && currentPrice >= alert.targetValue;

            return (
              <div key={alert.id} className={`glass-card border ${isReached ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-slate-800'} p-8 rounded-[2rem] flex flex-col md:flex-row md:items-center justify-between gap-8 transition-all relative group overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-amber-500/10 transition-all" />
                
                <div className="flex items-center gap-6 relative z-10">
                  <div className={`p-4 rounded-2xl shadow-lg ${alert.isActive ? 'gold-gradient text-slate-950' : 'bg-slate-800 text-slate-500'}`}>
                    <Bell size={28} />
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h4 className="font-bold text-xl serif tracking-tight">{alert.karat} Gold</h4>
                      <span className="text-[10px] bg-slate-800 px-3 py-1 rounded-full text-slate-400 uppercase tracking-[0.2em] font-bold">{alert.region}</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-1">
                      {t.targetPrice}: <span className="text-white font-bold">{alert.targetValue.toLocaleString()} {currency}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-12 relative z-10">
                  <div className="text-right hidden md:block">
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-2">{t.current}</p>
                    <p className={`text-xl font-bold tracking-tight ${isReached ? 'text-emerald-500' : 'text-slate-300'}`}>
                      {currentPrice.toLocaleString()} {currency}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => { onToggleAlert(alert.id); playClick(); }}
                      className={`px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${alert.isActive ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-slate-800 text-slate-500 border border-slate-700'}`}
                    >
                      {alert.isActive ? t.active : t.inactive}
                    </button>
                    <button 
                      onClick={() => { onDeleteAlert(alert.id); playAlert(); }}
                      className="p-3 text-slate-500 hover:text-rose-500 transition-all hover:bg-rose-500/10 rounded-xl"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

                {isReached && alert.isActive && (
                  <div className="md:absolute md:top-4 md:right-4 flex items-center gap-2 bg-emerald-500 text-slate-950 px-4 py-1.5 rounded-full text-[10px] font-bold animate-pulse shadow-lg shadow-emerald-500/20">
                    <CheckCircle2 size={14} />
                    {language === 'ar' ? 'تم الوصول للسعر!' : 'Price Reached!'}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {triggeredAlerts.length > 0 && (
        <div className="mt-16 space-y-6">
          <div className="flex items-center gap-3">
            <History className="text-amber-500" size={24} />
            <h3 className="text-xl font-bold serif gold-text">
              {language === 'ar' ? 'سجل التنبيهات' : 'Alert History'}
            </h3>
          </div>
          
          <div className="space-y-4">
            {triggeredAlerts.map((alert, i) => (
              <div key={`${alert.id}-${i}`} className="glass-card p-6 rounded-2xl border border-white/5 flex items-center justify-between group hover:border-amber-500/20 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">{alert.karat} Gold</h4>
                    <p className="text-[10px] text-slate-500">
                      {language === 'ar' ? 'تم الوصول للسعر: ' : 'Reached: '}
                      <span className="text-amber-500 font-bold">{alert.targetValue} {currency}</span>
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 font-bold uppercase">
                    {new Date(alert.createdAt).toLocaleTimeString(language === 'ar' ? 'ar-AE' : 'en-US', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                  <p className="text-[8px] text-slate-600">
                    {new Date(alert.createdAt).toLocaleDateString(language === 'ar' ? 'ar-AE' : 'en-US')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PriceAlerts;
