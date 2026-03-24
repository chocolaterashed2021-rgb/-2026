
import React from 'react';
import { Phone, Clock, Calendar, User, Trash2, History } from 'lucide-react';
import { CallHistoryItem, Language } from '../types';
import { CHARACTERS } from '../src/constants/characters';

interface CallHistoryProps {
  history: CallHistoryItem[];
  language: Language;
  onClearHistory: () => void;
  onDeleteCall: (id: string) => void;
}

const CallHistory: React.FC<CallHistoryProps> = ({
  history,
  language,
  onClearHistory,
  onDeleteCall
}) => {
  const isAr = language === 'ar';

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (isAr) {
      return `${mins} دقيقة و ${secs} ثانية`;
    }
    return `${mins}m ${secs}s`;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(isAr ? 'ar-EG' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex justify-between items-end">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-amber-500">
            <History size={24} />
            <h2 className="text-sm font-bold uppercase tracking-[0.3em]">
              {isAr ? 'سجل الاستشارات المرئية' : 'Live Call History'}
            </h2>
          </div>
          <h1 className="text-4xl font-bold serif text-white">
            {isAr ? 'مكالماتك السابقة مع الخبراء' : 'Your Past Consultations'}
          </h1>
        </div>
        {history.length > 0 && (
          <button 
            onClick={onClearHistory}
            className="flex items-center gap-2 px-4 py-2 bg-rose-500/10 text-rose-500 rounded-xl text-xs font-bold hover:bg-rose-500/20 transition-all border border-rose-500/20"
          >
            <Trash2 size={14} />
            {isAr ? 'مسح السجل بالكامل' : 'Clear All History'}
          </button>
        )}
      </header>

      {history.length === 0 ? (
        <div className="py-20 flex flex-col items-center justify-center text-center space-y-4 bg-slate-900/50 rounded-[3rem] border border-white/5">
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center text-slate-600">
            <Phone size={40} />
          </div>
          <div className="space-y-1">
            <p className="text-xl font-bold text-white">{isAr ? 'لا توجد مكالمات سابقة' : 'No call history yet'}</p>
            <p className="text-slate-500 max-w-xs">{isAr ? 'ابدأ أول استشارة مرئية لك مع أحد خبرائنا الآن.' : 'Start your first live consultation with one of our experts now.'}</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {history.slice().reverse().map((call) => {
            const character = CHARACTERS.find(c => c.id === call.characterId);
            return (
              <div 
                key={call.id}
                className="glass-card p-6 rounded-3xl border-white/5 hover:border-amber-500/20 transition-all group flex items-center gap-6"
              >
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg"
                  style={{ backgroundColor: `${character?.color}20`, border: `1px solid ${character?.color}40` }}
                >
                  {character?.icon}
                </div>
                
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                      <User size={12} className="text-amber-500" />
                      {isAr ? 'الخبير' : 'Expert'}
                    </p>
                    <p className="font-bold text-white text-lg">{character?.name[language]}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                      <Calendar size={12} className="text-amber-500" />
                      {isAr ? 'التاريخ' : 'Date'}
                    </p>
                    <p className="text-slate-300 text-sm">{formatDate(call.date)}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                      <Clock size={12} className="text-amber-500" />
                      {isAr ? 'المدة' : 'Duration'}
                    </p>
                    <p className="text-slate-300 text-sm">{formatDuration(call.durationSeconds)}</p>
                  </div>
                </div>

                <button 
                  onClick={() => onDeleteCall(call.id)}
                  className="p-3 text-slate-600 hover:text-rose-500 hover:bg-rose-500/10 rounded-2xl transition-all opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CallHistory;
