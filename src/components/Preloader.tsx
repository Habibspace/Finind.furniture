import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onRevealStart?: () => void;
  onComplete: () => void;
}

const PRELOADER_IMAGES = [
  '/images/sofa_modular_beige_1793027555790.jpg',
  '/images/chair_boucle_lounge_1793006124321.jpg',
  '/images/table_ash_dining_1793006162351.jpg',
  '/images/sideboard_wood_credenza_1793006125267.jpg',
  '/images/sofa_crimson_velvet_1793006124449.jpg',
  '/images/chair_cognac_leather_1793027554900.jpg',
  '/images/bedside_floating_nightstand_1793037056711.jpg',
  '/images/chair_sculptural_red_1793006161811.jpg',
  '/images/bed_scandinavian_oak_1793037055520.jpg',
  '/images/lighting_sculptural_lamp_1793037057066.jpg',
];

export default function Preloader({ onRevealStart, onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  // Eagerly preload all images into browser cache so transitions are instantaneous
  useEffect(() => {
    PRELOADER_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    // Measured, professional luxury pacing (~2.6s total duration)
    const startTime = performance.now();
    const duration = 2600;

    let animationFrameId: number;

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const rawProgress = Math.min(100, Math.floor((elapsed / duration) * 100));

      // Ease-out quad curve for fluid, professional pacing
      const factor = rawProgress / 100;
      const eased = Math.min(100, Math.round(100 * (1 - Math.pow(1 - factor, 2.0))));
      setProgress(eased);

      if (elapsed < duration) {
        animationFrameId = requestAnimationFrame(updateCounter);
      } else {
        setProgress(100);
        
        // Immediately trigger Hero section reveal right as fade out begins
        onRevealStart?.();
        setIsFadingOut(true);

        setTimeout(() => {
          onComplete();
        }, 550);
      }
    };

    animationFrameId = requestAnimationFrame(updateCounter);
    return () => cancelAnimationFrame(animationFrameId);
  }, [onRevealStart, onComplete]);

  const handleSkip = () => {
    setProgress(100);
    onRevealStart?.();
    setIsFadingOut(true);
    setTimeout(onComplete, 350);
  };

  // Measured, professional sequence: smoothly advances to the next piece every 10% progress (~260ms)
  const currentImageIndex = Math.min(
    PRELOADER_IMAGES.length - 1,
    Math.floor((progress / 100) * PRELOADER_IMAGES.length)
  );
  const currentImage = PRELOADER_IMAGES[currentImageIndex];

  return (
    <AnimatePresence>
      {!isFadingOut && (
        <motion.div
          key="preloader-overlay"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F4F1EA] select-none cursor-default overflow-hidden"
        >
          {/* Subtle Finind background pattern */}
          <div className="absolute inset-0 pointer-events-none opacity-30 bg-[radial-gradient(#D31D21_0.75px,transparent_0.75px)] [background-size:24px_24px]" />

          {/* Central content container */}
          <div className="relative z-10 flex flex-col items-center text-center px-4">
            {/* Elegant preview image in the center */}
            <div className="relative w-64 sm:w-80 aspect-[16/10] overflow-hidden bg-[#E0DDD5] border border-[#D31D21]/30 shadow-sm">
              <div
                className="w-full h-full will-change-transform"
                style={{
                  transform: `scale(${1 + (progress / 100) * 0.08})`,
                  transformOrigin: 'center center',
                  transition: 'transform 0.1s ease-out',
                }}
              >
                <img
                  key={currentImage}
                  src={currentImage}
                  alt="Finind Custom Furniture Manufacturing"
                  className="w-full h-full object-cover select-none pointer-events-none transition-opacity duration-150"
                  loading="eager"
                  decoding="sync"
                />
              </div>

              {/* Delicate brand overlay tint */}
              <div className="absolute inset-0 bg-[#D31D21]/5 mix-blend-multiply pointer-events-none" />
            </div>

            {/* Loading percentage text below the central rectangular image */}
            <div className="mt-4 flex flex-col items-center">
              <div className="font-condensed text-3xl sm:text-4xl text-[#D31D21] font-normal tracking-[0.16em] tabular-nums">
                {progress}%
              </div>
              <div className="text-[11px] sm:text-xs font-condensed tracking-[0.24em] text-[#D31D21]/80 uppercase mt-1">
                FININD // CUSTOM FURNITURE MANUFACTURING
              </div>
            </div>
          </div>


          {/* Discreet Skip Button */}
          <button
            onClick={handleSkip}
            className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 text-xs font-condensed tracking-[0.2em] uppercase text-[#D31D21]/60 hover:text-[#D31D21] transition-colors py-1 px-3 cursor-pointer"
          >
            [ SKIP INTRO ]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
