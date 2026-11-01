import { motion } from 'motion/react';

export default function MaterialsSection() {
  const materials = [
    {
      index: '01',
      title: 'FSC-Certified Nordic Timber',
      origin: 'Jutland & Småland Forests',
      description:
        'We work exclusively with slow-grown European white oak and ash harvested from responsibly managed regional forests. Tight annual rings yield superior structural stability and grain character.',
      spec: '100% Solid Heartwood · Zero Particle Board',
    },
    {
      index: '02',
      title: 'Tactile Wool & Bouclé',
      origin: 'Ebeltoft & Biella Mills',
      description:
        'Upholstery sourced from heritage Danish and Italian weavers. We use virgin wool, recycled linen blends, and heavy bouclé that resist wear while softening gracefully across decades.',
      spec: '100,000+ Martindale Rubs · OEKO-TEX Standard',
    },
    {
      index: '03',
      title: 'Lifetime Repair Pledge',
      origin: 'Finind Workshop, 5108 W Adams Blvd, Los Angeles',
      description:
        'Every joint in a Finind piece is mechanical and demountable. If a cushion wears or a leg incurs damage after twenty years, we provide replacement components and service kits rather than replacement furniture.',
      spec: 'Demountable Joinery · Archival Parts Catalog',
    },
  ];

  return (
    <section id="materials" className="py-12 sm:py-16 lg:py-20 bg-[#F4F1EA] border-t border-[#1A1A1A]/10 scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 sm:pb-8 border-b border-[#1A1A1A]/10"
        >
          <div>
            <h2 className="text-3xl sm:text-5xl font-display font-medium text-[#1A1A1A] tracking-tight">
              Materials that age with dignity
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#1A1A1A]/70 font-normal leading-relaxed md:text-right">
            We do not apply polyurethane plastic lacquers that peel or crack. We finish raw timber with breathable organic plant waxes and cold-pressed linseed oils.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
          {materials.map((mat, idx) => (
            <motion.div
              key={mat.index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group p-6 sm:p-8 bg-[#F4F1EA] border border-[#1A1A1A]/10 hover:border-[#1A1A1A]/35 hover:scale-[1.01] hover:shadow-[0_12px_28px_rgba(0,0,0,0.04)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="text-sm sm:text-base font-condensed text-[#1A1A1A]/70 font-semibold tracking-widest uppercase mb-3">
                  <span>{mat.origin}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-semibold text-[#1A1A1A] mb-3">
                  {mat.title}
                </h3>
                <p className="text-sm sm:text-base text-[#1A1A1A]/75 font-light leading-relaxed">
                  {mat.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#1A1A1A]/10 text-sm sm:text-base font-condensed tracking-wider text-[#1A1A1A]/75 font-medium uppercase">
                {mat.spec}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
