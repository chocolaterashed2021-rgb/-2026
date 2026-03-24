
import React from 'react';
import { User, Shield, Globe, Volume2, ChevronRight, LogOut, CreditCard } from 'lucide-react';
import { useAppContext } from '../src/context/AppContext';
import { Language, Currency } from '../types';

const Settings: React.FC = () => {
  const { 
    language, 
    userProfile, 
    handleLanguageChange: onLanguageChange, 
    handleCurrencyChange: onCurrencyChange, 
    handleSpeechRateChange: onSpeechRateChange, 
    handleVoiceToggle: onVoiceToggle, 
    handleGlobalVoiceChange: onGlobalVoiceChange, 
    selectedCurrency 
  } = useAppContext();

  const isAr = language === 'ar';

  const voices = ['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr'];

  const sections = [
    {
      title: isAr ? 'الملف الشخصي' : 'Profile',
      icon: <User size={20} className="text-amber-500" />,
      items: [
        { label: isAr ? 'الاسم' : 'Name', value: userProfile.name },
        { label: isAr ? 'المستوى' : 'Tier', value: userProfile.tier.toUpperCase(), badge: true },
      ]
    },
    {
      title: isAr ? 'التفضيلات' : 'Preferences',
      icon: <Globe size={20} className="text-amber-500" />,
      items: [
        { 
          label: isAr ? 'اللغة' : 'Language', 
          value: isAr ? 'العربية' : 'English',
          action: () => onLanguageChange(language === 'ar' ? 'en' : 'ar')
        },
        { 
          label: isAr ? 'العملة' : 'Currency', 
          value: selectedCurrency,
          action: () => {
            const currencies: Currency[] = ['AED', 'USD', 'SAR', 'JPY'];
            const next = currencies[(currencies.indexOf(selectedCurrency) + 1) % currencies.length];
            onCurrencyChange(next);
          }
        },
      ]
    },
    {
      title: isAr ? 'الصوت والتنبيهات' : 'Audio & Notifications',
      icon: <Volume2 size={20} className="text-amber-500" />,
      items: [
        { 
          label: isAr ? 'المساعد الصوتي (TTS)' : 'Voice Assistant (TTS)', 
          value: userProfile.voiceEnabled ? (isAr ? 'مفعل' : 'Enabled') : (isAr ? 'معطل' : 'Disabled'),
          action: () => onVoiceToggle(!userProfile.voiceEnabled)
        },
        { 
          label: isAr ? 'صوت المساعد' : 'Assistant Voice', 
          value: userProfile.globalVoice || 'Kore',
          action: () => {
            const next = voices[(voices.indexOf(userProfile.globalVoice || 'Kore') + 1) % voices.length];
            onGlobalVoiceChange(next);
          }
        },
        { label: isAr ? 'تنبيهات الأسعار' : 'Price Alerts', value: isAr ? 'مفعل' : 'Enabled' },
        { 
          label: isAr ? 'سرعة الكلام' : 'Speech Rate', 
          value: `${userProfile.speechRate.toFixed(1)}x`,
          custom: (
            <div className="w-full mt-4 space-y-2">
              <input 
                type="range" 
                min="0.5" 
                max="2.0" 
                step="0.1" 
                value={userProfile.speechRate} 
                onChange={(e) => onSpeechRateChange(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                <span>{isAr ? 'بطيء' : 'Slow'}</span>
                <span>{isAr ? 'سريع' : 'Fast'}</span>
              </div>
            </div>
          )
        },
      ]
    },
    {
      title: isAr ? 'الأمان والدفع' : 'Security & Payment',
      icon: <Shield size={20} className="text-amber-500" />,
      items: [
        { label: isAr ? 'طرق الدفع' : 'Payment Methods', value: 'Visa **** 4421', icon: <CreditCard size={14} /> },
        { label: isAr ? 'الخصوصية' : 'Privacy Settings', value: '' },
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold serif gold-text">{isAr ? 'الإعدادات' : 'Settings'}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section, idx) => (
          <div key={idx} className="glass-card rounded-[2rem] p-8 space-y-6">
            <div className="flex items-center gap-3 border-b border-white/5 pb-4">
              {section.icon}
              <h3 className="font-bold text-lg">{section.title}</h3>
            </div>
            
            <div className="space-y-4">
              {section.items.map((item: any, i) => (
                <div key={i} className="space-y-2">
                  <div 
                    onClick={item.action}
                    className={`flex items-center justify-between p-4 rounded-2xl transition-all ${item.action ? 'hover:bg-white/5 cursor-pointer' : 'bg-slate-950/30'}`}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span className="text-slate-400 text-sm">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.badge ? (
                        <span className="px-3 py-1 bg-amber-500 text-slate-950 text-[10px] font-bold rounded-full">
                          {item.value}
                        </span>
                      ) : (
                        <span className="text-white font-medium text-sm">{item.value}</span>
                      )}
                      {item.action && <ChevronRight size={16} className={`text-slate-600 ${isAr ? 'rotate-180' : ''}`} />}
                    </div>
                  </div>
                  {item.custom}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button className="w-full p-6 bg-rose-500/10 text-rose-500 rounded-[2rem] border border-rose-500/20 font-bold flex items-center justify-center gap-3 hover:bg-rose-500/20 transition-all">
        <LogOut size={20} />
        {isAr ? 'تسجيل الخروج' : 'Logout'}
      </button>
    </div>
  );
};

export default Settings;
