import { motion } from 'motion/react';

interface MarqueeBannerProps {
  onChairClick?: () => void;
}

export default function MarqueeBanner({ onChairClick }: MarqueeBannerProps) {
  const marqueeItems = [
    'CUSTOM FURNITURE MANUFACTURING',
    'DESIGNED FOR CONSIDERED LIVING',
    'HANDCRAFTED IN LOS ANGELES',
    'ARCHITECTURAL SILHOUETTES',
    'BESPOKE RESIDENTIAL & COMMERCIAL',
    'REPAIRABLE BY DESIGN',
    'MADE IN LOS ANGELES',
  ];

  return (
    <section className="bg-[#D31D21] text-white overflow-hidden select-none">
      {/* Container: Single continuous manifesto paragraph, middle aligned */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 md:py-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-white text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.5rem] font-serif font-light leading-[1.25] sm:leading-[1.22] md:leading-[1.18] tracking-[-0.015em] max-w-5xl lg:max-w-6xl mx-auto text-center"
        >
          <span className="italic font-normal">(Finind)</span> is made for{' '}
          <span className="italic underline decoration-white/70 decoration-1 underline-offset-4">
            considered living
          </span>
          , for beautiful{' '}
          <span
            onClick={onChairClick}
            className="inline-flex items-center align-middle mx-1.5 cursor-pointer hover:scale-110 active:scale-95 transition-transform duration-300 group"
            title="Finind Armchair"
          >
            <img
              src="/src/assets/images/chair_teal_armchair_1793027554931.jpg"
              alt="Teal Armchair"
              className="w-10 h-10 sm:w-14 sm:h-14 md:w-18 md:h-18 lg:w-20 lg:h-20 object-contain mix-blend-multiply drop-shadow-md group-hover:rotate-3 transition-transform duration-300"
            />
          </span>{' '}
          spaces, made to last — furniture that belongs{' '}
          <span
            onClick={onChairClick}
            className="inline-flex items-center align-middle mx-1.5 cursor-pointer hover:scale-110 active:scale-95 transition-transform duration-300 group"
            title="Cognac Leather Chair"
          >
            <img
              src="/src/assets/images/chair_cognac_leather_1793027554900.jpg"
              alt="Cognac Leather Chair"
              className="w-10 h-10 sm:w-14 sm:h-14 md:w-18 md:h-18 lg:w-20 lg:h-20 object-contain mix-blend-multiply drop-shadow-md group-hover:-rotate-3 transition-transform duration-300"
            />
          </span>{' '}
          in your everyday, and stays with you for years to come.
        </motion.p>
      </div>

      {/* Scrolling Marquee Strip directly attached to red container */}
      <div className="border-t border-white/20 py-3 sm:py-3.5 overflow-hidden relative bg-[#b8181b]">
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((text, idx) => (
            <div
              key={idx}
              className="flex items-center mx-4 sm:mx-6 text-sm sm:text-base font-condensed tracking-[0.2em] uppercase font-medium text-white/95 hover:text-white transition-colors"
            >
              <span>{text}</span>
              <span className="ml-8 text-white/50">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
