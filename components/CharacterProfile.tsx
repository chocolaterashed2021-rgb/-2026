
import React, { useRef } from 'react';
import { X, ShieldCheck, Sparkles, UserCheck, History, Ghost, Minus, Palette, MessageSquare, Volume2, Star, Camera, Sliders, Edit3, Trash2, Compass, LineChart, Heart } from 'lucide-react';
import { useAppContext } from '../src/context/AppContext';
import { CustomCharacterSettings, DialogueStyle, ArchetypeId } from '../types';
import { CHARACTERS } from '../src/constants/characters';

const STYLES: { id: DialogueStyle; label: { ar: string; en: string } }[] = [
  { id: 'formal', label: { ar: 'رسمي', en: 'Formal' } },
  { id: 'casual', label: { ar: 'ودي', en: 'Casual' } },
  { id: 'expert', label: { ar: 'خبير تقني', en: 'Technical Expert' } },
];

const ARCHETYPES: { id: ArchetypeId | 'custom'; label: { ar: string; en: string }; icon: any }[] = [
  { id: 'default', label: { ar: 'افتراضي', en: 'Default' }, icon: <UserCheck size={18}/> },
  { id: 'wise_elder', label: { ar: 'حكيم', en: 'Wise Elder' }, icon: <History size={18}/> },
  { id: 'enthusiastic_newbie', label: { ar: 'متحمس', en: 'Enthusiastic' }, icon: <Sparkles size={18}/> },
  { id: 'sarcastic_expert', label: { ar: 'ساخر', en: 'Sarcastic' }, icon: <Ghost size={18}/> },
  { id: 'minimalist', label: { ar: 'موجز', en: 'Minimalist' }, icon: <Minus size={18}/> },
  { id: 'friendly_guide', label: { ar: 'مرشد ودود', en: 'Friendly Guide' }, icon: <Compass size={18}/> },
  { id: 'sharp_analyst', label: { ar: 'محلل دقيق', en: 'Sharp Analyst' }, icon: <LineChart size={18}/> },
  { id: 'empathetic_listener', label: { ar: 'مستمع متعاطف', en: 'Empathetic Listener' }, icon: <Heart size={18}/> },
  { id: 'custom', label: { ar: 'مخصص', en: 'Custom' }, icon: <Edit3 size={18}/> },
];

const CharacterProfile: React.FC = () => {
  const { 
    language, 
    viewingCharacterId, 
    handleCloseProfile: onClose, 
    handleSelectCharacter: onSelect, 
    selectedCharacter: selectedCharacterId,
    userProfile,
    handleUpdateCharacterSettings: onUpdateSettings
  } = useAppContext();

  const character = CHARACTERS.find(c => c.id === viewingCharacterId);
  if (!character) return null;

  const isSelected = character.id === selectedCharacterId;
  const settings = userProfile.characterSettings[character.id] || {
    style: 'formal',
    archetypeId: 'default'
  };

  const isAr = language === 'ar';
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateSettings({ ...settings, customAvatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const updateTrait = (trait: keyof NonNullable<CustomCharacterSettings['personalityTraits']>, value: number) => {
    onUpdateSettings({
      ...settings,
      personalityTraits: {
        sarcasm: 50,
        formality: 50,
        enthusiasm: 50,
        brevity: 50,
        ...settings.personalityTraits,
        [trait]: value
      }
    });
  };

  const traits = [
    { id: 'sarcasm', label: { ar: 'السخرية', en: 'Sarcasm' } },
    { id: 'formality', label: { ar: 'الرسمية', en: 'Formality' } },
    { id: 'enthusiasm', label: { ar: 'الحماس', en: 'Enthusiasm' } },
    { id: 'brevity', label: { ar: 'الإيجاز', en: 'Brevity' } },
  ] as const;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-500">
      <div className="glass-card w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden relative border-amber-500/20 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-8 flex justify-between items-start border-b border-amber-500/10 relative z-10">
          <div className="flex items-center gap-6">
            <div className="relative group">
              <div className="w-24 h-24 rounded-3xl flex items-center justify-center text-5xl shadow-2xl relative overflow-hidden" style={{ backgroundColor: `${character.color}20`, border: `2px solid ${character.color}40` }}>
                {settings.customAvatar ? (
                  <img src={settings.customAvatar} alt="Custom Avatar" className="w-full h-full object-cover" />
                ) : (
                  character.icon
                )}
                
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                >
                  <Camera size={24} />
                </button>
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleAvatarUpload} 
                accept="image/*" 
                className="hidden" 
              />
              {settings.customAvatar && (
                <button 
                  onClick={() => onUpdateSettings({ ...settings, customAvatar: undefined })}
                  className="absolute -bottom-2 -right-2 w-8 h-8 bg-rose-500 rounded-full flex items-center justify-center border-4 border-slate-950 text-white hover:bg-rose-600 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              )}
              {isSelected && !settings.customAvatar && (
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center border-4 border-slate-950 text-slate-950">
                  <Star size={16} fill="currentColor" />
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-3xl font-bold serif tracking-tight text-white">{character.name[language]}</h3>
                <button 
                  onClick={() => {
                    const newName = prompt(isAr ? 'أدخل اسماً مخصصاً:' : 'Enter custom name:', settings.customName || character.name[language]);
                    if (newName !== null) onUpdateSettings({ ...settings, customName: newName || undefined });
                  }}
                  className="p-1 hover:bg-white/5 rounded text-slate-500 hover:text-amber-500 transition-colors"
                >
                  <Edit3 size={16} />
                </button>
              </div>
              <p className="text-amber-500 font-bold uppercase tracking-[0.2em] text-xs mt-1">
                {settings.customName ? (isAr ? `مخصص: ${settings.customName}` : `Custom: ${settings.customName}`) : character.role[language]}
              </p>
              <div className="flex gap-2 mt-3">
                {character.expertise[language].map((exp, i) => (
                  <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-slate-400 border border-white/5 uppercase tracking-wider">
                    {exp}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X size={24} className="text-slate-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-10">
          {/* Bio */}
          <section className="space-y-3">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <ShieldCheck size={14} className="text-amber-500" />
              {isAr ? 'السيرة الذاتية' : 'Biography'}
            </h4>
            <p className="text-slate-300 leading-relaxed text-lg italic serif">
              "{character.bio[language]}"
            </p>
          </section>

          {/* Customization */}
          <section className="space-y-8">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <Palette size={14} className="text-amber-500" />
              {isAr ? 'تخصيص الشخصية' : 'Personalization'}
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Dialogue Style */}
              <div className="space-y-4">
                <label className="text-xs font-bold text-slate-400 flex items-center gap-2">
                  <MessageSquare size={14} />
                  {isAr ? 'أسلوب الحوار' : 'Dialogue Style'}
                </label>
                <div className="flex flex-col gap-2">
                  {STYLES.map(style => (
                    <button
                      key={style.id}
                      onClick={() => onUpdateSettings({ ...settings, style: style.id })}
                      className={`p-4 rounded-2xl text-sm font-medium transition-all text-left flex items-center justify-between border ${
                        settings.style === style.id 
                          ? 'bg-amber-500/10 border-amber-500/50 text-amber-500' 
                          : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {style.label[language]}
                      {settings.style === style.id && <div className="w-2 h-2 bg-amber-500 rounded-full shadow-lg shadow-amber-500/50" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Archetype */}
              <div className="space-y-4">
                <label className="text-xs font-bold text-slate-400 flex items-center gap-2">
                  <Sparkles size={14} />
                  {isAr ? 'نمط الشخصية' : 'Personality Archetype'}
                </label>
                <div className="flex flex-col gap-2">
                  {ARCHETYPES.map(arch => (
                    <button
                      key={arch.id}
                      onClick={() => onUpdateSettings({ ...settings, archetypeId: arch.id as any })}
                      className={`p-4 rounded-2xl text-sm font-medium transition-all text-left flex items-center gap-4 border ${
                        settings.archetypeId === arch.id 
                          ? 'bg-amber-500/10 border-amber-500/50 text-amber-500' 
                          : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span className={settings.archetypeId === arch.id ? 'text-amber-500' : 'text-slate-500'}>
                        {arch.icon}
                      </span>
                      <span className="flex-1">{arch.label[language]}</span>
                      {settings.archetypeId === arch.id && <div className="w-2 h-2 bg-amber-500 rounded-full shadow-lg shadow-amber-500/50" />}
                    </button>
                  ))}
                </div>
                
                {settings.archetypeId === 'custom' && (
                  <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                    <input 
                      type="text"
                      placeholder={isAr ? 'اسم النمط المخصص...' : 'Custom archetype name...'}
                      value={settings.customArchetype?.name || ''}
                      onChange={(e) => onUpdateSettings({
                        ...settings,
                        customArchetype: { ...settings.customArchetype, name: e.target.value, description: settings.customArchetype?.description || '' }
                      })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500/50"
                    />
                    <textarea 
                      placeholder={isAr ? 'وصف النمط المخصص...' : 'Custom archetype description...'}
                      value={settings.customArchetype?.description || ''}
                      onChange={(e) => onUpdateSettings({
                        ...settings,
                        customArchetype: { ...settings.customArchetype, description: e.target.value, name: settings.customArchetype?.name || '' }
                      })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500/50 min-h-[100px] resize-none"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Personality Traits Sliders */}
            <div className="space-y-6 pt-4 border-t border-white/5">
              <label className="text-xs font-bold text-slate-400 flex items-center gap-2">
                <Sliders size={14} />
                {isAr ? 'ضبط السمات الشخصية' : 'Fine-tune Personality Traits'}
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                {traits.map(trait => (
                  <div key={trait.id} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-300">{trait.label[language]}</span>
                      <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">
                        {settings.personalityTraits?.[trait.id] ?? 50}%
                      </span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={settings.personalityTraits?.[trait.id] ?? 50}
                      onChange={(e) => updateTrait(trait.id, parseInt(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Voice Preview */}
          <section className="p-6 bg-slate-950/50 rounded-3xl border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500">
                <Volume2 size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{isAr ? 'صوت المساعد' : 'Assistant Voice'}</p>
                <p className="text-white font-bold">{character.voice}</p>
              </div>
            </div>
            <button className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all">
              {isAr ? 'استماع لعينة' : 'Preview Voice'}
            </button>
          </section>
        </div>

        {/* Footer */}
        <div className="p-8 border-t border-amber-500/10 bg-slate-950/50 flex gap-4">
          <button 
            onClick={onSelect}
            disabled={isSelected}
            className={`flex-1 py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-2xl ${
              isSelected 
                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 cursor-default' 
                : 'gold-gradient text-slate-950 hover:opacity-90 shadow-amber-500/20'
            }`}
          >
            {isSelected ? (
              <>
                <UserCheck size={24} />
                {isAr ? 'تم الاختيار' : 'Selected'}
              </>
            ) : (
              <>
                <MessageSquare size={24} />
                {isAr ? 'اختيار كمساعد أساسي' : 'Select as Primary Assistant'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CharacterProfile;
