import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

interface CategoryIndexProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

interface CategoryItem {
  id: string;
  index: string;
  label: string;
  count: number;
  featuredTitle: string;
  featuredSubtitle: string;
  priceStarting: string;
  image: string;
  alt: string;
}

const CATEGORY_ITEMS: CategoryItem[] = [
  {
    id: 'all',
    index: '01',
    label: 'All products',
    count: 14,
    featuredTitle: 'Finind Studio Archive',
    featuredSubtitle: 'Complete Collection · Solid Oak, Ash & Bespoke Finishes',
    priceStarting: '$499',
    image: '/src/assets/images/lifestyle_living_room_1793006125424.jpg',
    alt: 'Finind Studio Living Room Collection',
  },
  {
    id: 'sofas',
    index: '02',
    label: 'Sofas',
    count: 3,
    featuredTitle: 'Modular Living Sofa',
    featuredSubtitle: 'Sectional Lounge · High Resilience Foam & Natural Linen',
    priceStarting: '$2,499',
    image: '/src/assets/images/sofa_modular_beige_1793027555790.jpg',
    alt: 'Modular Living Sofa in Natural Beige Linen',
  },
  {
    id: 'chairs',
    index: '03',
    label: 'Chairs',
    count: 4,
    featuredTitle: 'Elara Bouclé Armchair',
    featuredSubtitle: 'Sculptural Tub Silhouette · FSC Solid Oak Base',
    priceStarting: '$899',
    image: '/src/assets/images/chair_boucle_tub_armchair_1793036387141.jpg',
    alt: 'Elara Bouclé Tub Armchair',
  },
  {
    id: 'tables',
    index: '04',
    label: 'Tables',
    count: 3,
    featuredTitle: 'Nord Oval Dining Suite',
    featuredSubtitle: 'Solid Natural Ash · Chamfered Edge Architecture',
    priceStarting: '$1,850',
    image: '/src/assets/images/hero_dining_table_1793006123238.jpg',
    alt: 'Nord Oval Dining Suite in Natural Ash',
  },
  {
    id: 'storage',
    index: '05',
    label: 'Storage',
    count: 2,
    featuredTitle: 'Vega Slatted Credenza',
    featuredSubtitle: 'Tambour Fluted Doors · Solid Smoked Oak & Brass Stems',
    priceStarting: '$2,199',
    image: '/src/assets/images/sideboard_wood_credenza_1793006125267.jpg',
    alt: 'Vega Slatted Credenza in Smoked Oak',
  },
  {
    id: 'beds',
    index: '06',
    label: 'Beds',
    count: 2,
    featuredTitle: 'Freya Platform Bed',
    featuredSubtitle: 'Low-Profile Scandinavian Frame · Solid Danish Oak',
    priceStarting: '$2,350',
    image: '/src/assets/images/bed_scandinavian_oak_1793037055520.jpg',
    alt: 'Freya Platform Bed in Scandinavian Oak',
  },
  {
    id: 'bedsides',
    index: '07',
    label: 'Bedsides',
    count: 2,
    featuredTitle: 'Sora Floating Nightstand',
    featuredSubtitle: 'Wall-Mounted Minimalist Drawer · Cable Channel Routing',
    priceStarting: '$499',
    image: '/src/assets/images/bedside_floating_nightstand_1793037056711.jpg',
    alt: 'Sora Floating Nightstand in Natural Ash',
  },
  {
    id: 'lighting',
    index: '08',
    label: 'Lighting',
    count: 3,
    featuredTitle: 'Mantis Pleated Pendant',
    featuredSubtitle: 'Hand-Pleated Linen · Spun Brass Hardware & Warm Diffuser',
    priceStarting: '$380',
    image: '/src/assets/images/lighting_sculptural_lamp_1793037057066.jpg',
    alt: 'Mantis Pleated Brass and Linen Pendant Lamp',
  },
  {
    id: 'mirrors',
    index: '09',
    label: 'Mirrors',
    count: 2,
    featuredTitle: 'Kura Architectural Pill Mirror',
    featuredSubtitle: 'Steam-Bent White Oak Frame · Distortion-Free Glass',
    priceStarting: '$520',
    image: '/src/assets/images/mirror_architectural_wood_1793037057093.jpg',
    alt: 'Kura Architectural Pill Mirror in Natural Oak',
  },
];

export default function CategoryIndex({
  selectedCategory,
  onSelectCategory,
}: CategoryIndexProps) {
  // Track currently hovered item (null when mouse leaves the list)
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Active category displayed in the dynamic preview:
  // If an item is hovered, reveal that item; otherwise reveal the selected or default item
  const activeItem =
    CATEGORY_ITEMS.find((c) => c.id === (hoveredId || selectedCategory)) ||
    CATEGORY_ITEMS[0];

  const isAnyHovered = hoveredId !== null;

  return (
    <section
      id="categories"
      className="relative bg-[#F4F1EA] py-14 sm:py-20 lg:py-24 border-t-2 border-[#D31D21] scroll-mt-20 select-none"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="pb-8 sm:pb-12 border-b border-[#1A1A1A]/10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4"
        >
          <div>
            <span className="text-xs sm:text-sm font-condensed tracking-[0.25em] font-semibold text-[#D31D21] uppercase block mb-1">
              (02) — ARCHIVE DIRECTORY
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-[#1A1A1A] tracking-tight">
              Curated by Archetype
            </h2>
          </div>

          <div className="max-w-md text-sm sm:text-base font-sans text-[#1A1A1A]/70 leading-relaxed sm:text-right">
            Nine distinct categories, and that’s the entire studio. If it isn't on this list, we don't manufacture it.
          </div>
        </motion.div>

        {/* Section 3: Interactive Vertical Category Menu ('All products') with Dynamic Image Reveal to the Right */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column: Vertical Category List */}
          <div
            className="lg:col-span-6 xl:col-span-6 flex flex-col"
            onMouseLeave={() => setHoveredId(null)}
          >
            {CATEGORY_ITEMS.map((item) => {
              const isHovered = hoveredId === item.id;
              const isSelected = selectedCategory === item.id && !isAnyHovered;

              // Color logic:
              // By default, text should be black or dark grey.
              // When user hovers over a specific category, change text color of that specific hovered item to red.
              // Un-hovered list items should slightly reduce in opacity to draw focus to the active item.
              let textClasses = 'text-[#1A1A1A]';
              let opacityClasses = 'opacity-100';

              if (isHovered) {
                textClasses = 'text-[#D31D21]';
                opacityClasses = 'opacity-100';
              } else if (isAnyHovered) {
                // Dim un-hovered list items to draw focus to the active item
                opacityClasses = 'opacity-35';
                textClasses = 'text-[#1A1A1A]';
              } else if (isSelected) {
                // If nothing hovered, highlight selected category subtly
                textClasses = 'text-[#D31D21]';
                opacityClasses = 'opacity-100';
              }

              return (
                <button
                  key={item.id}
                  onClick={() => onSelectCategory(item.id)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  className={`group relative text-left py-3.5 sm:py-4.5 border-b border-[#1A1A1A]/10 transition-all duration-200 cursor-pointer flex items-center justify-between ${opacityClasses}`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    {/* Index Number */}
                    <span
                      className={`text-xs sm:text-sm font-condensed tracking-widest font-mono transition-colors duration-200 ${
                        isHovered || isSelected ? 'text-[#D31D21]' : 'text-[#1A1A1A]/40'
                      }`}
                    >
                      {item.index}
                    </span>

                    {/* Category Label */}
                    <span
                      className={`text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-serif font-light tracking-tight transition-colors duration-200 ${textClasses}`}
                    >
                      {item.label}
                    </span>
                  </div>

                  {/* Right side item badge & indicator */}
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs sm:text-sm font-condensed tracking-wider transition-colors duration-200 ${
                        isHovered || isSelected ? 'text-[#D31D21]' : 'text-[#1A1A1A]/50'
                      }`}
                    >
                      [{String(item.count).padStart(2, '0')}]
                    </span>

                    <ArrowUpRight
                      className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 ${
                        isHovered
                          ? 'opacity-100 translate-x-0.5 -translate-y-0.5 text-[#D31D21]'
                          : 'opacity-0 text-[#1A1A1A]/30'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamically revealed corresponding product image */}
          {/* Animated with quick fade-in (opacity 0 to 1) and very slight slide-in effect (translateY from 10px to 0) */}
          <div className="lg:col-span-6 xl:col-span-6 lg:sticky lg:top-24 mt-4 lg:mt-0">
            <div className="bg-[#EBE7DF] border border-[#1A1A1A]/10 p-4 sm:p-6 lg:p-7 shadow-[0_12px_36px_rgba(0,0,0,0.06)] relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col"
                >
                  {/* Category Preview Image */}
                  <div className="w-full aspect-[4/3] sm:aspect-[16/10] bg-[#DFD9CE] overflow-hidden relative">
                    <img
                      src={activeItem.image}
                      alt={activeItem.alt}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    
                    {/* Live Indicator Pill in Corner */}
                    <div className="absolute top-3 right-3 bg-[#1A1A1A]/85 backdrop-blur-sm text-white px-2.5 py-1 text-[11px] font-condensed tracking-widest uppercase">
                      CATALOGUE / {activeItem.index}
                    </div>
                  </div>

                  {/* Category Details & Direct Action */}
                  <div className="mt-5 sm:mt-6 pt-4 border-t border-[#1A1A1A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-condensed tracking-[0.2em] uppercase font-semibold text-[#D31D21]">
                        {activeItem.label} · From {activeItem.priceStarting}
                      </div>
                      <h3 className="text-lg sm:text-xl font-serif text-[#1A1A1A] font-normal mt-0.5">
                        {activeItem.featuredTitle}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#1A1A1A]/70 mt-1 line-clamp-1">
                        {activeItem.featuredSubtitle}
                      </p>
                    </div>

                    <button
                      onClick={() => onSelectCategory(activeItem.id)}
                      className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#D31D21] hover:bg-[#1A1A1A] text-white text-xs sm:text-sm font-condensed tracking-[0.16em] uppercase transition-colors duration-200 cursor-pointer"
                    >
                      <span>Explore {activeItem.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
