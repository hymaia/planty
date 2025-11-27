import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Trophy, Star } from "lucide-react";

interface LevelUpAnimationProps {
  show: boolean;
  level: number;
  onClose: () => void;
}

export default function LevelUpAnimation({ show, level, onClose }: LevelUpAnimationProps) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (show) {
      setShowConfetti(true);
      // Auto-close after 4 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    } else {
      setShowConfetti(false);
    }
  }, [show, onClose]);

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center"
            onClick={onClose}
          >
            {/* Main level up card */}
            <motion.div
              initial={{ scale: 0, rotate: -180, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0, rotate: 180, opacity: 0 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 20,
              }}
              className="relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Confetti particles */}
              {showConfetti && (
                <>
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute size-3 rounded-full"
                      style={{
                        background: ["#ffd966", "#1f4e20", "#e5f7cf", "#ff6b6b", "#4ecdc4"][i % 5],
                        left: "50%",
                        top: "50%",
                      }}
                      initial={{ scale: 0, x: 0, y: 0 }}
                      animate={{
                        scale: [0, 1, 0.8],
                        x: (Math.random() - 0.5) * 400,
                        y: (Math.random() - 0.5) * 400,
                        opacity: [1, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        delay: i * 0.05,
                        ease: "easeOut",
                      }}
                    />
                  ))}
                </>
              )}

              {/* Glowing background rings */}
              <motion.div
                className="absolute inset-0 rounded-full bg-[#ffd966]"
                initial={{ scale: 0, opacity: 0.8 }}
                animate={{ scale: [1, 1.5, 2], opacity: [0.8, 0.4, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-[#1f4e20]"
                initial={{ scale: 0, opacity: 0.6 }}
                animate={{ scale: [1, 1.8, 2.5], opacity: [0.6, 0.3, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: 0.3,
                }}
              />

              {/* Main card */}
              <div className="relative bg-gradient-to-br from-[#1f4e20] to-[#003300] rounded-[32px] p-8 shadow-2xl w-[320px]">
                {/* Trophy icon with animation */}
                <motion.div
                  className="mx-auto mb-4 relative"
                  animate={{
                    rotate: [0, -10, 10, -10, 0],
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    repeatDelay: 1,
                  }}
                >
                  <div className="bg-[#ffd966] rounded-full size-24 flex items-center justify-center mx-auto relative">
                    <Trophy className="size-12 text-[#003300]" />
                    
                    {/* Sparkles around trophy */}
                    {[...Array(4)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute"
                        style={{
                          top: i === 0 ? -10 : i === 1 ? -10 : 'auto',
                          bottom: i === 2 ? -10 : i === 3 ? -10 : 'auto',
                          left: i === 0 || i === 2 ? -10 : 'auto',
                          right: i === 1 || i === 3 ? -10 : 'auto',
                        }}
                        animate={{
                          scale: [0, 1, 0],
                          rotate: [0, 180, 360],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      >
                        <Sparkles className="size-6 text-[#ffd966]" fill="#ffd966" />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Text content */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-center"
                >
                  <motion.p
                    className="font-['Poppins:Bold',sans-serif] text-[#ffd966] text-[20px] mb-2"
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                  >
                    🎉 NIVEAU SUPÉRIEUR ! 🎉
                  </motion.p>
                  
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Star className="size-8 text-[#ffd966]" fill="#ffd966" />
                    <motion.p
                      className="font-['Poppins:ExtraBold',sans-serif] text-white text-[64px] leading-none"
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        repeatDelay: 0.5,
                      }}
                    >
                      {level}
                    </motion.p>
                    <Star className="size-8 text-[#ffd966]" fill="#ffd966" />
                  </div>

                  <p className="font-['Poppins:Regular',sans-serif] text-white/80 text-[14px] mb-6">
                    Vous devenez un expert en jardinage ! 🌿
                  </p>

                  {/* Rewards */}
                  <div className="bg-white/10 rounded-[16px] p-4 mb-4">
                    <p className="font-['Poppins:SemiBold',sans-serif] text-white text-[12px] mb-2">
                      Récompenses débloquées :
                    </p>
                    <div className="flex items-center justify-center gap-4">
                      <div className="text-center">
                        <div className="bg-[#ffd966] rounded-full size-12 flex items-center justify-center mx-auto mb-1">
                          <span className="text-[24px]">🏆</span>
                        </div>
                        <p className="font-['Poppins:Regular',sans-serif] text-white/80 text-[10px]">
                          Nouveau badge
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="bg-[#e5f7cf] rounded-full size-12 flex items-center justify-center mx-auto mb-1">
                          <span className="text-[24px]">✨</span>
                        </div>
                        <p className="font-['Poppins:Regular',sans-serif] text-white/80 text-[10px]">
                          +50 points bonus
                        </p>
                      </div>
                    </div>
                  </div>

                  <motion.button
                    className="bg-[#ffd966] text-[#003300] font-['Poppins:Bold',sans-serif] w-full py-3 rounded-[50px] text-[16px]"
                    onClick={onClose}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Continuer
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
