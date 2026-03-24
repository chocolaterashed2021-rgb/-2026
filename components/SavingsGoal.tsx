
import React from 'react';
import { Target, Trophy, Plus, ArrowRight, Wallet, Sparkles } from 'lucide-react';
import { useAppContext } from '../src/context/AppContext';

const SavingsGoal: React.FC = () => {
  const { language, savingsGoals: goals } = useAppContext();
  const isAr = language === 'ar';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/10 rounded-xl text-indigo-500">
            <Target size={20} />
          </div>
          <h3 className="font-bold text-white text-sm uppercase tracking-widest">
            {isAr ? 'أهداف الادخار' : 'Savings Goals'}
          </h3>
        </div>
        <button className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-slate-400 transition-colors">
          <Plus size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map(goal => {
          const progress = Math.min(100, (goal.currentWeight / goal.targetWeight) * 100);
          const isCompleted = progress >= 100;

          return (
            <div key={goal.id} className="glass-card rounded-3xl p-6 border-white/5 hover:border-indigo-500/30 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-white mb-1">{isAr ? goal.title.ar : goal.title.en}</h4>
                  <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                    <Wallet size={12} />
                    {goal.currentWeight}g / {goal.targetWeight}g
                  </div>
                </div>
                <div className={`p-2 rounded-xl ${isCompleted ? 'bg-emerald-500/20 text-emerald-500' : 'bg-indigo-500/20 text-indigo-500'}`}>
                  {isCompleted ? <Trophy size={18} /> : <Sparkles size={18} />}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-slate-500">{isAr ? 'التقدم' : 'Progress'}</span>
                  <span className={isCompleted ? 'text-emerald-500' : 'text-indigo-500'}>{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-slate-900/50 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${isCompleted ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <button className="w-full mt-6 py-3 bg-white/5 hover:bg-indigo-500 hover:text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                {isAr ? 'إضافة مدخرات' : 'Add Savings'}
                <ArrowRight size={14} className={isAr ? 'rotate-180' : ''} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SavingsGoal;
