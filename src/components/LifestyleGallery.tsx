import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RoomScene, Product } from '../types';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface LifestyleGalleryProps {
  rooms: RoomScene[];
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function LifestyleGallery({
  rooms,
  products,
  onSelectProduct,
}: LifestyleGalleryProps) {
  const [currentRoomIndex, setCurrentRoomIndex] = useState(0);
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const currentRoom = rooms[currentRoomIndex];

  const handleNext = () => {
    setHoveredHotspotId(null);
    setCurrentRoomIndex((prev) => (prev + 1) % rooms.length);
  };

  const handlePrev = () => {
    setHoveredHotspotId(null);
    setCurrentRoomIndex((prev) => (prev - 1 + rooms.length) % rooms.length);
  };

  const getProductForHotspot = (productId: string) => {
    return products.find((p) => p.id === productId) || products[0];
  };

  const handleMouseEnter = (id: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setHoveredHotspotId(id);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredHotspotId(null);
    }, 150);
  };

  return (
    <section id="rooms" className="py-12 sm:py-16 lg:py-20 bg-[#F4F1EA] border-t border-[#1A1A1A]/10 scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 sm:pb-8 border-b border-[#1A1A1A]/10"
        >
          <div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-medium text-[#1A1A1A] tracking-tight">
              See it where it actually lives
            </h2>
          </div>
          <div className="max-w-md text-sm sm:text-base text-[#1A1A1A]/70 font-normal leading-relaxed md:text-right">
            Our furniture in real homes. Explore the pieces in their natural surroundings and get inspired.
          </div>
        </motion.div>

        {/* Main Lifestyle Interactive Photo Viewport */}
        <div className="relative mt-8 sm:mt-12 overflow-hidden bg-[#E8E4DA] border border-[#1A1A1A]/15 shadow-[0_16px_48px_rgba(0,0,0,0.06)]">
          <div className="relative aspect-[16/9] w-full select-none">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentRoom.id}
                src={currentRoom.image}
                alt={currentRoom.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>

            {/* Subtle cinematic gradient overlay to ensure text/hotspots pop */}
            <div className="absolute inset-0 bg-black/10 pointer-events-none" />

            {/* Section 5: Interactive animated hotspots with pill expansion on hover */}
            {currentRoom.hotspots.map((hotspot) => {
              const isHovered = hoveredHotspotId === hotspot.id;
              const matchedProduct = getProductForHotspot(hotspot.productId);

              return (
                <div
                  key={hotspot.id}
                  style={{
                    left: `${hotspot.xPercent}%`,
                    top: `${hotspot.yPercent}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                  onMouseEnter={() => handleMouseEnter(hotspot.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    onClick={() => onSelectProduct(matchedProduct)}
                    className={`group relative flex items-center bg-[#F4F1EA] text-[#1A1A1A] border-2 border-[#D31D21] rounded-full shadow-[0_6px_24px_rgba(0,0,0,0.22)] cursor-pointer overflow-hidden whitespace-nowrap h-8 sm:h-9 transition-all duration-[250ms] ease-out select-none active:scale-95 ${
                      isHovered
                        ? 'max-w-[320px] pr-3.5 pl-1 bg-[#F4F1EA]'
                        : 'w-8 sm:w-9 max-w-[36px] p-0'
                    }`}
                    aria-label={`View ${hotspot.name}`}
                  >
                    {/* Non-hovered pulsing radar ring to indicate interactivity */}
                    {!isHovered && (
                      <span className="absolute inset-0 rounded-full bg-[#D31D21]/35 animate-ping opacity-75 pointer-events-none" />
                    )}

                    {/* Small circular dot icon with gentle pulse */}
                    <div className="w-7 sm:w-8 h-7 sm:h-8 shrink-0 flex items-center justify-center">
                      <span
                        className={`w-2.5 h-2.5 rounded-full bg-[#D31D21] transition-transform duration-[250ms] ${
                          !isHovered ? 'animate-pulse' : 'scale-110'
                        }`}
                      />
                    </div>

                    {/* Hidden text containing product name + small arrow, smoothly revealed as pill widens in 0.25s ease-out */}
                    <div
                      className={`flex items-center gap-2 pl-0.5 transition-all duration-[250ms] ease-out overflow-hidden ${
                        isHovered
                          ? 'opacity-100 translate-x-0 max-w-[260px]'
                          : 'opacity-0 -translate-x-2 max-w-0 pointer-events-none'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-display font-medium text-[#1A1A1A] tracking-normal whitespace-nowrap">
                        {hotspot.name}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#D31D21] shrink-0" />
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Bottom Bar below lifestyle image */}
          <div className="px-4 sm:px-6 py-4 bg-[#F4F1EA] border-t border-[#1A1A1A]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm font-condensed tracking-wider">
            <div className="flex items-center gap-2 text-[#1A1A1A]/85">
              <span className="font-normal text-[#1A1A1A]">{currentRoom.title}</span>
              <span>—</span>
              <span className="text-[#1A1A1A]/70">{currentRoom.date}</span>
            </div>

            {/* Room Pager & Navigation Arrows */}
            <div className="flex items-center gap-4 text-sm tracking-widest uppercase text-[#1A1A1A]">
              <span className="text-[#1A1A1A]/70 font-condensed font-normal">
                0{currentRoomIndex + 1} / 0{rooms.length}
              </span>
              <div className="flex items-center gap-1 border-l border-[#1A1A1A]/20 pl-4">
                <button
                  onClick={handlePrev}
                  className="p-1 hover:text-[#D31D21] transition-colors cursor-pointer active:scale-90"
                  aria-label="Previous room"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-1 hover:text-[#D31D21] transition-colors cursor-pointer active:scale-90"
                  aria-label="Next room"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
