import { useState } from 'react';
import { PageId } from '../types';
import { Check, Sparkles, Shield, Droplets, Package, Send } from 'lucide-react';

interface MaterialsPageProps {
  onNavigate: (page: PageId) => void;
  onToast: (msg: string) => void;
}

export default function MaterialsPage({ onNavigate, onToast }: MaterialsPageProps) {
  const [selectedMaterialIndex, setSelectedMaterialIndex] = useState(0);
  const [sampleEmail, setSampleEmail] = useState('');
  const [sampleName, setSampleName] = useState('');
  const [sampleAddress, setSampleAddress] = useState('');
  const [sampleSubmitted, setSampleSubmitted] = useState(false);

  const materials = [
    {
      id: 'white-oak',
      name: 'Nordic White Oak',
      subhead: 'Quercus robur · Certified European Forestry',
      category: 'Solid Hardwood',
      origin: 'Jutland, Denmark & Skåne, Sweden',
      certification: 'FSC-C012345 / PEFC Certified',
      durability: 'Janka Rating: 1,360 lbf (Dense, resilient)',
      finish: 'Hand-buffed cold-pressed organic linseed oil and carnauba wax',
      colorClass: 'bg-[#D9CEBA]',
      description:
        'Slow-grown over 110 years in the cool Nordic climate, resulting in tight growth rings and minimal shrinkage. We hand-select straight-grained planks with subtle medullary rays that reflect ambient natural daylight.',
      care: 'Re-apply organic timber oil every 12 to 18 months using a dry cotton cloth. Wipe spills immediately with damp linen.',
    },
    {
      id: 'european-ash',
      name: 'European Ash',
      subhead: 'Fraxinus excelsior · Bornholm Island',
      category: 'Solid Hardwood',
      origin: 'Bornholm Island, Denmark',
      certification: 'PEFC 100% Chain of Custody',
      durability: 'Janka Rating: 1,320 lbf (Exceptional elastic strength)',
      finish: 'Matte white soap and lye protective emulsion',
      colorClass: 'bg-[#EFE8D8]',
      description:
        'Revered for centuries by Scandinavian cabinetmakers for its pronounced elastic resilience and luminous pale grain. Ash absorbs pigments with poetic consistency and withstands generational daily dining use.',
      care: 'Clean with natural soap flakes dissolved in tepid water. Avoid silicone aerosol polishes or acidic cleaning solutions.',
    },
    {
      id: 'black-walnut',
      name: 'American Black Walnut',
      subhead: 'Juglans nigra · Bookmatched Slabs',
      category: 'Solid Hardwood',
      origin: 'Sustainable managed groves, Eastern North America',
      certification: 'FSC 100% Certified',
      durability: 'Janka Rating: 1,010 lbf (Warm dimensional stability)',
      finish: 'Pure Danish beeswax buffed to a low-sheen satin luster',
      colorClass: 'bg-[#5A4535]',
      description:
        'Prized for its deep espresso and smoky violet heartwood undertones. Each slab is air-dried for six months before low-temperature kiln seasoning to preserve natural moisture balance and prevent warpage.',
      care: 'Condition annually with pure organic beeswax polish. Keep away from direct radiators or intense heating ducts.',
    },
    {
      id: 'wool-boucle',
      name: 'Kvadrat Virgin Wool Bouclé',
      subhead: 'Tweed 12 · 90% Pure New Wool, 10% Nylon',
      category: 'Textile',
      origin: 'Ebeltoft, Denmark (Kvadrat Heritage Mills)',
      certification: 'EU Ecolabel / OEKO-TEX Standard 100',
      durability: '100,000 Martindale cycles (Heavy commercial grade)',
      finish: 'Natural lanolin resistance, fluorocarbon-free',
      colorClass: 'bg-[#EDE8DC]',
      description:
        'Woven from looped curly wool yarns that create a three-dimensional tactile landscape. Highly breathable, naturally flame-retardant, and self-recovering from compression.',
      care: 'Vacuum weekly on gentle suction with a soft brush attachment. Blot liquid spills immediately with clean unbleached cotton.',
    },
    {
      id: 'crimson-velvet',
      name: 'Italian Cotton Velvet',
      subhead: 'Deep Crimson Rust 04 · 100% Combed Cotton',
      category: 'Textile',
      origin: 'Lake Como, Lombardy, Italy',
      certification: 'OEKO-TEX Class 1',
      durability: '60,000 Martindale cycles',
      finish: 'Steamed short pile with water-repellent calendered weave',
      colorClass: 'bg-[#8E171A]',
      description:
        'A theatrical, lustrous cotton velvet woven with high yarn density. In different lighting conditions, the pile shifts from intense cinnabar crimson to deep wine burgundy, creating rich sculptural shadow play.',
      care: 'Brush lightly along the natural nap of the velvet. Never rub vigorously when wet. Professional dry clean only.',
    },
    {
      id: 'cognac-leather',
      name: 'Scandinavian Saddle Leather',
      subhead: 'Vegetable-Tanned Aniline Full Grain',
      category: 'Leather',
      origin: 'Tärnsjö Garveri, Sweden',
      certification: 'Organic Vegetable Tanning Certificate',
      durability: 'Generational durability (Develops rich amber patina)',
      finish: 'Unsealed aniline open pores, bark extract tannins',
      colorClass: 'bg-[#9C5A2A]',
      description:
        'Hides sourced from local Nordic cattle. Tanned using organic chestnut and mimosa bark tannins without toxic chromium. Each hide proudly retains natural range marks, neck wrinkles, and living character.',
      care: 'Treat with organic leather balm once a year to preserve supple hand feel. Patina will naturally darken gracefully with contact.',
    },
    {
      id: 'raw-brass',
      name: 'Unlacquered Solid Brass',
      subhead: 'CuZn39Pb3 Solid Turned Alloy',
      category: 'Metal',
      origin: 'Småland, Sweden',
      certification: '100% Recyclable solid metal',
      durability: 'Immortal structural resilience',
      finish: 'Hand-brushed raw brass without artificial clearcoat',
      colorClass: 'bg-[#C8A452]',
      description:
        'A living metal surface designed to record human touch. As oils from your fingers interact with the atmosphere, the brass oxidizes into a rich, antiqued bronze luster unique to your household.',
      care: 'Leave untouched for natural organic oxidation, or polish with Cape Cod jeweler cloth if high reflective mirror shine is preferred.',
    },
  ];

  const currentMat = materials[selectedMaterialIndex];

  const handleSampleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (sampleEmail && sampleName && sampleAddress) {
      setSampleSubmitted(true);
      onToast(`Sample Box dispatch requested for ${sampleName}!`);
      setTimeout(() => {
        setSampleEmail('');
        setSampleName('');
        setSampleAddress('');
        setSampleSubmitted(false);
      }, 4000);
    }
  };

  return (
    <div className="pt-16 sm:pt-20 pb-20 bg-[#F4F1EA] text-[#1A1A1A] select-none min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Page Header */}
        <div className="pt-6 sm:pt-10 pb-8 border-b border-[#D31D21]/30">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-sm sm:text-base font-condensed tracking-[0.2em] text-[#D31D21] uppercase mb-1 font-normal">
                PROVENANCE & MILLS · SUSTAINABILITY DOSSIER
              </div>
              <h1
                style={{ fontFamily: "'Anton', sans-serif" }}
                className="text-[#D31D21] text-[15vw] sm:text-[11vw] lg:text-[7.5rem] leading-[0.88] tracking-[-0.01em] uppercase m-0 p-0"
              >
                MATERIALS
              </h1>
            </div>

            <div className="text-sm sm:text-base font-condensed tracking-[0.14em] text-[#D31D21] uppercase text-left md:text-right leading-relaxed font-normal">
              <div>FSC CERTIFIED HARDWOODS · KVADRAT WOOL</div>
              <div>VEGETABLE TANNED LEATHER · UNLACQUERED BRASS</div>
              <div className="mt-1 text-[#1A1A1A]/70">7 MATERIAL ARCHIVES PROFILED</div>
            </div>
          </div>
        </div>

        {/* Material Swatch Selector Bar */}
        <div className="py-6 border-b border-[#D31D21]/20 flex items-center gap-2 sm:gap-3 overflow-x-auto scrollbar-none">
          {materials.map((mat, idx) => {
            const isActive = idx === selectedMaterialIndex;
            return (
              <button
                key={mat.id}
                onClick={() => setSelectedMaterialIndex(idx)}
                className={`flex items-center gap-2.5 px-3.5 sm:px-4 py-2 text-sm sm:text-base font-condensed tracking-[0.14em] uppercase transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#D31D21] text-white font-normal'
                    : 'bg-transparent text-[#D31D21] hover:bg-[#D31D21]/10 border border-[#D31D21]/30 font-normal'
                }`}
              >
                <span className={`w-3 h-3 rounded-full border border-black/20 ${mat.colorClass}`} />
                <span>{mat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Material Detailed Dossier View */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          
          {/* Left Column: Tactile Swatch Card */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="p-8 sm:p-10 bg-[#EAE6DD] border border-[#D31D21]/25 relative overflow-hidden shadow-xs">
              <div className="flex items-center justify-between text-xs font-condensed tracking-[0.2em] text-[#D31D21] uppercase mb-6 font-normal">
                <span>{currentMat.category}</span>
                <span>DOSSIER 0{selectedMaterialIndex + 1}</span>
              </div>

              {/* Large Tactile Color/Texture Swatch Tile */}
              <div className="w-full aspect-[4/3] rounded-none border border-[#D31D21]/30 overflow-hidden relative shadow-inner mb-6">
                <div className={`w-full h-full ${currentMat.colorClass} flex flex-col justify-end p-6`}>
                  <div className="bg-black/40 backdrop-blur-xs p-3 text-white max-w-xs">
                    <div className="text-[11px] font-condensed tracking-wider uppercase opacity-90">
                      SWATCH SPECIFICATION
                    </div>
                    <div className="text-base font-serif font-medium mt-0.5">
                      {currentMat.name}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-xs font-sans">
                <div className="flex justify-between py-2 border-b border-[#D31D21]/15">
                  <span className="text-[#D31D21] font-condensed tracking-wider uppercase">ORIGIN</span>
                  <span className="text-[#1A1A1A] font-medium text-right">{currentMat.origin}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#D31D21]/15">
                  <span className="text-[#D31D21] font-condensed tracking-wider uppercase">CERTIFICATION</span>
                  <span className="text-[#1A1A1A] font-medium text-right">{currentMat.certification}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#D31D21]/15">
                  <span className="text-[#D31D21] font-condensed tracking-wider uppercase">DURABILITY GRADE</span>
                  <span className="text-[#1A1A1A] font-medium text-right">{currentMat.durability}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#D31D21]/15">
                  <span className="text-[#D31D21] font-condensed tracking-wider uppercase">SURFACE FINISH</span>
                  <span className="text-[#1A1A1A] font-medium text-right">{currentMat.finish}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative, Ecology, and Care Guide */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <span className="text-xs font-condensed tracking-[0.25em] text-[#D31D21] uppercase font-normal">
                MATERIAL ARCHIVE
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#1A1A1A] mt-2 mb-1">
                {currentMat.name}
              </h2>
              <div className="text-xs font-condensed tracking-wider text-[#D31D21] uppercase mb-6 font-normal">
                {currentMat.subhead}
              </div>

              <div className="text-sm sm:text-base font-sans text-[#1A1A1A]/85 leading-relaxed space-y-4 mb-8">
                <p>{currentMat.description}</p>
              </div>

              {/* Longevity & Care Instructions Box */}
              <div className="p-6 bg-[#E0DDD5]/60 border border-[#D31D21]/20 mb-8">
                <div className="flex items-center gap-2 text-xs font-condensed tracking-[0.16em] text-[#D31D21] uppercase mb-2 font-normal">
                  <Droplets className="w-3.5 h-3.5" />
                  <span>CARE & PRESERVATION REGIME</span>
                </div>
                <p className="text-xs sm:text-sm font-sans text-[#1A1A1A]/90 leading-relaxed">
                  {currentMat.care}
                </p>
              </div>
            </div>

            {/* Link to Catalogue with this material */}
            <div className="pt-4 border-t border-[#D31D21]/20 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('catalogue')}
                className="px-6 py-2.5 bg-[#D31D21] text-white font-condensed tracking-[0.16em] uppercase hover:bg-[#b8181b] transition-colors cursor-pointer text-xs sm:text-sm"
              >
                [ VIEW FURNITURE IN THIS MATERIAL ]
              </button>
            </div>
          </div>

        </div>

        {/* Physical Swatch Box Order Form */}
        <div className="mt-20 p-8 sm:p-12 bg-[#D31D21] text-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-xs sm:text-sm font-condensed tracking-[0.25em] uppercase text-white/80 mb-2">
              COMPLIMENTARY SWATCH ARCHIVE
            </div>
            <h3 className="text-2xl sm:text-4xl font-serif italic mb-3">
              Request a Finind Material Box
            </h3>
            <p className="text-xs sm:text-sm text-white/90 font-sans leading-relaxed mb-6 max-w-2xl">
              Delivered directly to your studio or residence. Contains hand-cut timber blocks in White Oak, Ash, and Smoked Walnut, alongside Kvadrat bouclé swatches and vegetable-tanned leather samples in an unbleached linen keepsake box.
            </p>

            {sampleSubmitted ? (
              <div className="p-4 bg-white/10 border border-white/40 flex items-center gap-3 text-sm font-condensed tracking-wider">
                <Check className="w-4 h-4 text-white" />
                <span>Your sample kit request has been recorded. Dispatching via DHL Express.</span>
              </div>
            ) : (
              <form onSubmit={handleSampleOrder} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={sampleName}
                  onChange={(e) => setSampleName(e.target.value)}
                  className="bg-white/10 border border-white/30 px-4 py-2.5 text-xs sm:text-sm text-white placeholder-white/70 focus:outline-hidden focus:border-white focus:bg-white/20"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={sampleEmail}
                  onChange={(e) => setSampleEmail(e.target.value)}
                  className="bg-white/10 border border-white/30 px-4 py-2.5 text-xs sm:text-sm text-white placeholder-white/70 focus:outline-hidden focus:border-white focus:bg-white/20"
                />
                <input
                  type="text"
                  required
                  placeholder="Mailing Address & City"
                  value={sampleAddress}
                  onChange={(e) => setSampleAddress(e.target.value)}
                  className="bg-white/10 border border-white/30 px-4 py-2.5 text-xs sm:text-sm text-white placeholder-white/70 focus:outline-hidden focus:border-white focus:bg-white/20"
                />
                <div className="sm:col-span-3 mt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3 bg-white text-[#D31D21] font-condensed font-bold tracking-[0.18em] uppercase hover:bg-[#F4F1EA] transition-colors cursor-pointer text-xs sm:text-sm flex items-center justify-center gap-2"
                  >
                    <span>[ ORDER PHYSICAL SAMPLE BOX ]</span>
                    <Package className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
