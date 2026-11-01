import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onRevealStart?: () => void;
  onComplete: () => void;
}

const PRELOADER_IMAGES = [
  '/images/sofa_modular_beige_1793027555790.jpg',
  '/images/chair_boucle_lounge_1793006124321.jpg',
  '/images/hero_dining_table_1793006123238.jpg',
  '/images/chair_sculptural_red_1793006161811.jpg',
  '/images/sideboard_wood_credenza_1793006125267.jpg',
  '/images/chair_boucle_tub_armchair_1793036387141.jpg',
  '/images/sofa_crimson_velvet_1793006124449.jpg',
  '/images/table_ash_dining_1793006162351.jpg',
  '/images/bed_scandinavian_oak_1793037055520.jpg',
  '/images/chair_cognac_leather_1793027554900.jpg',
  '/images/bedside_floating_nightstand_1793037056711.jpg',
  '/images/chair_red_lacquer_minimal_1793036387271.jpg',
  '/images/lifestyle_living_room_1793006125424.jpg',
  '/images/lighting_sculptural_lamp_1793037057066.jpg',
  '/images/chair_teal_armchair_1793027554931.jpg',
  '/images/mirror_architectural_wood_1793037057093.jpg',
  '/images/chair_red_curvy_chaise_1793032032304.jpg',
  '/images/chair_black_dining_1793027555543.jpg',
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
    // Check if session already completed intro in this tab
    const alreadySeen = sessionStorage.getItem('halden_intro_v2_seen');
    if (alreadySeen) {
      onRevealStart?.();
      onComplete();
      return;
    }

    // Smooth counting up from 0 to 100%
    const startTime = performance.now();
    const duration = 2000; // 2.0s duration for fluid fast photo montage

    let animationFrameId: number;

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const rawProgress = Math.min(100, Math.floor((elapsed / duration) * 100));

      // Ease-out quad curve for fluid pacing
      const factor = rawProgress / 100;
      const eased = Math.min(100, Math.round(100 * (1 - Math.pow(1 - factor, 2.2))));
      setProgress(eased);

      if (elapsed < duration) {
        animationFrameId = requestAnimationFrame(updateCounter);
      } else {
        setProgress(100);
        sessionStorage.setItem('halden_intro_v2_seen', 'true');
        
        // Immediately trigger Hero section reveal right as fade out begins
        onRevealStart?.();
        setIsFadingOut(true);

        setTimeout(() => {
          onComplete();
        }, 600);
      }
    };

    animationFrameId = requestAnimationFrame(updateCounter);
    return () => cancelAnimationFrame(animationFrameId);
  }, [onRevealStart, onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem('halden_intro_v2_seen', 'true');
    setProgress(100);
    onRevealStart?.();
    setIsFadingOut(true);
    setTimeout(onComplete, 350);
  };

  // Rapidly cycles through images as numbers increase from 0 to 100
  // Each ~2.5% progression advances to the next picture in the collection
  const currentImageIndex = Math.floor(progress / 2.5) % PRELOADER_IMAGES.length;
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
            {/* Rapidly flashing preview image in the center */}
            <div className="relative w-64 sm:w-80 aspect-[16/10] overflow-hidden bg-[#E0DDD5] border border-[#D31D21]/30 shadow-sm">
              <div
                className="w-full h-full will-change-transform"
                style={{
                  transform: `scale(${1 + (progress / 100) * 0.14})`,
                  transformOrigin: 'center center',
                  transition: 'transform 0.08s ease-out',
                }}
              >
                <img
                  key={currentImage}
                  src={currentImage}
                  alt="Finind Custom Furniture Manufacturing"
                  className="w-full h-full object-cover select-none pointer-events-none"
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
