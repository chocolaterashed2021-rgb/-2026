
import React, { useEffect, useRef, useState } from 'react';
import { Video, VideoOff, Mic, MicOff, PhoneOff, Loader2, Sparkles, User, ShieldCheck, AlertTriangle, Send, MessageSquare, Mic as MicIcon, X } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import { useAppContext } from '../src/context/AppContext';
import { buildLiveSystemInstruction, decodeBase64, encodeBase64 } from '../services/geminiService';

interface Message {
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
}

const LiveConsultation: React.FC = () => {
  const { 
    language, 
    viewingCharacterId: characterId, 
    marketData: marketContext, 
    userProfile, 
    setIsLiveConsultationOpen,
    handleCallEnd: onCallEnd
  } = useAppContext();

  const voice = "Zephyr";
  const onClose = () => setIsLiveConsultationOpen(false);

  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [showChat, setShowChat] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef<number>(0);
  const startTimeRef = useRef<number | null>(null);
  const recognitionRef = useRef<any>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const isAr = language === 'ar';

  useEffect(() => {
    startSession();
    setupSpeechRecognition();
    return () => {
      cleanup();
    };
  }, []);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, showChat]);

  const setupSpeechRecognition = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = isAr ? 'ar-SA' : 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(prev => prev + (prev ? ' ' : '') + transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech Recognition Error:", event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert(isAr ? "متصفحك لا يدعم التعرف على الكلام" : "Your browser does not support speech recognition");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const cleanup = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    if (sessionRef.current) {
      sessionRef.current.close();
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
  };

  const startSession = async () => {
    try {
      setIsConnecting(true);
      setError(null);

      // 1. Get Media Stream
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        },
        video: { width: 640, height: 480 }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      // 2. Setup Audio Context for playback
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      nextStartTimeRef.current = audioContextRef.current.currentTime;

      // 3. Connect to Gemini Live
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const systemInstruction = buildLiveSystemInstruction(characterId, language, marketContext, userProfile);

      const session = await ai.live.connect({
        model: "gemini-2.5-flash-native-audio-preview-12-2025",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: voice as any } },
          },
          systemInstruction,
          outputAudioTranscription: {},
        },
        callbacks: {
          onopen: () => {
            setIsActive(true);
            setIsConnecting(false);
            startTimeRef.current = Date.now();
            startStreaming(session);
          },
          onmessage: async (message: LiveServerMessage) => {
            if (message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data) {
              const base64Audio = message.serverContent.modelTurn.parts[0].inlineData.data;
              playAudioChunk(base64Audio);
            }
            
            // Handle transcriptions for chat history
            if (message.serverContent?.modelTurn?.parts?.[0]?.text) {
              const text = message.serverContent.modelTurn.parts[0].text;
              setMessages(prev => [...prev, { role: 'assistant', text, timestamp: Date.now() }]);
            }

            if (message.serverContent?.interrupted) {
              // Handle interruption if needed
            }
          },
          onerror: (err) => {
            console.error("Live API Error:", err);
            setError(isAr ? "حدث خطأ في الاتصال" : "Connection error occurred");
          },
          onclose: () => {
            setIsActive(false);
            onClose();
          }
        }
      });
      sessionRef.current = session;

    } catch (err: any) {
      console.error("Failed to start live session:", err);
      setError(isAr ? "فشل الوصول إلى الكاميرا أو الميكروفون" : "Failed to access camera or microphone");
      setIsConnecting(false);
    }
  };

  const startStreaming = (session: any) => {
    if (!streamRef.current) return;

    // Audio Streaming
    const audioContext = new AudioContext({ sampleRate: 16000 });
    const source = audioContext.createMediaStreamSource(streamRef.current);
    const processor = audioContext.createScriptProcessor(4096, 1, 1);

    processor.onaudioprocess = (e) => {
      if (!isMicOn) return;
      const inputData = e.inputBuffer.getChannelData(0);
      const pcmData = new Int16Array(inputData.length);
      for (let i = 0; i < inputData.length; i++) {
        pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7FFF;
      }
      session.sendRealtimeInput({
        audio: { data: encodeBase64(new Uint8Array(pcmData.buffer)), mimeType: 'audio/pcm;rate=16000' }
      });
    };

    source.connect(processor);
    processor.connect(audioContext.destination);

    // Video Streaming (Frames)
    const sendFrame = () => {
      if (!isCameraOn || !isActive) return;
      if (videoRef.current && canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          ctx.drawImage(videoRef.current, 0, 0, 320, 240);
          const base64Data = canvasRef.current.toDataURL('image/jpeg', 0.5).split(',')[1];
          session.sendRealtimeInput({
            video: { data: base64Data, mimeType: 'image/jpeg' }
          });
        }
      }
      setTimeout(sendFrame, 1000); // Send 1 frame per second to save bandwidth
    };
    sendFrame();
  };

  const playAudioChunk = async (base64Data: string) => {
    if (!audioContextRef.current) return;
    try {
      const arrayBuffer = decodeBase64(base64Data).buffer;
      const dataInt16 = new Int16Array(arrayBuffer);
      const float32Data = new Float32Array(dataInt16.length);
      for (let i = 0; i < dataInt16.length; i++) {
        float32Data[i] = dataInt16[i] / 32768.0;
      }

      const audioBuffer = audioContextRef.current.createBuffer(1, float32Data.length, 24000);
      audioBuffer.getChannelData(0).set(float32Data);

      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBuffer;
      source.playbackRate.value = userProfile.speechRate;
      source.connect(audioContextRef.current.destination);

      const startTime = Math.max(audioContextRef.current.currentTime, nextStartTimeRef.current);
      source.start(startTime);
      nextStartTimeRef.current = startTime + (audioBuffer.duration / userProfile.speechRate);
    } catch (err) {
      console.error("Error playing audio chunk:", err);
    }
  };

  const toggleMic = () => {
    if (streamRef.current) {
      const audioTrack = streamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsMicOn(audioTrack.enabled);
      }
    }
  };

  const toggleCamera = () => {
    if (streamRef.current) {
      const videoTrack = streamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsCameraOn(videoTrack.enabled);
      }
    }
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || !sessionRef.current) return;

    const text = inputText.trim();
    setMessages(prev => [...prev, { role: 'user', text, timestamp: Date.now() }]);
    
    sessionRef.current.sendRealtimeInput({
      text: text
    });

    setInputText('');
  };

  const handleClose = () => {
    if (startTimeRef.current && onCallEnd) {
      const duration = Math.floor((Date.now() - startTimeRef.current) / 1000);
      onCallEnd(duration);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] bg-slate-950 flex flex-col items-center justify-center p-4 md:p-10 animate-in fade-in duration-500">
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative w-full max-w-6xl aspect-video bg-slate-900 rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row">
        {/* Main Video Area */}
        <div className="flex-1 relative bg-black flex flex-col">
          <div className="flex-1 relative">
          {isConnecting ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white">
              <Loader2 className="animate-spin text-amber-500" size={48} />
              <p className="font-bold serif text-xl">{isAr ? 'جاري الاتصال بالخبير...' : 'Connecting to expert...'}</p>
            </div>
          ) : error ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-rose-500 p-10 text-center">
              <AlertTriangle size={64} />
              <p className="font-bold text-xl">{error}</p>
              <button onClick={onClose} className="px-8 py-3 bg-slate-800 text-white rounded-2xl font-bold">{isAr ? 'إغلاق' : 'Close'}</button>
            </div>
          ) : (
            <>
              {/* Local Video Preview */}
              <video 
                ref={videoRef} 
                autoPlay 
                muted 
                playsInline 
                className={`w-full h-full object-cover transition-opacity duration-500 ${isCameraOn ? 'opacity-100' : 'opacity-0'}`}
              />
              {!isCameraOn && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900">
                  <div className="w-32 h-32 bg-slate-800 rounded-full flex items-center justify-center">
                    <User size={64} className="text-slate-600" />
                  </div>
                </div>
              )}
              
              {/* Overlay Info */}
              <div className="absolute top-8 left-8 flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold text-white uppercase tracking-widest">{isAr ? 'مباشر' : 'Live'}</span>
              </div>

              {/* Expert Avatar Overlay (Since it's voice-only output for now) */}
              <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
                <div className="w-48 h-48 rounded-full border-4 border-amber-500/30 flex items-center justify-center relative">
                  <div className="absolute inset-0 rounded-full border-4 border-amber-500 animate-ping opacity-20" />
                  <div className="w-40 h-40 bg-amber-500/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Sparkles size={64} className="text-amber-500" />
                  </div>
                </div>
                <div className="mt-8 text-center">
                   <h3 className="text-2xl font-bold text-white serif">{isAr ? 'المساعد الذكي' : 'AI Expert'}</h3>
                   <p className="text-amber-500 font-bold text-sm uppercase tracking-widest mt-2">{isAr ? 'يستمع الآن...' : 'Listening...'}</p>
                </div>
              </div>
            </>
          )}
          
          <canvas ref={canvasRef} width={320} height={240} className="hidden" />
        </div>
      </div>

        {/* Chat Overlay (Mobile) or Sidebar (Desktop) */}
        {showChat && (
          <div className="absolute inset-0 md:relative md:w-80 bg-slate-950/90 backdrop-blur-xl border-l border-white/10 flex flex-col animate-in slide-in-from-right duration-300 z-50">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare size={18} className="text-amber-500" />
                <span className="font-bold text-sm text-white">{isAr ? 'المحادثة النصية' : 'Text Chat'}</span>
              </div>
              <button onClick={() => setShowChat(false)} className="p-1 hover:bg-white/10 rounded-lg text-slate-400">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 opacity-30">
                  <MessageSquare size={48} className="text-slate-500 mb-4" />
                  <p className="text-xs text-slate-400">{isAr ? 'ابدأ المحادثة النصية مع الخبير' : 'Start a text chat with the expert'}</p>
                </div>
              ) : (
                messages.map((msg, idx) => (
                  <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-amber-500 text-slate-950 rounded-tr-none' 
                        : 'bg-slate-800 text-white rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[8px] text-slate-500 mt-1 px-1">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10 flex items-center gap-2">
              <div className="flex-1 relative">
                <input 
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={isAr ? 'اكتب رسالتك...' : 'Type your message...'}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50 pr-10"
                />
                <button 
                  type="button"
                  onClick={toggleListening}
                  className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-colors ${
                    isListening ? 'bg-rose-500 text-white animate-pulse' : 'text-slate-500 hover:text-amber-500'
                  }`}
                >
                  <MicIcon size={14} />
                </button>
              </div>
              <button 
                type="submit"
                disabled={!inputText.trim()}
                className="p-2 bg-amber-500 text-slate-950 rounded-xl hover:bg-amber-400 transition-all disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        )}

        {/* Controls Sidebar */}
        <div className="w-full md:w-24 bg-slate-950/80 backdrop-blur-xl border-t md:border-t-0 md:border-l border-white/10 p-4 md:py-10 flex md:flex-col items-center justify-around md:justify-center gap-6">
          <button 
            onClick={toggleMic}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isMicOn ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-rose-500 text-white'}`}
          >
            {isMicOn ? <Mic size={24} /> : <MicOff size={24} />}
          </button>
          
          <button 
            onClick={toggleCamera}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isCameraOn ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-rose-500 text-white'}`}
          >
            {isCameraOn ? <Video size={24} /> : <VideoOff size={24} />}
          </button>

          <button 
            onClick={() => setShowChat(!showChat)}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${showChat ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
          >
            <MessageSquare size={24} />
          </button>

          <div className="flex-1 hidden md:block" />

          <button 
            onClick={handleClose}
            className="w-14 h-14 bg-rose-500 text-white rounded-2xl flex items-center justify-center hover:bg-rose-600 transition-all shadow-lg shadow-rose-500/20"
          >
            <PhoneOff size={24} />
          </button>
        </div>
      </div>

      {/* Security Badge */}
      <div className="mt-8 flex items-center gap-2 text-slate-500">
        <ShieldCheck size={16} className="text-emerald-500" />
        <span className="text-[10px] font-bold uppercase tracking-widest">
          {isAr ? 'اتصال مشفر وآمن بالكامل' : 'Fully Encrypted & Secure Connection'}
        </span>
      </div>
    </div>
  );
};

export default LiveConsultation;
