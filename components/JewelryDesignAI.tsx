
import React, { useState } from 'react';
import { Sparkles, Image as ImageIcon, Wand2, Download, Share2, Loader2, Info } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { Language } from '../types';

interface JewelryDesignAIProps {
  language: Language;
}

const JewelryDesignAI: React.FC<JewelryDesignAIProps> = ({ language }) => {
  const isAr = language === 'ar';
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const model = 'gemini-2.5-flash-image';
      
      const response = await ai.models.generateContent({
        model: model,
        contents: {
          parts: [
            {
              text: `A high-end, luxury jewelry design. Professional studio photography, 8k resolution, elegant lighting. Description: ${prompt}`,
            },
          ],
        },
      });

      let imageUrl = null;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }

      if (imageUrl) {
        setGeneratedImage(imageUrl);
      } else {
        throw new Error('No image was generated. Please try a different prompt.');
      }
    } catch (err: any) {
      console.error('Generation error:', err);
      setError(isAr ? 'حدث خطأ أثناء التصميم. حاول مرة أخرى.' : 'Error during design. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const t = {
    title: isAr ? 'مصمم المجوهرات بالذكاء الاصطناعي' : 'AI Jewelry Designer',
    subtitle: isAr ? 'حول أفكارك إلى تصاميم مجوهرات مذهلة' : 'Turn your ideas into stunning jewelry designs',
    placeholder: isAr ? 'مثلاً: خاتم خطوبة من الذهب الوردي مع فص ألماس كبير...' : 'e.g., A rose gold engagement ring with a large pear-shaped diamond...',
    generate: isAr ? 'توليد التصميم' : 'Generate Design',
    generating: isAr ? 'جاري التصميم...' : 'Designing...',
    tips: isAr ? 'نصائح للتصميم' : 'Design Tips',
    tip1: isAr ? 'حدد نوع المعدن (ذهب أصفر، أبيض، وردي)' : 'Specify metal type (Yellow, White, Rose Gold)',
    tip2: isAr ? 'أضف تفاصيل الأحجار الكريمة' : 'Add gemstone details',
    tip3: isAr ? 'حدد النمط (كلاسيكي، عصري، ملكي)' : 'Define style (Classic, Modern, Royal)',
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white serif flex items-center gap-3">
            <Sparkles className="text-amber-500" />
            {t.title}
          </h2>
          <p className="text-slate-500 text-sm mt-1">{t.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 space-y-6">
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Wand2 size={14} className="text-amber-500" />
                {isAr ? 'وصف التصميم' : 'Design Description'}
              </label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={t.placeholder}
                className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-amber-500/50 backdrop-blur-md min-h-[150px] resize-none"
              />
            </div>

            <button 
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full py-4 gold-gradient text-slate-950 rounded-2xl font-bold hover:opacity-90 transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  {t.generating}
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  {t.generate}
                </>
              )}
            </button>

            {error && (
              <p className="text-rose-500 text-xs text-center font-bold">{error}</p>
            )}
          </div>

          <div className="glass-card p-6 rounded-3xl border border-white/5 space-y-4">
            <div className="flex items-center gap-2 text-amber-500">
              <Info size={18} />
              <span className="text-xs font-bold uppercase tracking-widest">{t.tips}</span>
            </div>
            <ul className="space-y-3">
              {[t.tip1, t.tip2, t.tip3].map((tip, i) => (
                <li key={i} className="flex items-center gap-3 text-xs text-slate-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500/50" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="glass-card rounded-[2.5rem] border border-white/5 aspect-square overflow-hidden relative group">
            {isGenerating ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm z-10">
                <div className="w-24 h-24 relative">
                  <div className="absolute inset-0 border-4 border-amber-500/20 rounded-full" />
                  <div className="absolute inset-0 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
                  <Sparkles className="absolute inset-0 m-auto text-amber-500 animate-pulse" size={32} />
                </div>
                <p className="mt-6 text-amber-500 font-bold uppercase tracking-widest text-[10px] animate-pulse">
                  {isAr ? 'جاري صياغة التصميم...' : 'Crafting your design...'}
                </p>
              </div>
            ) : generatedImage ? (
              <img 
                src={generatedImage} 
                alt="Generated Jewelry" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-700">
                <ImageIcon size={64} strokeWidth={1} />
                <p className="mt-4 text-[10px] font-bold uppercase tracking-widest">
                  {isAr ? 'سيظهر التصميم هنا' : 'Design will appear here'}
                </p>
              </div>
            )}

            {generatedImage && !isGenerating && (
              <div className="absolute bottom-6 left-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="flex-1 py-3 bg-white/10 backdrop-blur-md border border-white/10 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-white/20 transition-all">
                  <Download size={16} />
                  {isAr ? 'تحميل' : 'Download'}
                </button>
                <button className="flex-1 py-3 bg-white/10 backdrop-blur-md border border-white/10 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-white/20 transition-all">
                  <Share2 size={16} />
                  {isAr ? 'مشاركة' : 'Share'}
                </button>
              </div>
            )}
          </div>

          <div className="p-6 bg-amber-500/5 border border-amber-500/10 rounded-3xl">
            <p className="text-[10px] text-amber-500/70 leading-relaxed text-center italic">
              {isAr 
                ? 'هذا التصميم تم إنشاؤه بواسطة الذكاء الاصطناعي كفكرة أولية. يمكنك استشارة صائغ محترف لتحويله إلى حقيقة.' 
                : 'This design was generated by AI as a concept. Consult a professional jeweler to bring it to life.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JewelryDesignAI;
