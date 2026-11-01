import { motion } from 'motion/react';
import type { Variants } from 'motion/react';
import { Product } from '../types';

interface HeroProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onExploreClick: () => void;
  isRevealed?: boolean;
}

export default function Hero({
  products,
  onSelectProduct,
  onExploreClick,
  isRevealed = true,
}: HeroProps) {
  const diningChair = products.find((p) => p.id === 'torp-dining-chair') || products[4];
  const crimsonSofa = products.find((p) => p.id === 'marlow-two-seater') || products[2];
  const sideboard = products.find((p) => p.id === 'vega-sideboard') || products[3];
  const table = products.find((p) => p.id === 'nord-oval-dining-table') || products[5];
  const modularSofa = products.find((p) => p.id === 'marlow-two-seater') || products[2];

  // Motion variants for staggered headline slide-up reveal inside overflow:hidden container
  const headlineRevealVariants: Variants = {
    hidden: { y: '100%' },
    visible: (custom: number) => ({
      y: '0%',
      transition: {
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.05 + custom * 0.15,
      },
    }),
  };

  // Motion variants for smaller floating product images: fade in + gently slide up from below
  const floatingImageVariants: Variants = {
    hidden: { opacity: 0, y: 35 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.85,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.28 + custom * 0.12,
      },
    }),
  };

  // Secondary elements fade up
  const subtleFadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.42 + custom * 0.12,
      },
    }),
  };

  const animState = isRevealed ? 'visible' : 'hidden';

  return (
    <section className="relative pt-16 sm:pt-20 pb-10 sm:pb-14 lg:pb-16 bg-[#F4F1EA] overflow-hidden select-none">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* =========================================================================
            DEVICE 1: MOBILE (< 768px / < md)
           ========================================================================= */}
        <div className="block md:hidden">
          {/* Row 1: TIMELESS - inside overflow:hidden container */}
          <div className="overflow-hidden">
            <motion.h1
              custom={0}
              initial="hidden"
              animate={animState}
              variants={headlineRevealVariants}
              style={{ fontFamily: "'Anton', sans-serif" }}
              className="text-[#D31D21] text-[20vw] xs:text-[18vw] leading-[0.88] tracking-[-0.01em] uppercase whitespace-nowrap m-0 p-0 select-none text-left block"
            >
              TIMELESS
            </motion.h1>
          </div>

          {/* Row 2: FURNITURE / - inside overflow:hidden container */}
          <div className="overflow-hidden mt-0.5">
            <motion.h2
              custom={1}
              initial="hidden"
              animate={animState}
              variants={headlineRevealVariants}
              style={{ fontFamily: "'Anton', sans-serif" }}
              className="text-[#D31D21] text-[20vw] xs:text-[18vw] leading-[0.88] tracking-[-0.01em] uppercase whitespace-nowrap m-0 p-0 select-none text-left block"
            >
              FURNITURE /
            </motion.h2>
          </div>

          {/* Row 3: Welcome note on left, Explore button on right */}
          <motion.div
            custom={0}
            initial="hidden"
            animate={animState}
            variants={subtleFadeUpVariants}
            className="flex items-end justify-between gap-3 mt-3 mb-4"
          >
            <div className="text-xs xs:text-sm font-condensed font-normal text-[#D31D21] tracking-[0.14em] uppercase leading-tight text-left">
              <div>WELCOME TO FININD</div>
              <div>— TIMELESS DESIGN,</div>
              <div>MADE TO LAST.</div>
            </div>

            <button
              onClick={onExploreClick}
              className="text-xs xs:text-sm font-condensed font-normal tracking-[0.14em] text-[#D31D21] hover:text-[#1A1A1A] transition-colors uppercase whitespace-nowrap pb-0.5 cursor-pointer hover:tracking-[0.18em] duration-300"
            >
              [ EXPLORE COLLECTION ]
            </button>
          </motion.div>

          {/* Row 4: Full-width Modular Sofa photo */}
          <motion.div
            custom={1}
            initial="hidden"
            animate={animState}
            variants={floatingImageVariants}
            onClick={() => onSelectProduct(modularSofa)}
            className="group cursor-pointer aspect-[16/10] w-full bg-[#E0DDD5] overflow-hidden shadow-xs"
          >
            <img
              src="/src/assets/images/sofa_modular_beige_1793027555790.jpg"
              alt="Modular Sofa"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          </motion.div>

          {/* Row 5: Modular Sofa specs and price */}
          <div className="flex items-center justify-between text-sm xs:text-base font-condensed font-normal tracking-[0.14em] text-[#D31D21] uppercase mt-2 mb-6">
            <span className="font-normal">MODULAR SOFA 98"W X 38"D</span>
            <span className="font-normal tracking-wider">$2999.99</span>
          </div>

          {/* Row 6: NEW ARRIVALS + 01 with 2 photos */}
          <motion.div
            custom={2}
            initial="hidden"
            animate={animState}
            variants={subtleFadeUpVariants}
            className="mt-2"
          >
            <div className="flex items-center justify-between text-sm xs:text-base font-condensed font-normal tracking-[0.14em] text-[#D31D21] uppercase mb-2">
              <span className="font-normal">NEW ARRIVALS</span>
              <span className="font-normal">01</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div
                onClick={() => onSelectProduct(sideboard)}
                className="group cursor-pointer aspect-[4/3] bg-[#E0DDD5] overflow-hidden shadow-xs"
              >
                <img
                  src="/src/assets/images/sideboard_wood_credenza_1793006125267.jpg"
                  alt="Vega Sideboard"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              <div
                onClick={() => onSelectProduct(table)}
                className="group cursor-pointer aspect-[4/3] bg-[#E0DDD5] overflow-hidden shadow-xs"
              >
                <img
                  src="/src/assets/images/hero_dining_table_1793006123238.jpg"
                  alt="Nord Oval Dining Suite"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>
          </motion.div>
        </div>


        {/* =========================================================================
            DEVICE 2: TABLET (768px - 1023px / md:block lg:hidden)
           ========================================================================= */}
        <div className="hidden md:block lg:hidden">
          {/* Row 1: TIMELESS + Red curvy chaise thumbnail */}
          <div className="flex items-start justify-between gap-4 pt-1">
            {/* Main headline 'TIMELESS' with overflow: hidden wrapper */}
            <div className="overflow-hidden">
              <motion.h1
                custom={0}
                initial="hidden"
                animate={animState}
                variants={headlineRevealVariants}
                style={{ fontFamily: "'Anton', sans-serif" }}
                className="text-[#D31D21] text-[12.5vw] leading-[0.88] tracking-[-0.01em] uppercase whitespace-nowrap m-0 p-0 select-none text-left block"
              >
                TIMELESS
              </motion.h1>
            </div>

            {/* Smaller floating product image: Sofa/curvy armchair on the right */}
            <motion.div
              custom={1}
              initial="hidden"
              animate={animState}
              variants={floatingImageVariants}
              onClick={() => onSelectProduct(crimsonSofa)}
              className="group cursor-pointer flex items-center gap-3 shrink-0 hover:opacity-90 transition-opacity self-start mt-1"
            >
              <div className="text-sm font-condensed tracking-[0.14em] text-[#D31D21] uppercase text-left leading-tight font-normal">
                <div>COLLECTION</div>
                <div>2026</div>
                <div className="mt-2 text-[#D31D21]/90">01 - II</div>
              </div>
              <div className="w-24 h-18 bg-[#E0DDD5] overflow-hidden shadow-xs">
                <img
                  src="/src/assets/images/chair_red_curvy_chaise_1793032032304.jpg"
                  alt="Collection 2026 - Red Curvy Armchair"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </motion.div>
          </div>

          {/* Row 2: Dining chair thumbnail & specs + FURNITURE / */}
          <div className="flex items-end gap-5 mt-2">
            {/* Smaller floating product image: Dining chair on the left */}
            <motion.div
              custom={0}
              initial="hidden"
              animate={animState}
              variants={floatingImageVariants}
              onClick={() => onSelectProduct(diningChair)}
              className="group cursor-pointer flex flex-col items-start shrink-0 pb-1"
            >
              <div className="w-16 h-16 bg-[#E8E4DA] overflow-hidden shadow-xs shrink-0 mb-1.5">
                <img
                  src="/src/assets/images/chair_black_dining_1793027555543.jpg"
                  alt="Dining Chair"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="text-xs font-condensed tracking-[0.12em] text-[#D31D21] uppercase leading-tight">
                <div className="font-normal">DINING CHAIR</div>
                <div className="text-[11px] text-[#D31D21]/90">32"W X 34"H</div>
                <div className="mt-1 font-normal text-sm">$499.99</div>
              </div>
            </motion.div>

            {/* Main headline 'FURNITURE /' with overflow: hidden wrapper */}
            <div className="overflow-hidden">
              <motion.h2
                custom={1}
                initial="hidden"
                animate={animState}
                variants={headlineRevealVariants}
                style={{ fontFamily: "'Anton', sans-serif" }}
                className="text-[#D31D21] text-[12.5vw] leading-[0.88] tracking-[-0.01em] uppercase whitespace-nowrap m-0 p-0 select-none text-left block"
              >
                FURNITURE /
              </motion.h2>
            </div>
          </div>

          {/* Row 3: Meta bar spanning full width */}
          <motion.div
            custom={1}
            initial="hidden"
            animate={animState}
            variants={subtleFadeUpVariants}
            className="flex items-center justify-between text-sm font-condensed font-normal tracking-[0.14em] text-[#D31D21] uppercase mt-6 mb-2"
          >
            <div>MODULAR SOFA 98"W X 38"D</div>
            <div>$2999.99</div>
            <button
              onClick={onExploreClick}
              className="hover:text-[#1A1A1A] transition-colors uppercase cursor-pointer hover:tracking-[0.18em] duration-300"
            >
              [ EXPLORE COLLECTION ]
            </button>
          </motion.div>

          {/* Row 4: Full-width Modular Sofa photo */}
          <motion.div
            custom={2}
            initial="hidden"
            animate={animState}
            variants={floatingImageVariants}
            onClick={() => onSelectProduct(modularSofa)}
            className="group cursor-pointer aspect-[16/9] w-full bg-[#E0DDD5] overflow-hidden shadow-xs"
          >
            <img
              src="/src/assets/images/sofa_modular_beige_1793027555790.jpg"
              alt="Modular Sofa"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          </motion.div>

          {/* Row 5: 3 columns below sofa */}
          <motion.div
            custom={2}
            initial="hidden"
            animate={animState}
            variants={subtleFadeUpVariants}
            className="grid grid-cols-12 gap-5 items-center mt-6"
          >
            <div className="col-span-4 flex flex-col">
              <div className="text-sm font-condensed tracking-[0.14em] text-[#D31D21] uppercase mb-1.5 font-normal">
                NEW ARRIVALS
              </div>
              <div
                onClick={() => onSelectProduct(sideboard)}
                className="group cursor-pointer aspect-[4/3] bg-[#E0DDD5] overflow-hidden shadow-xs"
              >
                <img
                  src="/src/assets/images/sideboard_wood_credenza_1793006125267.jpg"
                  alt="Vega Sideboard"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>

            <div className="col-span-4 px-2 text-center text-sm md:text-base font-condensed font-normal text-[#D31D21] tracking-[0.14em] uppercase leading-relaxed">
              <div>WELCOME TO FININD — TIMELESS</div>
              <div>DESIGN, MADE TO LAST.</div>
            </div>

            <div className="col-span-4 flex flex-col">
              <div className="text-sm font-condensed tracking-[0.14em] text-[#D31D21] uppercase mb-1.5 font-normal text-right">
                01
              </div>
              <div
                onClick={() => onSelectProduct(table)}
                className="group cursor-pointer aspect-[4/3] bg-[#E0DDD5] overflow-hidden shadow-xs"
              >
                <img
                  src="/src/assets/images/hero_dining_table_1793006123238.jpg"
                  alt="Nord Oval Dining Suite"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>
          </motion.div>
        </div>


        {/* =========================================================================
            DEVICE 3: LAPTOP / DESKTOP (>= 1024px / lg:block)
           ========================================================================= */}
        <div className="hidden lg:block">
          {/* Row 1: TIMELESS + COLLECTION 2026 */}
          <div className="flex items-start justify-between gap-6 pt-2">
            {/* Main headline 'TIMELESS' with overflow: hidden wrapper */}
            <div className="overflow-hidden">
              <motion.h1
                custom={0}
                initial="hidden"
                animate={animState}
                variants={headlineRevealVariants}
                style={{ fontFamily: "'Anton', sans-serif" }}
                className="text-[#D31D21] text-[6.8rem] xl:text-[7.8rem] leading-[0.88] tracking-[-0.01em] uppercase whitespace-nowrap m-0 p-0 select-none text-left block"
              >
                TIMELESS
              </motion.h1>
            </div>

            {/* Smaller floating product image: Sofa/armchair on the right */}
            <motion.div
              custom={1}
              initial="hidden"
              animate={animState}
              variants={floatingImageVariants}
              onClick={() => onSelectProduct(crimsonSofa)}
              className="group cursor-pointer flex items-center gap-3.5 shrink-0 hover:opacity-90 transition-opacity self-start mt-2"
            >
              <div className="text-base font-condensed tracking-[0.14em] text-[#D31D21] uppercase text-left leading-tight font-normal">
                <div>COLLECTION</div>
                <div>2026</div>
                <div className="mt-3 text-[#D31D21]/90">01 - II</div>
              </div>
              <div className="w-28 xl:w-32 h-20 xl:h-22 bg-[#E0DDD5] overflow-hidden shadow-xs">
                <img
                  src="/src/assets/images/chair_red_curvy_chaise_1793032032304.jpg"
                  alt="Collection 2026 - Red Curvy Armchair"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </motion.div>
          </div>

          {/* Row 2: Dining chair specs + thumb + FURNITURE / + [ EXPLORE COLLECTION ] */}
          <div className="flex items-end justify-between gap-6 mt-4">
            {/* Smaller floating product image: Dining chair on the left */}
            <motion.div
              custom={0}
              initial="hidden"
              animate={animState}
              variants={floatingImageVariants}
              onClick={() => onSelectProduct(diningChair)}
              className="group cursor-pointer flex items-end gap-3.5 shrink-0 pb-1"
            >
              <div className="text-base font-condensed tracking-[0.12em] text-[#D31D21] uppercase leading-tight shrink-0 font-normal">
                <div>DINING CHAIR</div>
                <div className="text-sm text-[#D31D21]/90">32"W X 34"H</div>
                <div className="mt-2.5 font-normal text-base">$499.99</div>
              </div>

              <div className="w-18 h-18 xl:w-20 xl:h-20 bg-[#E8E4DA] overflow-hidden shadow-xs shrink-0">
                <img
                  src="/src/assets/images/chair_black_dining_1793027555543.jpg"
                  alt="Dining Chair"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </motion.div>

            {/* Main headline 'FURNITURE /' with overflow: hidden wrapper */}
            <div className="overflow-hidden">
              <motion.h2
                custom={1}
                initial="hidden"
                animate={animState}
                variants={headlineRevealVariants}
                style={{ fontFamily: "'Anton', sans-serif" }}
                className="text-[#D31D21] text-[6.8rem] xl:text-[7.8rem] leading-[0.88] tracking-[-0.01em] uppercase whitespace-nowrap m-0 p-0 shrink-0 select-none block"
              >
                FURNITURE /
              </motion.h2>
            </div>

            <motion.div
              custom={1}
              initial="hidden"
              animate={animState}
              variants={subtleFadeUpVariants}
              className="shrink-0 pb-2"
            >
              <button
                onClick={onExploreClick}
                className="text-base xl:text-lg font-normal font-condensed tracking-[0.16em] text-[#D31D21] hover:text-[#1A1A1A] transition-colors uppercase cursor-pointer whitespace-nowrap hover:tracking-[0.2em] duration-300"
              >
                [ EXPLORE COLLECTION ]
              </button>
            </motion.div>
          </div>

          {/* Row 3: Bottom Area (Welcome Note + Modular Sofa + New Arrivals) */}
          <motion.div
            custom={2}
            initial="hidden"
            animate={animState}
            variants={subtleFadeUpVariants}
            className="grid grid-cols-12 gap-8 items-end mt-14 pt-2"
          >
            <div className="col-span-3 text-base xl:text-lg font-condensed font-normal text-[#D31D21] tracking-[0.14em] uppercase leading-snug pb-1">
              <div>WELCOME TO FININD</div>
              <div>— TIMELESS DESIGN,</div>
              <div>MADE TO LAST.</div>
            </div>

            <div className="col-span-5 flex flex-col w-full">
              <div className="flex items-center gap-3 text-base font-condensed tracking-[0.14em] text-[#D31D21] uppercase mb-1.5 font-normal">
                <span className="font-normal">MODULAR SOFA</span>
                <span>98"W X 38"D</span>
              </div>

              <div
                onClick={() => onSelectProduct(modularSofa)}
                className="group cursor-pointer aspect-[16/9] w-full bg-[#E0DDD5] overflow-hidden shadow-xs"
              >
                <img
                  src="/src/assets/images/sofa_modular_beige_1793027555790.jpg"
                  alt="Modular Sofa"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              <div className="mt-1.5 text-base font-condensed font-normal text-[#D31D21] tracking-wider">
                $2999.99
              </div>
            </div>

            <div className="col-span-4 flex flex-col w-full">
              <div className="flex items-center justify-between text-base font-condensed tracking-[0.14em] text-[#D31D21] uppercase mb-1.5 font-normal">
                <span className="font-normal">NEW ARRIVALS</span>
                <span>01</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div
                  onClick={() => onSelectProduct(sideboard)}
                  className="group cursor-pointer aspect-[4/3] bg-[#E0DDD5] overflow-hidden shadow-xs"
                >
                  <img
                    src="/src/assets/images/sideboard_wood_credenza_1793006125267.jpg"
                    alt="Vega Sideboard"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <div
                  onClick={() => onSelectProduct(table)}
                  className="group cursor-pointer aspect-[4/3] bg-[#E0DDD5] overflow-hidden shadow-xs"
                >
                  <img
                    src="/src/assets/images/hero_dining_table_1793006123238.jpg"
                    alt="Nord Oval Dining Suite"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
