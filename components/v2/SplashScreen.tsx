import React, { useEffect } from 'react';
import { motion } from 'motion/react';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[9999] overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#D4AF37] rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              opacity: 0 
            }}
            animate={{ 
              y: [null, Math.random() * -200],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0]
            }}
            transition={{ 
              duration: 2 + Math.random() * 3, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Glowing Logo Container */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative"
      >
        <motion.div
          animate={{ 
            boxShadow: [
              "0 0 20px rgba(212, 175, 55, 0.2)",
              "0 0 60px rgba(212, 175, 55, 0.6)",
              "0 0 20px rgba(212, 175, 55, 0.2)"
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-40 h-40 rounded-full border-2 border-[#D4AF37] flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm"
        >
          <span className="text-4xl font-black gold-text tracking-tighter mb-[-8px]">DUBAI</span>
          <span className="text-2xl font-light text-[#D4AF37] tracking-[0.3em]">KARAT</span>
        </motion.div>
        
        {/* Liquid Motion Effect Around Logo */}
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1],
            borderRadius: ["40% 60% 70% 30% / 40% 50% 60% 50%", "60% 40% 30% 70% / 50% 60% 40% 60%", "40% 60% 70% 30% / 40% 50% 60% 50%"]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-6 border border-[#D4AF37]/30 opacity-50"
        />
      </motion.div>

      {/* Text Animation */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="mt-12 text-center"
      >
        <h1 className="text-5xl font-bold tracking-[0.3em] gold-text serif uppercase">
          DUBAI KARAT
        </h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ delay: 1.5, duration: 1.5 }}
          className="h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mt-2"
        />
        <p className="text-[#D4AF37]/60 text-sm mt-4 tracking-widest uppercase">
          The Future of Gold Investment
        </p>
      </motion.div>
    </div>
  );
};

export default SplashScreen;
