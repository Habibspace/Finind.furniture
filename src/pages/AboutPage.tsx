import { PageId } from '../types';
import { ArrowRight, ShieldCheck, TreePine, Wrench, RefreshCw } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const principles = [
    {
      num: '01',
      title: 'HONEST JOINERY',
      icon: Wrench,
      description:
        'We eschew structural adhesives and hidden plastic dowels in favor of traditional mortise-and-tenon, exposed butterfly keys, and finger joints that can breathe with seasonal humidity changes.',
    },
    {
      num: '02',
      title: 'SLOW NORDIC TIMBER',
      icon: TreePine,
      description:
        'All timber is sourced exclusively from certified Danish and Swedish managed forests where trees mature for at least 90 to 120 years before selective harvesting, replanted at a strict 3:1 ratio.',
    },
    {
      num: '03',
      title: 'PERPETUAL REPAIR',
      icon: RefreshCw,
      description:
        'Our designs are modular by conviction. Every textile sleeve, webbing strap, and foam core can be detached, serviced, or renewed decades down the road without discarding the frame.',
    },
    {
      num: '04',
      title: '10-YEAR STRUCTURAL PROMISE',
      icon: ShieldCheck,
      description:
        'Every Finind Design piece bears a stamped serial brass plate and carries a full ten-year warranty covering frame jointure, spring integrity, and solid wood stability under normal household conditions.',
    },
  ];

  const makers = [
    {
      name: 'Lukas Bendix',
      role: 'Master Cabinetmaker & Wood Director',
      bio: 'Directing the joinery at our Los Angeles workshop, Lukas specializes in compound curves, chamfered edge profiles, and precision custom architectural cabinetry.',
      image: '/src/assets/images/chair_black_dining_1793027555543.jpg',
    },
    {
      name: 'Kirsten Holm',
      role: 'Textile & Upholstery Curator',
      bio: 'Collaborating directly with heritage mills and sustainable textile houses, Kirsten curates pure wool bouclés and cotton velvets with enduring tactile richness.',
      image: '/src/assets/images/sofa_crimson_velvet_1793006124449.jpg',
    },
    {
      name: 'Finind Design Studio',
      role: 'Custom Manufacturing & Architecture',
      bio: 'Based at 5108 W Adams Blvd in Los Angeles, our studio fuses minimalist aesthetics with bespoke custom manufacturing for residential and commercial commissions.',
      image: '/src/assets/images/hero_dining_table_1793006123238.jpg',
    },
  ];

  return (
    <div className="pt-16 sm:pt-20 pb-20 bg-[#F4F1EA] text-[#1A1A1A] select-none min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Page Header */}
        <div className="pt-6 sm:pt-10 pb-8 border-b border-[#D31D21]/30">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-sm sm:text-base font-condensed tracking-[0.2em] text-[#D31D21] uppercase mb-1 font-normal">
                LOS ANGELES WORKSHOP · 5108 W ADAMS BLVD
              </div>
              <h1
                style={{ fontFamily: "'Anton', sans-serif" }}
                className="text-[#D31D21] text-[15vw] sm:text-[11vw] lg:text-[7.5rem] leading-[0.88] tracking-[-0.01em] uppercase m-0 p-0"
              >
                ABOUT FININD
              </h1>
            </div>

            <div className="text-sm sm:text-base font-condensed tracking-[0.14em] text-[#D31D21] uppercase text-left md:text-right leading-relaxed font-normal">
              <div>CUSTOM FURNITURE MANUFACTURING</div>
              <div>CONSIDERED LIVING MADE TO LAST</div>
              <div className="mt-1 text-[#1A1A1A]/70">5108 W ADAMS BLVD, LOS ANGELES, CA 90016</div>
            </div>
          </div>
        </div>

        {/* The Manifesto & Philosophy */}
        <div className="py-12 sm:py-16 border-b border-[#D31D21]/20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-condensed tracking-[0.25em] text-[#D31D21] uppercase font-normal">
                OUR CORE MANIFESTO
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-[#D31D21] mt-3 leading-tight tracking-tight">
                "We do not design for the season. We build for generations."
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-[#1A1A1A]/85 font-sans leading-relaxed">
              <p>
                Finind Design was founded in Los Angeles with a singular conviction: that custom furniture manufacturing should unite architectural rigor with artisanal American craftsmanship. In a landscape saturated with disposable interior novelties, we craft custom, made-to-order furniture right in our Los Angeles workshop on W Adams Blvd.
              </p>
              <p>
                Our pieces do not demand attention through ornamental excess; their authority arises from the rigor of their proportions, the tactile depth of solid hardwoods, and the warmth of hand-applied finishes.
              </p>
              <p>
                Every table chamfer, chair arm radius, and cabinet tambour slat is shaped in our Los Angeles workshop. We believe luxury is not fragility — it is the quiet confidence that an object will become more beautiful the more intimately it is lived with.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('catalogue')}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-condensed tracking-[0.16em] uppercase text-[#D31D21] hover:text-[#1A1A1A] transition-colors cursor-pointer border-b border-[#D31D21] pb-1"
                >
                  <span>EXPLORE THE CURRENT ARCHIVE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars of Finind Craft */}
        <div className="py-14 sm:py-18 border-b border-[#D31D21]/20">
          <div className="text-xs font-condensed tracking-[0.2em] text-[#D31D21] uppercase mb-8 font-normal">
            OUR FOUR PRINCIPLES OF PERMANENCE
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.num}
                  className="p-6 bg-[#EAE6DD] border border-[#D31D21]/25 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-condensed tracking-[0.16em] text-[#D31D21] mb-4">
                      <span>({p.num})</span>
                      <Icon className="w-4 h-4 stroke-[1.5]" />
                    </div>
                    <h3 className="text-base font-serif font-medium text-[#1A1A1A] mb-2 uppercase tracking-wide">
                      {p.title}
                    </h3>
                    <p className="text-xs font-sans text-[#1A1A1A]/80 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Designers & Makers Showcase */}
        <div className="py-14 sm:py-18 border-b border-[#D31D21]/20">
          <div className="flex items-center justify-between text-xs font-condensed tracking-[0.2em] text-[#D31D21] uppercase mb-8 font-normal">
            <span>DESIGN DIRECTORS & ARCHITECTS</span>
            <span className="text-[#1A1A1A]/60">STUDIO ARCHIVE</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {makers.map((m) => (
              <div key={m.name} className="flex flex-col group">
                <div className="aspect-[4/3] bg-[#E0DDD5] overflow-hidden mb-4 shadow-xs">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <h4 className="text-lg font-serif font-medium text-[#1A1A1A]">
                  {m.name}
                </h4>
                <div className="text-xs font-condensed tracking-wider text-[#D31D21] uppercase mt-0.5 mb-2 font-normal">
                  {m.role}
                </div>
                <p className="text-xs font-sans text-[#1A1A1A]/75 leading-relaxed">
                  {m.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Visit Showrooms Callout */}
        <div className="mt-14 p-8 sm:p-12 bg-[#D31D21] text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="text-xs font-condensed tracking-[0.25em] uppercase text-white/80 mb-2">
                VISIT THE STUDIOS
              </div>
              <h3 className="text-2xl sm:text-4xl font-serif italic mb-3">
                Experience the grain and weight in person
              </h3>
              <p className="text-xs sm:text-sm text-white/90 font-sans leading-relaxed max-w-2xl">
                Our flagships in Copenhagen and Stockholm are open for walk-ins and private architectural appointments. Explore material swatch boards, wood oil finishes, and custom dimension consultations.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <button
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 bg-white text-[#D31D21] font-condensed tracking-[0.16em] uppercase hover:bg-[#F4F1EA] transition-colors cursor-pointer text-xs sm:text-sm text-center"
              >
                [ VIEW SHOWROOM HOURS & APPOINTMENTS ]
              </button>
              <button
                onClick={() => onNavigate('materials')}
                className="px-6 py-3 border border-white text-white font-condensed tracking-[0.16em] uppercase hover:bg-white/10 transition-colors cursor-pointer text-xs sm:text-sm text-center"
              >
                [ EXPLORE TIMBERS & MILLS ]
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
