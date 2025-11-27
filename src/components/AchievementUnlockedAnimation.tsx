import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Award, Star } from "lucide-react";
import { Achievement } from "../utils/achievements";

interface AchievementUnlockedAnimationProps {
  show: boolean;
  achievement: Achievement | null;
  onClose: () => void;
}

export default function AchievementUnlockedAnimation({ 
  show, 
  achievement, 
  onClose 
}: AchievementUnlockedAnimationProps) {
  useEffect(() => {
    if (show) {
      // Auto-close after 4 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!achievement) return null;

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
            {/* Confetti particles */}
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute size-2 rounded-full"
                style={{
                  background: ["#ffd966", "#1f4e20", "#e5f7cf", "#ff6b6b", "#4ecdc4"][i % 5],
                  left: "50%",
                  top: "50%",
                }}
                initial={{ scale: 0, x: 0, y: 0 }}
                animate={{
                  scale: [0, 1, 0.8],
                  x: (Math.random() - 0.5) * 500,
                  y: (Math.random() - 0.5) * 500,
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: 2.5,
                  delay: i * 0.03,
                  ease: "easeOut",
                }}
              />
            ))}

            {/* Main achievement card */}
            <motion.div
              initial={{ scale: 0, rotate: -180, opacity: 0, y: 100 }}
              animate={{ 
                scale: 1, 
                rotate: 0, 
                opacity: 1,
                y: 0,
              }}
              exit={{ scale: 0, rotate: 180, opacity: 0, y: -100 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 20,
              }}
              className="relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Glowing background rings */}
              <motion.div
                className="absolute inset-0 rounded-full bg-[#ffd966]"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [1, 1.6, 2.2], opacity: [0.8, 0.4, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-[#1f4e20]"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [1, 1.9, 2.8], opacity: [0.6, 0.3, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: 0.4,
                }}
              />

              {/* Main card */}
              <div className="relative bg-gradient-to-br from-[#1f4e20] to-[#003300] rounded-[32px] p-8 shadow-2xl w-[340px] border-4 border-[#ffd966]">
                {/* Badge "Succès Débloqué" */}
                <motion.div
                  initial={{ scale: 0, y: -20 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                  className="absolute -top-5 left-1/2 -translate-x-1/2"
                >
                  <div className="bg-[#ffd966] px-6 py-2 rounded-full shadow-lg border-4 border-[#003300]">
                    <p className="font-['Poppins:Bold',sans-serif] text-[#003300] text-[14px] whitespace-nowrap">
                      ✨ SUCCÈS DÉBLOQUÉ ✨
                    </p>
                  </div>
                </motion.div>

                {/* Achievement icon with animation */}
                <motion.div
                  className="mx-auto mb-6 mt-4 relative"
                  animate={{
                    rotate: [0, -5, 5, -5, 0],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    repeatDelay: 1.5,
                  }}
                >
                  <div className="bg-gradient-to-br from-[#ffd966] to-[#f19408] rounded-full size-32 flex items-center justify-center mx-auto relative shadow-2xl border-4 border-white/20">
                    <span className="text-[64px]">{achievement.icon}</span>
                    
                    {/* Sparkles around icon */}
                    {[...Array(6)].map((_, i) => {
                      const angle = (i * 60) * Math.PI / 180;
                      const distance = 75;
                      const x = Math.cos(angle) * distance;
                      const y = Math.sin(angle) * distance;
                      
                      return (
                        <motion.div
                          key={i}
                          className="absolute"
                          style={{
                            left: '50%',
                            top: '50%',
                          }}
                          animate={{
                            x: [0, x, 0],
                            y: [0, y, 0],
                            scale: [0, 1, 0],
                            rotate: [0, 180, 360],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.15,
                            ease: "easeInOut",
                          }}
                        >
                          <Star className="size-4 text-[#ffd966]" fill="#ffd966" />
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>

                {/* Text content */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-center"
                >
                  <motion.p
                    className="font-['Poppins:ExtraBold',sans-serif] text-white text-[28px] mb-3 leading-tight"
                    animate={{
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                  >
                    {achievement.name}
                  </motion.p>
                  
                  <p className="font-['Poppins:Regular',sans-serif] text-white/90 text-[16px] mb-6">
                    {achievement.description}
                  </p>

                  {/* Rewards badge */}
                  <motion.div 
                    className="bg-[#ffd966]/20 rounded-[20px] p-4 mb-6 border border-[#ffd966]/40"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Award className="size-5 text-[#ffd966]" />
                      <p className="font-['Poppins:Bold',sans-serif] text-[#ffd966] text-[18px]">
                        +25 Points Bonus
                      </p>
                    </div>
                  </motion.div>

                  <motion.button
                    className="bg-[#ffd966] text-[#003300] font-['Poppins:Bold',sans-serif] w-full py-3 rounded-[50px] text-[16px] shadow-lg"
                    onClick={onClose}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    Continuer 🎉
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
