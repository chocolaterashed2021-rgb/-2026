import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, BellRing, Plus, Trash2, TrendingUp, TrendingDown, Smartphone, MessageSquare, Info, X, Check, AlertCircle } from 'lucide-react';
import { useAppContext } from '../../src/context/AppContext';

const PriceAlertsUI: React.FC = () => {
  const { 
    alerts, 
    language, 
    selectedCurrency: currency,
    handleAddAlert: contextAddAlert,
    handleToggleAlert,
    handleDeleteAlert,
    marketData
  } = useAppContext();

  const isAr = language === 'ar';

  const [isAdding, setIsAdding] = useState(false);
  const [newAlert, setNewAlert] = useState<any>({
    karat: '21K',
    targetValue: marketData?.['21K']?.price || 0,
    condition: 'below',
    channels: { inApp: true, push: true, email: false },
  });

  const handleAddAlert = () => {
    contextAddAlert({
      karat: newAlert.karat,
      targetValue: newAlert.targetValue,
      condition: newAlert.condition,
      channels: newAlert.channels,
    });
    setIsAdding(false);
  };

  const toggleAlert = (id: string) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, isActive: !a.isActive } : a));
  };

  const deleteAlert = (id: string) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#05070A] pb-24 text-white p-6">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold serif gold-text uppercase tracking-wider">تنبيهات الأسعار</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-1">لا تفوت فرصة الاستثمار المثالية</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAdding(true)}
          className="w-12 h-12 rounded-2xl bg-[#D4AF37] text-black flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.4)]"
        >
          <Plus size={24} />
        </motion.button>
      </header>

      {/* Active Alerts List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {alerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`glass-card rounded-3xl p-6 border-white/5 relative overflow-hidden transition-all ${!alert.isActive && 'opacity-50 grayscale'}`}
            >
              <div className="flex justify-between items-start relative z-10">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${alert.condition === 'above' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                    {alert.condition === 'above' ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{isAr ? 'ذهب' : 'Gold'} {alert.karat}</h3>
                    <p className="text-xs text-gray-500">
                      {isAr ? 'تنبيه عندما يكون السعر' : 'Alert when price is'} {alert.condition === 'above' ? (isAr ? 'أعلى من' : 'above') : (isAr ? 'أقل من' : 'below')} <span className="text-[#D4AF37] font-bold">{alert.targetValue} {currency}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleAlert(alert.id)}
                    className={`w-10 h-6 rounded-full transition-all relative ${alert.isActive ? 'bg-[#D4AF37]' : 'bg-white/10'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${alert.isActive ? 'right-1' : 'left-1'}`} />
                  </button>
                  <button
                    onClick={() => handleDeleteAlert(alert.id)}
                    className="p-2 text-gray-500 hover:text-rose-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <div className="mt-6 flex gap-4 border-t border-white/5 pt-4">
                <div className="flex items-center gap-2">
                  <Smartphone size={14} className={alert.channels.push ? 'text-[#D4AF37]' : 'text-gray-600'} />
                  <span className="text-[10px] font-bold uppercase tracking-tighter text-gray-500">Push</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bell size={14} className={alert.channels.inApp ? 'text-[#D4AF37]' : 'text-gray-600'} />
                  <span className="text-[10px] font-bold uppercase tracking-tighter text-gray-500">In-App</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageSquare size={14} className={alert.channels.email ? 'text-[#D4AF37]' : 'text-gray-600'} />
                  <span className="text-[10px] font-bold uppercase tracking-tighter text-gray-500">Email</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {alerts.length === 0 && (
          <div className="text-center py-20 opacity-30">
            <Bell size={48} className="mx-auto mb-4" />
            <p className="text-sm">لا توجد تنبيهات نشطة حالياً</p>
          </div>
        )}
      </div>

      {/* Add Alert Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-[1000] flex items-end sm:items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdding(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="w-full max-w-lg bg-[#0A0C10] border border-white/10 rounded-t-[2.5rem] sm:rounded-[2.5rem] p-8 relative z-10"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold serif gold-text">إضافة تنبيه جديد</h2>
                <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-6">
                {/* Karat Selection */}
                <div className="space-y-3">
                  <label className="text-xs text-gray-500 font-bold uppercase tracking-widest">اختر العيار</label>
                  <div className="grid grid-cols-4 gap-2">
                    {['24K', '22K', '21K', '18K'].map((k) => (
                      <button
                        key={k}
                        onClick={() => setNewAlert({ ...newAlert, karat: k })}
                        className={`py-3 rounded-xl text-sm font-bold transition-all ${newAlert.karat === k ? 'bg-[#D4AF37] text-black' : 'bg-white/5 text-gray-500 border border-white/5'}`}
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Target Price */}
                <div className="space-y-3">
                  <label className="text-xs text-gray-500 font-bold uppercase tracking-widest">{isAr ? 'السعر المستهدف' : 'Target Price'} ({currency})</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={newAlert.targetValue}
                      onChange={(e) => setNewAlert({ ...newAlert, targetValue: parseFloat(e.target.value) })}
                      className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-6 text-xl font-bold focus:border-[#D4AF37] outline-none transition-all"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                      <button
                        onClick={() => setNewAlert({ ...newAlert, condition: 'above' })}
                        className={`p-2 rounded-lg transition-all ${newAlert.condition === 'above' ? 'bg-emerald-500 text-white' : 'bg-white/5 text-gray-500'}`}
                      >
                        <TrendingUp size={18} />
                      </button>
                      <button
                        onClick={() => setNewAlert({ ...newAlert, condition: 'below' })}
                        className={`p-2 rounded-lg transition-all ${newAlert.condition === 'below' ? 'bg-rose-500 text-white' : 'bg-white/5 text-gray-500'}`}
                      >
                        <TrendingDown size={18} />
                      </button>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-500">{isAr ? 'السعر الحالي لعيار' : 'Current price for'} {newAlert.karat}: {marketData?.[newAlert.karat as keyof typeof marketData]?.price} {currency}</p>
                </div>

                {/* Channels */}
                <div className="space-y-3">
                  <label className="text-xs text-gray-500 font-bold uppercase tracking-widest">قنوات التنبيه</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'inApp', label: 'In-App', icon: Bell },
                      { id: 'push', label: 'Push', icon: Smartphone },
                      { id: 'email', label: 'Email', icon: MessageSquare },
                    ].map((channel) => (
                      <button
                        key={channel.id}
                        onClick={() => setNewAlert({
                          ...newAlert,
                          channels: {
                            ...newAlert.channels!,
                            [channel.id]: !newAlert.channels![channel.id as keyof typeof newAlert.channels]
                          }
                        })}
                        className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${newAlert.channels![channel.id as keyof typeof newAlert.channels] ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37]' : 'bg-white/5 border-white/5 text-gray-500'}`}
                      >
                        <channel.icon size={20} />
                        <span className="text-[10px] font-bold uppercase">{channel.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleAddAlert}
                  className="w-full py-5 bg-[#D4AF37] text-black font-bold rounded-2xl shadow-[0_0_30px_rgba(212,175,55,0.3)] mt-4 flex items-center justify-center gap-2"
                >
                  <Check size={20} />
                  تفعيل التنبيه
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Info Section */}
      <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 flex gap-3 items-start">
        <Info size={18} className="text-gray-500 mt-0.5 flex-shrink-0" />
        <p className="text-[10px] text-gray-500 leading-relaxed">
          تعتمد التنبيهات على أسعار السوق العالمية المحدثة. قد يتأخر وصول التنبيه بضع ثوانٍ حسب سرعة الاتصال بالإنترنت وإعدادات الجهاز.
        </p>
      </div>
    </div>
  );
};

export default PriceAlertsUI;
