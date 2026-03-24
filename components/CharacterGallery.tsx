
import React from 'react';
import { Users, ChevronRight, Star, ShieldCheck, Sparkles, Compass, LineChart, Heart, Sliders } from 'lucide-react';
import { useAppContext } from '../src/context/AppContext';
import { CHARACTERS } from '../src/constants/characters';

const CharacterGallery: React.FC = () => {
  const { 
    language, 
    handleViewProfile: onViewProfile, 
    selectedCharacter: selectedCharacterId 
  } = useAppContext();

  const isAr = language === 'ar';

  return (
    <div className="space-y-12 pb-20">
      <header className="space-y-4">
        <div className="flex items-center gap-3 text-amber-500">
          <Users size={24} />
          <h2 className="text-sm font-bold uppercase tracking-[0.3em]">
            {isAr ? 'فريق خبراء دبي كارات' : 'Dubai Karat Expert Team'}
          </h2>
        </div>
        <h1 className="text-5xl font-bold serif tracking-tight text-white max-w-2xl leading-tight">
          {isAr ? 'قابل مساعديك الرقميين المتخصصين' : 'Meet Your Specialized Digital Assistants'}
        </h1>
        <p className="text-slate-400 max-w-xl text-lg">
          {isAr 
            ? 'اختر الخبير المناسب لاحتياجاتك. كل مساعد يمتلك خبرة فريدة في جوانب مختلفة من سوق الذهب والمجوهرات.' 
            : 'Choose the right expert for your needs. Each assistant possesses unique expertise in different aspects of the gold and jewelry market.'}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CHARACTERS.map((char) => {
          const isSelected = char.id === selectedCharacterId;
          return (
            <div 
              key={char.id}
              onClick={() => onViewProfile(char.id)}
              className="group relative glass-card rounded-[2.5rem] p-8 border-amber-500/10 hover:border-amber-500/30 transition-all duration-500 cursor-pointer overflow-hidden"
            >
              {/* Background Glow */}
              <div 
                className="absolute -right-20 -top-20 w-40 h-40 rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-700"
                style={{ backgroundColor: char.color }}
              />

              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-xl transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundColor: `${char.color}20`, border: `1px solid ${char.color}40` }}
                  >
                    {char.icon}
                  </div>
                  {isSelected && (
                    <div className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-[10px] font-bold uppercase tracking-widest border border-emerald-500/20 flex items-center gap-1.5">
                      <Star size={10} fill="currentColor" />
                      {isAr ? 'المساعد الحالي' : 'Current'}
                    </div>
                  )}
                </div>

                <div className="space-y-2 mb-6">
                  <h3 className="text-2xl font-bold text-white group-hover:text-amber-500 transition-colors">{char.name[language]}</h3>
                  <p className="text-amber-500/80 text-xs font-bold uppercase tracking-widest">{char.role[language]}</p>
                </div>

                <p className="text-slate-400 text-sm line-clamp-2 mb-8 italic serif">
                  "{char.bio[language]}"
                </p>

                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {char.expertise[language].slice(0, 2).map((exp, i) => (
                      <span key={i} className="px-2 py-1 bg-white/5 rounded-lg text-[9px] font-bold text-slate-500 border border-white/5 uppercase tracking-wider">
                        {exp}
                      </span>
                    ))}
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300">
                    <ChevronRight size={18} className={isAr ? 'rotate-180' : ''} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Section */}
      <div className="space-y-8 mt-16">
        <div className="flex items-center gap-3 text-amber-500">
          <Sliders size={20} />
          <h3 className="text-xs font-bold uppercase tracking-[0.3em]">
            {isAr ? 'أنماط الشخصية المتاحة' : 'Available Personality Archetypes'}
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { id: 'friendly_guide', label: { ar: 'مرشد ودود', en: 'Friendly Guide' }, icon: <Compass size={20}/>, desc: { ar: 'أسلوب ترحيبي وداعم للمبتدئين', en: 'Welcoming and supportive style for beginners' } },
            { id: 'sharp_analyst', label: { ar: 'محلل دقيق', en: 'Sharp Analyst' }, icon: <LineChart size={20}/>, desc: { ar: 'تركيز على البيانات والأرقام والتحليل', en: 'Focus on data, numbers, and technical analysis' } },
            { id: 'empathetic_listener', label: { ar: 'مستمع متعاطف', en: 'Empathetic Listener' }, icon: <Heart size={20}/>, desc: { ar: 'فهم عميق لاحتياجاتك وظروفك', en: 'Deep understanding of your needs and circumstances' } },
          ].map(arch => (
            <div key={arch.id} className="p-6 glass-card rounded-3xl border-white/5 flex gap-4 items-start">
              <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500 shrink-0">
                {arch.icon}
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-white text-sm">{arch.label[language]}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{arch.desc[language]}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-slate-500 text-xs italic">
          {isAr 
            ? '* يمكنك اختيار وتخصيص نمط الشخصية لكل مساعد من خلال ملفه الشخصي.' 
            : '* You can choose and customize the personality archetype for each assistant through their profile.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <div className="p-8 bg-amber-500/5 rounded-[2rem] border border-amber-500/10 flex gap-6 items-start">
          <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500 shrink-0">
            <ShieldCheck size={24} />
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-white">{isAr ? 'خبرة موثوقة' : 'Trusted Expertise'}</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              {isAr 
                ? 'جميع مساعدينا الرقميين مدربون على أعلى معايير سوق الذهب في دبي لتقديم نصائح دقيقة وموثوقة.' 
                : 'All our digital assistants are trained to the highest standards of the Dubai gold market to provide accurate and reliable advice.'}
            </p>
          </div>
        </div>
        <div className="p-8 bg-indigo-500/5 rounded-[2rem] border border-indigo-500/10 flex gap-6 items-start">
          <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-500 shrink-0">
            <Sparkles size={24} />
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-white">{isAr ? 'تخصيص كامل' : 'Full Customization'}</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              {isAr 
                ? 'يمكنك تخصيص كل مساعد ليتناسب مع أسلوبك المفضل، من نبرة الصوت إلى مستوى التفاصيل التقنية.' 
                : 'You can customize each assistant to match your preferred style, from voice tone to the level of technical detail.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterGallery;
