import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { Bookmark, ShoppingBag, Eye, ChevronDown, ArrowLeft, ArrowRight, Plus } from 'lucide-react';

interface ProductCatalogProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleSave: (product: Product) => void;
  savedProductIds: string[];
}

export default function ProductCatalog({
  products,
  onSelectProduct,
  onAddToCart,
  onToggleSave,
  savedProductIds,
}: ProductCatalogProps) {
  // Independent filter state
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'leadTime' | 'priceAsc' | 'priceDesc' | 'name'>('leadTime');
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  
  // Custom cursor follower state for product cards image hover
  const [activeCursorId, setActiveCursorId] = useState<string | null>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Slider/Pagination state: strictly showing 1 line with 4 products
  const [startIndex, setStartIndex] = useState(0);
  const ITEMS_PER_ROW = 4;

  // Filter products independently within this section
  const filteredProducts = products.filter((product) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'sofas') return product.category === 'sofas' || product.category === 'chairs';
    return product.category === activeFilter;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'priceAsc') return a.price - b.price;
    if (sortBy === 'priceDesc') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (a.inStock && !b.inStock) return -1;
    if (!a.inStock && b.inStock) return 1;
    return 0;
  });

  const visibleProducts = sortedProducts.slice(startIndex, startIndex + ITEMS_PER_ROW);

  const filterTabs = [
    { id: 'all', label: 'All', count: products.length },
    { id: 'chairs', label: 'Chairs', count: products.filter((p) => p.category === 'chairs').length },
    { id: 'tables', label: 'Tables', count: products.filter((p) => p.category === 'tables').length },
    { id: 'sofas', label: 'Seating', count: products.filter((p) => p.category === 'sofas' || p.category === 'chairs').length },
    { id: 'storage', label: 'Storage', count: products.filter((p) => p.category === 'storage').length },
  ];

  const sortLabels = {
    leadTime: 'Lead time',
    priceAsc: 'Price: Low to High',
    priceDesc: 'Price: High to Low',
    name: 'Alphabetical',
  };

  const handleFilterClick = (filterId: string) => {
    setActiveFilter(filterId);
    setStartIndex(0);
  };

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(0, prev - ITEMS_PER_ROW));
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      prev + ITEMS_PER_ROW < sortedProducts.length ? prev + ITEMS_PER_ROW : prev
    );
  };

  const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_ROW);
  const currentPage = Math.floor(startIndex / ITEMS_PER_ROW) + 1;

  return (
    <section id="catalogue" className="py-12 sm:py-16 lg:py-20 bg-[#F4F1EA] scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1A1A1A]/10"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium text-[#1A1A1A] tracking-tight">
              Finished, boxed, waiting by the door
            </h2>
          </div>
          <div className="max-w-xs text-sm sm:text-base text-[#1A1A1A]/70 font-normal leading-relaxed md:text-right">
            Our current collection — ready to ship. Pieces in stock ship within days.
          </div>
        </motion.div>

        {/* Filter Bar & Sort Controls */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#1A1A1A]/10">
          {/* Independent Filter Tabs with clean hover animations */}
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleFilterClick(tab.id)}
                  className={`px-4 py-2 rounded-full text-sm font-condensed tracking-wider uppercase font-normal transition-all duration-300 cursor-pointer flex items-center gap-1.5 active:scale-95 ${
                    isActive
                      ? 'bg-[#1A1A1A] text-white shadow-sm'
                      : 'bg-transparent text-[#1A1A1A] border border-[#1A1A1A]/20 hover:border-[#1A1A1A] hover:bg-black/5'
                  }`}
                >
                  <span className="font-normal">{tab.label}</span>
                  <span className={`text-xs font-normal ${isActive ? 'text-white/80' : 'text-[#1A1A1A]/60'}`}>
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Action Cluster: Sort Dropdown + Arrow Pagers */}
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="relative">
              <button
                onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
                className="flex items-center gap-2 text-sm font-condensed uppercase tracking-widest text-[#1A1A1A] hover:text-[#D31D21] transition-colors py-1 cursor-pointer font-normal"
              >
                <span>Sorted by: {sortLabels[sortBy]}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${sortDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {sortDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-[#F4F1EA] border border-[#1A1A1A]/15 shadow-xl z-30 py-1 animate-in fade-in slide-in-from-top-1 duration-200">
                  {(['leadTime', 'priceAsc', 'priceDesc', 'name'] as const).map((key) => (
                    <button
                      key={key}
                      onClick={() => {
                        setSortBy(key);
                        setSortDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs font-sans uppercase tracking-wider hover:bg-[#D31D21] hover:text-white transition-colors cursor-pointer ${
                        sortBy === key ? 'font-bold text-[#D31D21]' : 'text-[#1A1A1A]'
                      }`}
                    >
                      {sortLabels[key]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Professional Arrow Controls */}
            {sortedProducts.length > ITEMS_PER_ROW && (
              <div className="flex items-center gap-3 pl-4 sm:pl-6 border-l border-[#1A1A1A]/15">
                <span className="text-sm font-condensed tracking-widest text-[#1A1A1A]/70 tabular-nums font-normal">
                  0{currentPage} / 0{totalPages}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handlePrev}
                    disabled={startIndex === 0}
                    className="p-1.5 rounded-xs border border-[#1A1A1A]/20 hover:border-[#D31D21] hover:text-[#D31D21] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer active:scale-90"
                    aria-label="Previous products"
                    title="Previous products"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={startIndex + ITEMS_PER_ROW >= sortedProducts.length}
                    className="p-1.5 rounded-xs border border-[#1A1A1A]/20 hover:border-[#D31D21] hover:text-[#D31D21] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer active:scale-90"
                    aria-label="Next products"
                    title="Next products"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Product Cards Grid: Subtle scale-up effect and smooth hover transitions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pt-10">
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product, idx) => {
              const isSaved = savedProductIds.includes(product.id);

              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col justify-between bg-[#F4F1EA] border border-[#1A1A1A]/10 p-3 sm:p-4 hover:border-[#1A1A1A]/35 hover:scale-[1.02] hover:shadow-[0_16px_36px_rgba(0,0,0,0.07)] transition-all duration-300 ease-out will-change-transform"
                >
                  <div>
                    {/* Top card metadata */}
                    <div className="flex items-center justify-between text-xs sm:text-sm font-condensed tracking-wider uppercase text-[#1A1A1A]/70 mb-2 font-normal">
                      <span className="font-normal text-[#1A1A1A]">{product.number}</span>
                      <button
                        onClick={() => onToggleSave(product)}
                        className="p-1 hover:text-[#D31D21] transition-all duration-200 cursor-pointer active:scale-90"
                        title={isSaved ? 'Remove from saved' : 'Save piece'}
                        aria-label="Save piece"
                      >
                        <Bookmark
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isSaved ? 'fill-[#D31D21] text-[#D31D21] scale-110' : 'text-[#1A1A1A]/40 hover:text-[#1A1A1A]'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Section 4: Product Image in container with overflow:hidden and subtle scale-up on hover (scale(1.05) over 0.3s ease-in-out), with custom follower 'Add to cart' cursor */}
                    <div
                      onMouseEnter={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
                        setActiveCursorId(product.id);
                      }}
                      onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
                      }}
                      onMouseLeave={() => setActiveCursorId(null)}
                      onClick={() => onAddToCart(product)}
                      className="group/img relative aspect-square sm:aspect-[4/3] bg-[#E8E4DA]/60 overflow-hidden cursor-none select-none"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover/img:scale-105 pointer-events-none"
                      />

                      {/* Custom Follower Cursor: small circular 'Add to cart' / '+' badge tracking mouse coordinates */}
                      <AnimatePresence>
                        {activeCursorId === product.id && (
                          <motion.div
                            key="cursor-badge"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{
                              scale: 1,
                              opacity: 1,
                              x: cursorPos.x,
                              y: cursorPos.y,
                            }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{
                              type: 'spring',
                              damping: 26,
                              stiffness: 380,
                              mass: 0.1,
                            }}
                            style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              pointerEvents: 'none',
                              transform: 'translate(-50%, -50%)',
                            }}
                            className="z-30 pointer-events-none -translate-x-1/2 -translate-y-1/2"
                          >
                            <div className="w-12 h-12 rounded-full bg-[#D31D21] text-white flex flex-col items-center justify-center shadow-[0_8px_24px_rgba(211,29,33,0.45)] border border-white/25 select-none backdrop-blur-xs">
                              <Plus className="w-4 h-4 stroke-[2.5]" />
                              <span className="text-[9px] font-condensed tracking-wider uppercase leading-none font-normal">
                                ADD
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Quick View Corner Pill */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProduct(product);
                        }}
                        className="absolute bottom-2.5 right-2.5 z-20 px-2.5 py-1 bg-[#F4F1EA]/95 hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] text-[11px] font-condensed tracking-widest uppercase transition-all duration-200 flex items-center gap-1 opacity-0 group-hover/img:opacity-100 shadow-sm rounded-xs cursor-pointer"
                        title="Quick view"
                      >
                        <Eye className="w-3 h-3" />
                        <span>VIEW</span>
                      </button>
                    </div>

                    {/* Product details */}
                    <div className="mt-4">
                      <h3
                        onClick={() => onSelectProduct(product)}
                        className="text-base sm:text-lg font-display font-medium text-[#1A1A1A] hover:text-[#D31D21] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#1A1A1A]/70 font-normal mt-0.5">
                        {product.specs}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-3 border-t border-[#1A1A1A]/10">
                    <div className="flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-condensed tracking-wider uppercase font-normal text-[#1A1A1A]/70">
                        {product.leadTime}
                      </span>
                      <span className="font-condensed text-base sm:text-lg font-normal text-[#1A1A1A] tracking-wide tabular-nums">
                        €{product.price.toLocaleString()}
                      </span>
                    </div>

                    <div className="mt-3">
                      <button
                        onClick={() => onAddToCart(product)}
                        className="w-full py-2.5 px-3 text-sm font-condensed uppercase tracking-widest font-normal text-[#1A1A1A] hover:text-white bg-transparent hover:bg-[#D31D21] border border-[#1A1A1A]/20 hover:border-[#D31D21] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{product.inStock ? 'Add to bag' : 'Join waitlist'}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
