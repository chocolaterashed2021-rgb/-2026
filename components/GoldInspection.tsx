
import React, { useState, useRef } from 'react';
import { Camera, Upload, ShieldCheck, AlertTriangle, Loader2, CheckCircle2, Info, RefreshCw, ZoomIn } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { Language, InspectionResult } from '../types';

interface GoldInspectionProps {
  language: Language;
}

const GoldInspection: React.FC<GoldInspectionProps> = ({ language }) => {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<InspectionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isAr = language === 'ar';

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!image) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      
      // Extract base64 data
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];

      const prompt = `Analyze this image of a gold item for authenticity and purity. 
      Provide a detailed report in JSON format including:
      - assetType: 'gold', 'silver', 'platinum', or 'diamond'
      - purityEstimate: estimated karat (e.g., '18K', '21K', '24K')
      - observations: list of visual characteristics (e.g., 'Official hallmark visible', 'Consistent color', 'No signs of plating wear')
      - isLikelyGenuine: boolean
      - confidence: number between 0 and 1
      - decisionLevel: 'high', 'medium', or 'risk'
      - fraudWarning: any specific concerns if decisionLevel is 'risk'
      - condition: 'Excellent', 'Good', 'Fair', or 'Poor'
      - recommendations: list of next steps for the user
      - technicalSpecs: object with karat, weight (if estimated), and hallmarkFound (boolean)
      
      IMPORTANT: This is a visual-only AI estimation. Always include a disclaimer that this is not a substitute for professional lab testing.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inlineData: {
                  data: base64Data,
                  mimeType: mimeType
                }
              }
            ]
          }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              assetType: { type: Type.STRING },
              purityEstimate: { type: Type.STRING },
              observations: { type: Type.ARRAY, items: { type: Type.STRING } },
              isLikelyGenuine: { type: Type.BOOLEAN },
              confidence: { type: Type.NUMBER },
              decisionLevel: { type: Type.STRING },
              fraudWarning: { type: Type.STRING },
              condition: { type: Type.STRING },
              recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
              technicalSpecs: {
                type: Type.OBJECT,
                properties: {
                  karat: { type: Type.STRING },
                  weight: { type: Type.STRING },
                  hallmarkFound: { type: Type.BOOLEAN }
                }
              }
            },
            required: ["assetType", "purityEstimate", "observations", "isLikelyGenuine", "confidence", "decisionLevel"]
          }
        }
      });

      const analysisResult = JSON.parse(response.text || '{}') as InspectionResult;
      setResult(analysisResult);
    } catch (err: any) {
      console.error('Analysis error:', err);
      setError(isAr ? 'فشل تحليل الصورة. يرجى المحاولة مرة أخرى بصورة أوضح.' : 'Failed to analyze image. Please try again with a clearer photo.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="glass-card rounded-[2.5rem] p-8 border border-amber-500/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500" />
      
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500">
            <Camera size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold serif text-white">
              {isAr ? 'فحص الذهب بالذكاء الاصطناعي' : 'AI Gold Inspection'}
            </h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
              {isAr ? 'تحليل الأصالة والنقاء بصرياً' : 'Visual Authenticity & Purity Analysis'}
            </p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-500 rounded-xl text-[10px] font-bold uppercase tracking-widest border border-amber-500/20">
          <ShieldCheck size={14} />
          {isAr ? 'مدعوم بـ Gemini' : 'Powered by Gemini'}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side: Upload/Preview */}
        <div className="space-y-6">
          {!image ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="aspect-square rounded-[2rem] border-2 border-dashed border-slate-800 hover:border-amber-500/50 bg-slate-900/50 flex flex-col items-center justify-center cursor-pointer transition-all group"
            >
              <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 mb-4 group-hover:scale-110 transition-transform">
                <Upload size={32} />
              </div>
              <p className="text-sm font-bold text-white mb-1">
                {isAr ? 'اضغط لرفع صورة' : 'Click to upload image'}
              </p>
              <p className="text-[10px] text-slate-500">
                {isAr ? 'أو اسحب الصورة هنا' : 'or drag and drop here'}
              </p>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                className="hidden" 
                accept="image/*" 
              />
            </div>
          ) : (
            <div className="relative aspect-square rounded-[2rem] overflow-hidden border border-white/10 group">
              <img src={image} alt="Upload preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <button 
                  onClick={reset}
                  className="p-3 bg-rose-500 text-white rounded-full hover:scale-110 transition-transform"
                >
                  <RefreshCw size={20} />
                </button>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="p-3 bg-amber-500 text-slate-950 rounded-full hover:scale-110 transition-transform"
                >
                  <Upload size={20} />
                </button>
              </div>
            </div>
          )}

          {image && !result && !isAnalyzing && (
            <button 
              onClick={analyzeImage}
              className="w-full py-4 bg-amber-500 text-slate-950 rounded-2xl font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20"
            >
              <Sparkles size={18} />
              {isAr ? 'بدء الفحص الذكي' : 'Start AI Inspection'}
            </button>
          )}

          {isAnalyzing && (
            <div className="w-full py-4 bg-slate-800 text-amber-500 rounded-2xl font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-3 animate-pulse">
              <Loader2 className="animate-spin" size={18} />
              {isAr ? 'جاري التحليل...' : 'Analyzing...'}
            </div>
          )}
        </div>

        {/* Right Side: Results */}
        <div className="space-y-6">
          {!result && !error && !isAnalyzing && (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-white/5 rounded-[2rem] border border-white/5 opacity-50">
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                <Info size={32} className="text-slate-400" />
              </div>
              <h4 className="font-bold text-white mb-2">
                {isAr ? 'في انتظار الصورة' : 'Awaiting Image'}
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                {isAr 
                  ? 'قم برفع صورة واضحة لقطعة الذهب، ويفضل أن يظهر فيها الختم الرسمي للحصول على أفضل النتائج.' 
                  : 'Upload a clear photo of the gold item, preferably showing the official hallmark for best results.'}
              </p>
            </div>
          )}

          {error && (
            <div className="p-6 bg-rose-500/10 border border-rose-500/20 rounded-[2rem] flex items-start gap-4">
              <AlertTriangle className="text-rose-500 shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-bold text-rose-500 mb-1">{isAr ? 'خطأ في التحليل' : 'Analysis Error'}</h4>
                <p className="text-xs text-rose-400 leading-relaxed">{error}</p>
                <button 
                  onClick={reset}
                  className="mt-4 px-4 py-2 bg-rose-500 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest"
                >
                  {isAr ? 'إعادة المحاولة' : 'Try Again'}
                </button>
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              {/* Authenticity Badge */}
              <div className={`p-6 rounded-[2rem] border flex items-center justify-between ${result.isLikelyGenuine ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-rose-500/10 border-rose-500/20'}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${result.isLikelyGenuine ? 'bg-emerald-500/20 text-emerald-500' : 'bg-rose-500/20 text-rose-500'}`}>
                    {result.isLikelyGenuine ? <CheckCircle2 size={24} /> : <AlertTriangle size={24} />}
                  </div>
                  <div>
                    <h4 className={`font-bold text-lg ${result.isLikelyGenuine ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {result.isLikelyGenuine 
                        ? (isAr ? 'أصلي غالباً' : 'Likely Genuine') 
                        : (isAr ? 'مخاطرة عالية' : 'High Risk')}
                    </h4>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                      {isAr ? `ثقة: ${Math.round(result.confidence * 100)}%` : `Confidence: ${Math.round(result.confidence * 100)}%`}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">{isAr ? 'النقاء المقدر' : 'Est. Purity'}</div>
                  <div className="text-2xl font-bold text-white serif">{result.purityEstimate}</div>
                </div>
              </div>

              {/* Observations */}
              <div className="space-y-3">
                <h5 className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2">
                  <ZoomIn size={14} className="text-amber-500" />
                  {isAr ? 'الملاحظات البصرية' : 'Visual Observations'}
                </h5>
                <div className="grid grid-cols-1 gap-2">
                  {result.observations.map((obs, i) => (
                    <div key={i} className="p-3 bg-white/5 rounded-xl border border-white/5 text-[11px] text-slate-300 flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                      {obs}
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div className="p-6 bg-slate-900 rounded-[2rem] border border-white/5">
                <h5 className="text-[10px] text-amber-500 font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Info size={14} />
                  {isAr ? 'التوصيات' : 'Recommendations'}
                </h5>
                <ul className="space-y-2">
                  {result.recommendations?.map((rec, i) => (
                    <li key={i} className="text-[11px] text-slate-400 flex items-start gap-2">
                      <ArrowRight size={12} className="mt-0.5 text-amber-500 shrink-0" />
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Disclaimer */}
              <div className="p-4 bg-amber-500/5 rounded-2xl border border-amber-500/10 flex items-start gap-3">
                <AlertTriangle size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <p className="text-[9px] text-slate-500 leading-relaxed italic">
                  {isAr 
                    ? 'تنبيه: هذا الفحص يعتمد على الذكاء الاصطناعي البصري فقط ولا يعتبر بديلاً عن الفحص المخبري الاحترافي. دائماً قم بفحص مقتنياتك الثمينة لدى مختبر معتمد في دبي.' 
                    : 'Disclaimer: This inspection is based on visual AI only and is not a substitute for professional lab testing. Always have your valuables tested at a certified laboratory in Dubai.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Sparkles = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    <path d="M5 3v4"/><path d="M3 5h4"/><path d="M21 17v4"/><path d="M19 19h4"/>
  </svg>
);

const ArrowRight = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
  </svg>
);

export default GoldInspection;
