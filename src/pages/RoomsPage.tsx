import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, RoomScene, PageId } from '../types';
import { Eye, ShoppingBag, Compass, ArrowRight } from 'lucide-react';

interface RoomsPageProps {
  rooms: RoomScene[];
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity?: number, finish?: string) => void;
  onNavigate: (page: PageId) => void;
}

export default function RoomsPage({
  rooms,
  products,
  onSelectProduct,
  onAddToCart,
  onNavigate,
}: RoomsPageProps) {
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const currentRoom = rooms[activeRoomIndex] || rooms[0];

  const handleMouseEnter = (id: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setHoveredHotspotId(id);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredHotspotId(null);
    }, 200);
  };

  // Extended architectural notes for each study
  const architecturalNotes = [
    {
      ceilingHeight: '3.4 meters',
      lightOrientation: 'South-West diffused natural daylight',
      flooring: 'Dinesen solid Douglas fir planks, white lye & soap finish',
      wallPigment: 'Lime-wash chalk pigment (Kalklitir Grå)',
      curatorNote:
        'The Christianshavn study investigates low-slung horizontal proportions against monumental high-ceiling historic timber frames. Sculptural dark walnut anchors the airy perimeter light.',
    },
    {
      ceilingHeight: '3.1 meters',
      lightOrientation: 'North-East morning ambient daylight',
      flooring: 'Chevron-patterned smoked European oak parquet',
      wallPigment: 'Farrow & Ball Pointing No. 2003 (Matte Estate Emulsion)',
      curatorNote:
        'A restrained salon study in Stockholm balancing tactile bouclé upholstery with deep patinated bronze and fluted acoustic tambour woodwork.',
    },
  ];

  const currentNotes = architecturalNotes[activeRoomIndex] || architecturalNotes[0];

  // Find products featured in the current room
  const roomProducts = currentRoom.hotspots
    .map((spot) => products.find((p) => p.id === spot.productId))
    .filter((p): p is Product => p !== undefined);

  return (
    <div className="pt-16 sm:pt-20 pb-20 bg-[#F4F1EA] text-[#1A1A1A] select-none min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Page Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="pt-6 sm:pt-10 pb-8 border-b border-[#D31D21]/30"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-sm sm:text-base font-condensed tracking-[0.2em] text-[#D31D21] uppercase mb-1 font-normal">
                SPATIAL ESSAYS · ARCHITECTURAL COMMISSIONS
              </div>
              <h1
                style={{ fontFamily: "'Anton', sans-serif" }}
                className="text-[#D31D21] text-[15vw] sm:text-[11vw] lg:text-[7.5rem] leading-[0.88] tracking-[-0.01em] uppercase m-0 p-0"
              >
                ROOM STUDIES
              </h1>
            </div>

            <div className="text-sm sm:text-base font-condensed tracking-[0.14em] text-[#D31D21] uppercase text-left md:text-right leading-relaxed font-normal">
              <div>CURATED SCANDINAVIAN INTERIORS</div>
              <div>PHOTOGRAPHED ON LOCATION · 2026 ARCHIVE</div>
              <div className="mt-1 text-[#1A1A1A]/70">EXPLORING {rooms.length} SPATIAL COMMISSIONS</div>
            </div>
          </div>
        </motion.div>

        {/* Room Switcher Tabs */}
        <div className="py-6 border-b border-[#D31D21]/20 flex items-center gap-3 overflow-x-auto scrollbar-none">
          {rooms.map((room, idx) => {
            const isActive = idx === activeRoomIndex;
            return (
              <button
                key={room.id}
                onClick={() => {
                  setActiveRoomIndex(idx);
                  setActiveHotspotId(null);
                  setHoveredHotspotId(null);
                }}
                className={`px-4 sm:px-6 py-2.5 text-sm sm:text-base font-condensed tracking-[0.16em] uppercase transition-all duration-200 whitespace-nowrap cursor-pointer active:scale-95 ${
                  isActive
                    ? 'bg-[#D31D21] text-white font-normal shadow-xs'
                    : 'bg-transparent text-[#D31D21] hover:bg-[#D31D21]/10 border border-[#D31D21]/30 font-normal'
                }`}
              >
                <span>STUDY 0{idx + 1} — {room.title}</span>
              </button>
            );
          })}
        </div>

        {/* Room Study Main Showcase */}
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left/Center Column: The Interactive Room Scene */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="flex items-center justify-between text-sm sm:text-base font-condensed tracking-[0.16em] text-[#D31D21] uppercase mb-2">
              <span className="font-normal">{currentRoom.location}</span>
              <span className="text-[#1A1A1A]/60">{currentRoom.date}</span>
            </div>

            {/* Room Image Canvas with Hotspots */}
            <div className="relative aspect-[16/10] bg-[#E0DDD5] overflow-hidden shadow-xs border border-[#1A1A1A]/10">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentRoom.id}
                  src={currentRoom.image}
                  alt={currentRoom.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Interactive animated hotspots with pill expansion on hover */}
              {currentRoom.hotspots.map((spot) => {
                const isHovered = hoveredHotspotId === spot.id;
                const matchedProduct = products.find((p) => p.id === spot.productId);

                return (
                  <div
                    key={spot.id}
                    style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                    onMouseEnter={() => handleMouseEnter(spot.id)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      onClick={() => matchedProduct && onSelectProduct(matchedProduct)}
                      className={`group relative flex items-center bg-[#F4F1EA] text-[#1A1A1A] border-2 border-[#D31D21] rounded-full shadow-[0_6px_24px_rgba(0,0,0,0.22)] cursor-pointer overflow-hidden whitespace-nowrap h-8 sm:h-9 transition-all duration-[250ms] ease-out select-none active:scale-95 ${
                        isHovered
                          ? 'max-w-[320px] pr-3.5 pl-1 bg-[#F4F1EA]'
                          : 'w-8 sm:w-9 max-w-[36px] p-0'
                      }`}
                      aria-label={`View ${spot.name}`}
                    >
                      {/* Non-hovered pulsing radar ring */}
                      {!isHovered && (
                        <span className="absolute inset-0 rounded-full bg-[#D31D21]/35 animate-ping opacity-75 pointer-events-none" />
                      )}

                      {/* Dot icon with pulse */}
                      <div className="w-7 sm:w-8 h-7 sm:h-8 shrink-0 flex items-center justify-center">
                        <span
                          className={`w-2.5 h-2.5 rounded-full bg-[#D31D21] transition-transform duration-[250ms] ${
                            !isHovered ? 'animate-pulse' : 'scale-110'
                          }`}
                        />
                      </div>

                      {/* Hidden text containing product name + small arrow */}
                      <div
                        className={`flex items-center gap-2 pl-0.5 transition-all duration-[250ms] ease-out overflow-hidden ${
                          isHovered
                            ? 'opacity-100 translate-x-0 max-w-[260px]'
                            : 'opacity-0 -translate-x-2 max-w-0 pointer-events-none'
                        }`}
                      >
                        <span className="text-xs sm:text-sm font-display font-medium text-[#1A1A1A] tracking-normal whitespace-nowrap">
                          {spot.name}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#D31D21] shrink-0" />
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Architectural Dossier */}
            <div className="mt-6 p-6 bg-[#EAE6DD] border border-[#D31D21]/20">
              <div className="text-xs font-condensed tracking-[0.2em] text-[#D31D21] uppercase mb-3 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>ARCHITECTURAL SPECIFICATIONS · STUDY 0{activeRoomIndex + 1}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-sans pb-4 border-b border-[#D31D21]/20">
                <div>
                  <div className="text-[#D31D21] font-condensed tracking-wider uppercase">CEILING HEIGHT</div>
                  <div className="text-[#1A1A1A] mt-0.5">{currentNotes.ceilingHeight}</div>
                </div>
                <div>
                  <div className="text-[#D31D21] font-condensed tracking-wider uppercase">LIGHT ORIENTATION</div>
                  <div className="text-[#1A1A1A] mt-0.5">{currentNotes.lightOrientation}</div>
                </div>
                <div>
                  <div className="text-[#D31D21] font-condensed tracking-wider uppercase">FLOORING SPECIES</div>
                  <div className="text-[#1A1A1A] mt-0.5">{currentNotes.flooring}</div>
                </div>
                <div>
                  <div className="text-[#D31D21] font-condensed tracking-wider uppercase">WALL TREATMENT</div>
                  <div className="text-[#1A1A1A] mt-0.5">{currentNotes.wallPigment}</div>
                </div>
              </div>
              <p className="mt-4 text-xs sm:text-sm font-serif italic text-[#1A1A1A]/85 leading-relaxed">
                "{currentNotes.curatorNote}"
              </p>
            </div>
          </div>

          {/* Right Column: Objects In This Study with hover card effects */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="text-xs sm:text-sm font-condensed tracking-[0.16em] text-[#D31D21] uppercase mb-4 pb-2 border-b border-[#D31D21]/30 flex items-center justify-between font-normal">
              <span>OBJECTS IN THIS STUDY</span>
              <span>({roomProducts.length} PIECES)</span>
            </div>

            <div className="space-y-4">
              {roomProducts.map((product) => (
                <div
                  key={product.id}
                  className="p-3 bg-[#F4F1EA] border border-[#D31D21]/25 flex items-start gap-3 group hover:border-[#D31D21] hover:scale-[1.01] hover:shadow-sm transition-all duration-200"
                >
                  <div
                    onClick={() => onSelectProduct(product)}
                    className="w-20 h-20 bg-[#E0DDD5] overflow-hidden shrink-0 cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h4
                        onClick={() => onSelectProduct(product)}
                        className="text-sm font-serif font-medium text-[#1A1A1A] hover:text-[#D31D21] cursor-pointer truncate"
                      >
                        {product.name}
                      </h4>
                      <span className="text-xs font-condensed tracking-wider text-[#D31D21] shrink-0 tabular-nums">
                        ${product.price.toLocaleString()}
                      </span>
                    </div>

                    <div className="text-[11px] font-condensed tracking-wider text-[#1A1A1A]/70 uppercase mt-0.5 truncate">
                      {product.specs}
                    </div>

                    <div className="mt-2.5 flex items-center gap-3 text-xs font-condensed tracking-wider text-[#D31D21] uppercase">
                      <button
                        onClick={() => onSelectProduct(product)}
                        className="hover:text-[#1A1A1A] transition-colors cursor-pointer flex items-center gap-1 active:scale-95"
                      >
                        <Eye className="w-3 h-3" />
                        <span>INSPECT</span>
                      </button>
                      <span>·</span>
                      <button
                        onClick={() => onAddToCart(product)}
                        className="hover:text-[#1A1A1A] transition-colors cursor-pointer flex items-center gap-1 active:scale-95"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>BAG +</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Interior Consultation Banner */}
            <div className="mt-8 p-6 bg-[#D31D21] text-white shadow-xs">
              <div className="text-xs font-condensed tracking-[0.2em] uppercase text-white/80 mb-2">
                BESPOKE SPATIAL ADVICE
              </div>
              <h3 className="text-xl font-serif italic mb-2">
                Commission a Finind Interior Study
              </h3>
              <p className="text-xs text-white/90 font-sans leading-relaxed mb-4">
                Our architectural team assists private clients and studios with furniture schedules, scale elevation drawings, and bespoke wood finishes.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="w-full py-2.5 bg-white text-[#D31D21] font-condensed tracking-[0.16em] uppercase hover:bg-[#F4F1EA] transition-colors cursor-pointer text-xs active:scale-98"
              >
                [ BOOK CONSULTATION ]
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
