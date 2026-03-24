
import React, { useState, useRef } from 'react';
import { Camera, Upload, ShieldCheck, AlertTriangle, CheckCircle2, Info, Loader2, Scale, Zap, FileText, Share2, Download, RefreshCw, Activity, RotateCcw, Target, Crown, QrCode, X, ChevronRight } from 'lucide-react';
import { Language, AssetType, InspectionResult } from '../types';
import { analyzeAsset } from '../services/geminiService';
import { useAppSounds } from '../hooks/useAppSounds';

interface JewelryInspectorProps {
  language: Language;
  onAnalysisComplete?: (result: InspectionResult) => void;
}

const JewelryInspector: React.FC<JewelryInspectorProps> = ({ language, onAnalysisComplete }) => {
  const { playClick, playScan, playSuccess, playAlert } = useAppSounds();
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<InspectionResult | null>(null);
  const [assetType, setAssetType] = useState<AssetType>('gold');
  const [weight, setWeight] = useState<number>(10);
  const [showCertificate, setShowCertificate] = useState(false);
  const [selectedAnnotation, setSelectedAnnotation] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  const isAr = language === 'ar';

  const scrollToImage = () => {
    imageContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    playScan();
    try {
      const analysis = await analyzeAsset(image, weight, assetType, language);
      setResult(analysis);
      if (analysis.isLikelyGenuine) {
        playSuccess();
      } else {
        playAlert();
      }
      if (onAnalysisComplete) {
        onAnalysisComplete(analysis);
      }
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const t = {
    title: isAr ? 'فحص المجوهرات بالذكاء الاصطناعي' : 'AI Jewelry Inspection',
    subtitle: isAr ? 'تقنية XRF الافتراضية لتحليل النقاء والأصالة' : 'Virtual XRF technology for purity and authenticity analysis',
    upload: isAr ? 'رفع صورة أو التقاط' : 'Upload or Take Photo',
    analyze: isAr ? 'بدء الفحص الذكي' : 'Start AI Analysis',
    analyzing: isAr ? 'جاري تحليل الذرات...' : 'Analyzing atoms...',
    reportTitle: isAr ? 'تقرير الفحص الفني' : 'Technical Inspection Report',
    genuine: isAr ? 'أصلي وموثوق' : 'Genuine & Trusted',
    warning: isAr ? 'تنبيه: اشتباه في تلاعب' : 'Warning: Suspected Manipulation',
    confidence: isAr ? 'مستوى الثقة' : 'Confidence Level',
    composition: isAr ? 'التركيب الكيميائي' : 'Chemical Composition',
    observations: isAr ? 'الملاحظات الفنية' : 'Technical Observations',
    purity: isAr ? 'تقدير النقاء' : 'Purity Estimate',
    fraudAlert: isAr ? 'تحذير من الغش' : 'Fraud Warning',
    weight: isAr ? 'الوزن (جرام)' : 'Weight (g)',
    assetType: isAr ? 'نوع المعدن' : 'Asset Type',
    reset: isAr ? 'فحص قطعة أخرى' : 'Inspect Another Piece',
    condition: isAr ? 'حالة القطعة' : 'Item Condition',
    recommendations: isAr ? 'التوصيات' : 'Recommendations',
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 rounded-full border border-amber-500/20">
          <Zap size={16} className="text-amber-500" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500">
            {isAr ? 'مختبر دبي الذكي' : 'Dubai Smart Lab'}
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold text-white serif tracking-tight">{t.title}</h2>
        <p className="text-slate-500 text-sm max-w-lg mx-auto">{t.subtitle}</p>
      </div>

      {!result ? (
        <div className="glass-card rounded-[3rem] p-8 md:p-12 space-y-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full -mr-32 -mt-32 blur-3xl" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Image Upload Area */}
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`aspect-square rounded-[2.5rem] border-2 border-dashed transition-all duration-300 cursor-pointer flex flex-col items-center justify-center p-8 text-center relative overflow-hidden group ${image ? 'border-amber-500/50' : 'border-slate-800 hover:border-amber-500/30'}`}
            >
              {image ? (
                <>
                  <img src={image} alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                  <div className="relative z-10 bg-slate-950/80 p-4 rounded-2xl backdrop-blur-md border border-white/10">
                    <RefreshCw size={32} className="text-amber-500" />
                  </div>
                </>
              ) : (
                <>
                  <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Camera size={40} className="text-slate-600 group-hover:text-amber-500 transition-colors" />
                  </div>
                  <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">{t.upload}</p>
                </>
              )}
              <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageUpload} className="hidden" />
            </div>

            {/* Configuration Area */}
            <div className="space-y-8">
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Scale size={14} className="text-amber-500" />
                  {t.weight}
                </label>
                <input 
                  type="number" 
                  value={weight}
                  onChange={(e) => setWeight(parseFloat(e.target.value))}
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 text-xl font-bold focus:outline-none focus:border-amber-500/50 transition-all duration-300 text-white"
                />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <ShieldCheck size={14} className="text-amber-500" />
                  {t.assetType}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(['gold', 'silver', 'platinum', 'diamond'] as AssetType[]).map(type => (
                    <button
                      key={type}
                      onClick={() => setAssetType(type)}
                      className={`py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all duration-300 border ${assetType === type ? 'gold-gradient border-transparent text-slate-950 shadow-lg shadow-amber-500/20' : 'bg-slate-950/50 border-slate-800 text-slate-500 hover:border-amber-500/30'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleAnalyze}
                disabled={!image || isAnalyzing}
                className="w-full py-5 gold-gradient text-slate-950 rounded-2xl font-bold text-lg shadow-xl shadow-amber-500/20 hover:opacity-90 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="animate-spin" size={24} />
                    {t.analyzing}
                  </>
                ) : (
                  <>
                    <Zap size={24} />
                    {t.analyze}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in zoom-in duration-700 space-y-8">
          {/* Status Alert */}
          <div className={`p-8 rounded-[2.5rem] border flex flex-col md:flex-row items-center gap-6 shadow-2xl ${result.isLikelyGenuine ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'}`}>
            <div className={`w-20 h-20 rounded-3xl flex items-center justify-center shrink-0 ${result.isLikelyGenuine ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500 text-slate-950'}`}>
              {result.isLikelyGenuine ? <CheckCircle2 size={48} /> : <AlertTriangle size={48} />}
            </div>
            <div className="flex-1 text-center md:text-right">
              <h3 className={`text-2xl font-bold serif mb-2 ${result.isLikelyGenuine ? 'text-emerald-500' : 'text-rose-500'}`}>
                {result.isLikelyGenuine ? t.genuine : t.warning}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {result.isLikelyGenuine 
                  ? (isAr ? 'تم التحقق من القطعة بنجاح. تظهر الخصائص الفيزيائية والكيميائية تطابقاً تاماً مع المعايير.' : 'Asset verified successfully. Physical and chemical properties show a perfect match with standards.')
                  : (result.fraudWarning || (isAr ? 'تم اكتشاف تلاعب في التركيب الكيميائي للقطعة.' : 'Manipulation in chemical composition detected.'))}
              </p>
            </div>
            <div className="bg-slate-950/50 p-6 rounded-3xl border border-white/5 text-center min-w-[140px]">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">{t.confidence}</p>
              <p className="text-3xl font-bold text-white">{(result.confidence * 100).toFixed(0)}%</p>
            </div>
          </div>

          {/* Detailed Report */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="glass-card rounded-[2.5rem] p-10 space-y-10">
                <div className="flex justify-between items-center border-b border-slate-800 pb-6">
                  <div className="flex items-center gap-3">
                    <FileText size={24} className="text-amber-500" />
                    <h4 className="text-xl font-bold serif">{t.reportTitle}</h4>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-white/5 rounded-lg text-slate-500 transition-colors"><Share2 size={18}/></button>
                    <button 
                      onClick={() => setShowCertificate(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-500 rounded-xl border border-amber-500/20 hover:bg-amber-500/20 transition-all font-bold text-xs"
                    >
                      <FileText size={16} />
                      {isAr ? 'إصدار شهادة' : 'Issue Certificate'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                      <Zap size={14} className="text-amber-500" />
                      {t.purity}
                    </h5>
                    <div className="text-4xl font-bold gold-text tracking-tight">{result.purityEstimate}</div>
                    
                    {result.condition && (
                      <div className="space-y-2">
                        <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                          <CheckCircle2 size={14} className="text-amber-500" />
                          {t.condition}
                        </h5>
                        <p className="text-sm text-slate-300 font-medium">{result.condition}</p>
                      </div>
                    )}

                    <div className="space-y-4">
                      <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                        <Target size={14} className="text-amber-500" />
                        {isAr ? 'العلامات البصرية' : 'Visual Markers'}
                      </h5>
                      <div className="grid grid-cols-1 gap-2">
                        {result.annotations?.map((ann, i) => (
                          <button
                            key={i}
                            onClick={() => {
                              setSelectedAnnotation(i);
                              if (window.innerWidth < 1024) scrollToImage();
                            }}
                            className={`flex items-center justify-between p-4 rounded-2xl border transition-all text-left group ${selectedAnnotation === i ? 'bg-amber-500/10 border-amber-500/50 ring-1 ring-amber-500/20' : 'bg-slate-950/30 border-white/5 hover:border-white/10'}`}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-[10px] font-bold ${selectedAnnotation === i ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                                {i + 1}
                              </div>
                              <div className="space-y-0.5">
                                <span className="text-xs font-bold text-white block">{ann.label}</span>
                                <span className="text-[10px] text-slate-500 uppercase tracking-wider">{ann.type}</span>
                              </div>
                            </div>
                            <ChevronRight size={16} className={`transition-transform duration-300 ${selectedAnnotation === i ? (isAr ? '-translate-x-1' : 'translate-x-1') : ''} ${isAr ? 'rotate-180' : ''} text-slate-600`} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                        <Info size={14} className="text-amber-500" />
                        {t.observations}
                      </h5>
                      <ul className="space-y-3">
                        {result.observations.map((obs, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-slate-400 leading-relaxed">
                            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 shrink-0" />
                            {obs}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="space-y-6">
                      <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                        <Activity size={14} className="text-amber-500" />
                        {t.composition}
                      </h5>
                      <div className="space-y-4">
                        {result.composition?.map((comp, i) => (
                          <div key={i} className="space-y-2">
                            <div className="flex justify-between text-xs font-bold">
                              <span className="text-slate-300">{comp.element} ({comp.symbol})</span>
                              <span className="text-amber-500">{comp.percentage}%</span>
                            </div>
                            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                              <div 
                                className="h-full gold-gradient transition-all duration-1000" 
                                style={{ width: `${comp.percentage}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {result.recommendations && result.recommendations.length > 0 && (
                      <div className="space-y-4 p-6 bg-amber-500/5 border border-amber-500/10 rounded-3xl">
                        <h5 className="text-[10px] font-bold text-amber-500 uppercase tracking-widest flex items-center gap-2">
                          <Target size={14} />
                          {t.recommendations}
                        </h5>
                        <ul className="space-y-2">
                          {result.recommendations.map((rec, i) => (
                            <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                              <span className="text-amber-500">•</span>
                              {rec}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
               <div ref={imageContainerRef} className="glass-card rounded-[2.5rem] p-8 overflow-hidden relative group sticky top-8">
                  <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative aspect-square rounded-2xl mb-6 border border-slate-800 overflow-hidden bg-black">
                    <img 
                      src={image!} 
                      alt="Inspected" 
                      className={`w-full h-full object-cover transition-all duration-700 ${selectedAnnotation !== null ? 'scale-110 blur-[2px] opacity-60' : 'scale-100 opacity-100'}`} 
                    />
                    {result.annotations?.map((ann, i) => {
                      const [ymin, xmin, ymax, xmax] = ann.box_2d;
                      const isSelected = selectedAnnotation === i;
                      return (
                        <div
                          key={i}
                          className={`absolute border-2 transition-all cursor-pointer z-10 ${
                            isSelected 
                              ? 'border-amber-500 bg-amber-500/30 scale-110 shadow-[0_0_30px_rgba(245,158,11,0.4)] ring-2 ring-amber-500/50' 
                              : 'border-white/30 hover:border-amber-500/50 bg-black/10'
                          }`}
                          style={{
                            top: `${ymin / 10}%`,
                            left: `${xmin / 10}%`,
                            width: `${(xmax - xmin) / 10}%`,
                            height: `${(ymax - ymin) / 10}%`,
                          }}
                          onClick={() => setSelectedAnnotation(i)}
                        >
                           {isSelected && (
                             <div className="absolute inset-0 animate-pulse bg-amber-500/20" />
                           )}
                           <div className={`absolute -top-8 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition-all duration-300 shadow-xl ${isSelected ? 'bg-amber-500 text-slate-950 opacity-100 translate-y-0' : 'bg-slate-900/90 text-white opacity-0 translate-y-2'}`}>
                             {ann.label}
                           </div>
                           <div className={`absolute -bottom-6 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center text-[10px] font-bold transition-all duration-300 shadow-lg ${isSelected ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
                             {i + 1}
                           </div>
                        </div>
                      );
                    })}
                  </div>

                  {selectedAnnotation !== null && result.annotations && (
                    <div className="mb-6 p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20 animate-in fade-in slide-in-from-top-2">
                      <div className="flex justify-between items-start mb-1">
                        <p className="text-[10px] font-bold text-amber-500 uppercase">{result.annotations[selectedAnnotation].label}</p>
                        <button onClick={() => setSelectedAnnotation(null)} className="text-slate-500 hover:text-white"><X size={12}/></button>
                      </div>
                      <p className="text-[10px] text-slate-300 leading-relaxed">{result.annotations[selectedAnnotation].description}</p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{isAr ? 'الرقم المرجعي' : 'Reference ID'}</p>
                    <p className="text-sm font-mono text-slate-300">DK-LAB-{Math.random().toString(36).substring(7).toUpperCase()}</p>
                  </div>
               </div>

               <button 
                onClick={() => {setResult(null); setImage(null);}}
                className="w-full py-5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold transition-all border border-slate-800 flex items-center justify-center gap-3"
               >
                 <RotateCcw size={20} />
                 {t.reset}
               </button>
            </div>
          </div>
        </div>
      )}

      {/* Certificate Modal */}
      {showCertificate && result && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-10 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl" onClick={() => setShowCertificate(false)} />
          
          <div className="relative w-full max-w-4xl bg-white text-slate-950 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row print:shadow-none print:rounded-none">
            {/* Certificate Left Side - Branding */}
            <div className="w-full md:w-1/3 bg-slate-950 p-10 flex flex-col justify-between text-white relative overflow-hidden print:bg-slate-950">
              <div className="absolute top-0 left-0 w-full h-full opacity-10">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-[20px] border-amber-500 rounded-full" />
              </div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 gold-gradient rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                  <Crown size={32} className="text-slate-950" />
                </div>
                <h3 className="text-3xl font-bold serif gold-text mb-2">Dubai Karat</h3>
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-amber-500/80">Smart Lab Division</p>
              </div>

              <div className="relative z-10 space-y-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-[8px] uppercase tracking-widest text-slate-500 font-bold mb-1">Certificate ID</p>
                  <p className="text-xs font-mono">DK-CERT-{Math.random().toString(36).substring(7).toUpperCase()}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-[8px] uppercase tracking-widest text-slate-500 font-bold mb-1">Issue Date</p>
                  <p className="text-xs font-mono">{new Date().toLocaleDateString(isAr ? 'ar-AE' : 'en-US')}</p>
                </div>
              </div>
            </div>

            {/* Certificate Right Side - Data */}
            <div className="flex-1 p-10 md:p-16 space-y-10 relative">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <h2 className="text-4xl font-bold serif tracking-tight">
                    {isAr ? 'شهادة أصالة' : 'Certificate of Authenticity'}
                  </h2>
                  <p className="text-slate-500 text-sm">
                    {isAr ? 'تقرير فحص فني مدعوم بالذكاء الاصطناعي' : 'AI-Powered Technical Inspection Report'}
                  </p>
                </div>
                <div className={`px-4 py-2 rounded-full border font-bold text-[10px] uppercase tracking-widest ${result.isLikelyGenuine ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600' : 'bg-rose-500/10 border-rose-500/30 text-rose-600'}`}>
                  {result.isLikelyGenuine ? t.genuine : t.warning}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">{t.assetType}</p>
                    <p className="text-xl font-bold capitalize">{assetType}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">{t.weight}</p>
                    <p className="text-xl font-bold">{weight}g</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">{t.purity}</p>
                    <p className="text-3xl font-bold text-amber-600">{result.purityEstimate}</p>
                  </div>
                </div>

                <div className="space-y-6">
                   <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">{t.composition}</p>
                    <div className="space-y-2">
                      {result.composition?.slice(0, 3).map((comp, i) => (
                        <div key={i} className="flex justify-between text-xs">
                          <span className="text-slate-500">{comp.element}</span>
                          <span className="font-bold">{comp.percentage}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">{t.confidence}</p>
                    <p className="text-xl font-bold">{(result.confidence * 100).toFixed(0)}%</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">{isAr ? 'العلامات البصرية' : 'Visual Markers'}</p>
                    <div className="flex flex-wrap gap-2">
                      {result.annotations?.map((ann, i) => (
                        <span key={i} className="px-2 py-1 bg-slate-100 rounded text-[8px] font-bold border border-slate-200">
                          {ann.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-10 border-t border-slate-100 flex justify-between items-end">
                <div className="space-y-4">
                  <div className="w-32 h-12 border-b-2 border-slate-200 flex items-end pb-1">
                    <span className="text-[8px] text-slate-400 uppercase font-bold tracking-widest">Authorized Signature</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <ShieldCheck size={14} className="text-amber-500" />
                    <span className="text-[8px] font-bold uppercase tracking-widest">Verified by Dubai Karat AI Lab</span>
                  </div>
                </div>
                <div className="w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                  <QrCode size={48} className="text-slate-300" />
                </div>
              </div>

              {/* Action Buttons (Hidden on Print) */}
              <div className="absolute top-6 right-6 flex gap-2 print:hidden">
                <button 
                  onClick={handlePrint}
                  className="p-3 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                >
                  <Download size={20} />
                </button>
                <button 
                  onClick={() => setShowCertificate(false)}
                  className="p-3 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JewelryInspector;
