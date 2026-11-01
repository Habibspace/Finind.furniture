import { useState, useMemo } from 'react';
import { Product, PageId } from '../types';
import { CATEGORIES } from '../data/products';
import { Bookmark, ShoppingBag, Eye, SlidersHorizontal, Search, Check } from 'lucide-react';

interface CataloguePageProps {
  products: Product[];
  savedProductIds: string[];
  initialCategory?: string;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity?: number, finish?: string) => void;
  onToggleSave: (product: Product) => void;
  onNavigate: (page: PageId) => void;
}

export default function CataloguePage({
  products,
  savedProductIds,
  initialCategory = 'all',
  onSelectProduct,
  onAddToCart,
  onToggleSave,
  onNavigate,
}: CataloguePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');
  const [gridCols, setGridCols] = useState<2 | 3 | 4>(3);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category match
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      // In stock match
      if (inStockOnly && !p.inStock) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(query);
        const matchesDesc = p.description.toLowerCase().includes(query);
        const matchesSpecs = p.specs.toLowerCase().includes(query);
        const matchesMaterials = p.materials.toLowerCase().includes(query);
        return matchesName || matchesDesc || matchesSpecs || matchesMaterials;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0; // featured default
    });
  }, [products, selectedCategory, inStockOnly, searchQuery, sortBy]);

  return (
    <div className="pt-16 sm:pt-20 pb-20 bg-[#F4F1EA] text-[#1A1A1A] select-none min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Page Header */}
        <div className="pt-6 sm:pt-10 pb-8 border-b border-[#D31D21]/30">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-sm sm:text-base font-condensed tracking-[0.2em] text-[#D31D21] uppercase mb-1 font-normal">
                THE FININD COLLECTION · ARCHIVE 2026
              </div>
              <h1
                style={{ fontFamily: "'Anton', sans-serif" }}
                className="text-[#D31D21] text-[15vw] sm:text-[11vw] lg:text-[7.5rem] leading-[0.88] tracking-[-0.01em] uppercase m-0 p-0"
              >
                CATALOGUE
              </h1>
            </div>

            <div className="text-sm sm:text-base font-condensed tracking-[0.14em] text-[#D31D21] uppercase text-left md:text-right leading-relaxed font-normal">
              <div>SOLID TIMBERS · NATURAL WOOL · AGED BRASS</div>
              <div>CRAFTED IN DENMARK · SHIPPED GLOBALLY</div>
              <div className="mt-1 text-[#1A1A1A]/70">SHOWING {filteredProducts.length} OF {products.length} OBJECTS</div>
            </div>
          </div>
        </div>

        {/* Filters and Controls Bar */}
        <div className="py-6 border-b border-[#D31D21]/20 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Category Filter Pills (unbolded, clean editorial) */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 text-sm sm:text-base font-condensed tracking-[0.12em] uppercase transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#D31D21] text-white font-normal'
                      : 'bg-transparent text-[#D31D21] hover:bg-[#D31D21]/10 border border-[#D31D21]/30 font-normal'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`ml-1.5 text-[11px] ${active ? 'text-white/80' : 'text-[#D31D21]/70'}`}>
                    ({cat.count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search, In-stock toggle & Sort */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
            {/* Search Input */}
            <div className="relative flex-1 sm:flex-initial">
              <Search className="w-3.5 h-3.5 text-[#D31D21] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="SEARCH CATALOGUE..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-[#EAE6DD] border border-[#D31D21]/30 text-sm sm:text-base font-condensed tracking-wider text-[#1A1A1A] placeholder-[#D31D21]/60 focus:outline-hidden focus:border-[#D31D21] uppercase w-full sm:w-52"
              />
            </div>

            {/* In-Stock Only Toggle */}
            <label className="flex items-center gap-2 cursor-pointer text-sm sm:text-base font-condensed tracking-wider text-[#D31D21] uppercase">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-3.5 h-3.5 accent-[#D31D21] rounded-none cursor-pointer"
              />
              <span>IN STOCK ONLY</span>
            </label>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 text-sm sm:text-base font-condensed tracking-wider text-[#D31D21] uppercase">
              <span className="hidden sm:inline">SORT:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#EAE6DD] border border-[#D31D21]/30 px-2.5 py-1.5 text-sm sm:text-base font-condensed tracking-wider text-[#1A1A1A] uppercase focus:outline-hidden cursor-pointer"
              >
                <option value="featured">FEATURED</option>
                <option value="price-asc">PRICE: LOW TO HIGH</option>
                <option value="price-desc">PRICE: HIGH TO LOW</option>
                <option value="name">NAME (A-Z)</option>
              </select>
            </div>

            {/* Grid Column Selector (Desktop) */}
            <div className="hidden xl:flex items-center gap-1 border-l border-[#D31D21]/30 pl-3 text-xs font-condensed tracking-wider text-[#D31D21]">
              <button
                onClick={() => setGridCols(2)}
                className={`px-2 py-1 ${gridCols === 2 ? 'bg-[#D31D21] text-white' : 'hover:bg-[#D31D21]/10'}`}
              >
                2 COL
              </button>
              <button
                onClick={() => setGridCols(3)}
                className={`px-2 py-1 ${gridCols === 3 ? 'bg-[#D31D21] text-white' : 'hover:bg-[#D31D21]/10'}`}
              >
                3 COL
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={`px-2 py-1 ${gridCols === 4 ? 'bg-[#D31D21] text-white' : 'hover:bg-[#D31D21]/10'}`}
              >
                4 COL
              </button>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center">
            <div className="text-xl sm:text-2xl font-serif italic text-[#D31D21] mb-3">
              No architectural objects matched your criteria
            </div>
            <p className="text-sm font-condensed tracking-wider text-[#1A1A1A]/70 uppercase mb-6">
              Try adjusting your search terms or clearing selected category filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setInStockOnly(false);
              }}
              className="px-6 py-2 border border-[#D31D21] text-[#D31D21] font-condensed tracking-[0.16em] uppercase hover:bg-[#D31D21] hover:text-white transition-colors"
            >
              RESET ALL FILTERS
            </button>
          </div>
        ) : (
          <div
            className={`grid gap-x-6 gap-y-12 sm:gap-y-16 pt-8 ${
              gridCols === 2
                ? 'grid-cols-1 md:grid-cols-2'
                : gridCols === 4
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredProducts.map((product) => {
              const isSaved = savedProductIds.includes(product.id);
              return (
                <div
                  key={product.id}
                  className="group flex flex-col bg-[#F4F1EA] border-b border-[#D31D21]/20 pb-6 hover:scale-[1.02] hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)] p-2 transition-all duration-300 ease-out will-change-transform"
                >
                  {/* Top line: Number & Category */}
                  <div className="flex items-center justify-between text-xs font-condensed tracking-[0.14em] text-[#D31D21] uppercase mb-2 font-normal">
                    <span>{product.number}</span>
                    <span className="text-[#1A1A1A]/60">{product.categoryLabel}</span>
                  </div>

                  {/* Image Container with Actions Overlay */}
                  <div className="relative aspect-[4/3] bg-[#E0DDD5] overflow-hidden mb-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 cursor-pointer"
                      onClick={() => onSelectProduct(product)}
                    />

                    {/* Stock status pill */}
                    <div className="absolute top-3 left-3">
                      <span className={`text-[10px] font-condensed tracking-[0.16em] uppercase px-2 py-0.5 ${
                        product.inStock
                          ? 'bg-[#F4F1EA]/90 text-[#D31D21] border border-[#D31D21]/30'
                          : 'bg-[#1A1A1A]/80 text-white'
                      }`}>
                        {product.inStock ? 'IN STOCK' : 'MADE TO ORDER'}
                      </span>
                    </div>

                    {/* Wishlist Button */}
                    <button
                      onClick={() => onToggleSave(product)}
                      className="absolute top-3 right-3 p-1.5 bg-[#F4F1EA]/90 hover:bg-[#F4F1EA] text-[#D31D21] transition-transform cursor-pointer"
                      title={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#D31D21]' : ''}`} />
                    </button>

                    {/* Quick View Button on Hover */}
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between gap-2">
                      <button
                        onClick={() => onSelectProduct(product)}
                        className="flex-1 py-2 bg-white hover:bg-[#F4F1EA] text-[#1A1A1A] text-xs font-condensed tracking-[0.16em] uppercase flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <Eye className="w-3 h-3 text-[#D31D21]" />
                        <span>QUICK VIEW</span>
                      </button>
                      <button
                        onClick={() => onAddToCart(product)}
                        className="py-2 px-3 bg-[#D31D21] hover:bg-[#b8181b] text-white text-xs font-condensed tracking-[0.16em] uppercase flex items-center justify-center gap-1 cursor-pointer shadow-xs"
                        title="Add to bag"
                      >
                        <ShoppingBag className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <h3
                          onClick={() => onSelectProduct(product)}
                          className="text-base sm:text-lg font-serif font-medium text-[#1A1A1A] hover:text-[#D31D21] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </h3>
                        <span className="text-sm sm:text-base font-condensed font-normal tracking-wider text-[#D31D21]">
                          ${product.price.toLocaleString()}
                        </span>
                      </div>

                      <div className="text-xs font-condensed tracking-wider text-[#1A1A1A]/70 uppercase mb-1">
                        {product.specs}
                      </div>

                      <div className="text-[11px] text-[#1A1A1A]/60 font-sans line-clamp-2 leading-relaxed">
                        {product.description}
                      </div>
                    </div>

                    {/* Bottom Direct CTA */}
                    <div className="mt-4 pt-3 border-t border-[#D31D21]/15 flex items-center justify-between text-xs font-condensed tracking-wider text-[#D31D21] uppercase">
                      <span>{product.leadTime}</span>
                      <button
                        onClick={() => onAddToCart(product)}
                        className="hover:text-[#1A1A1A] transition-colors cursor-pointer font-normal underline decoration-1 underline-offset-4"
                      >
                        ADD TO BAG +
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Editorial Interstitial Section */}
        <div className="mt-20 p-8 sm:p-12 bg-[#D31D21] text-white">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-xs sm:text-sm font-condensed tracking-[0.25em] uppercase text-white/80 mb-2">
              THE FININD REPAIR & LIFE GUARANTEE
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif italic mb-4 leading-snug">
              "We craft with the quiet presumption that you will hand this piece down to your children."
            </h2>
            <p className="text-xs sm:text-sm text-white/90 font-sans leading-relaxed max-w-2xl mx-auto mb-6">
              Every joint is engineered to be serviceable. We stock replacement cushions, mortise fittings, and bespoke components in perpetuity at our Los Angeles workshop.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => onNavigate('materials')}
                className="px-6 py-2.5 bg-white text-[#D31D21] font-condensed tracking-[0.16em] uppercase hover:bg-[#F4F1EA] transition-colors cursor-pointer text-xs sm:text-sm"
              >
                [ EXPLORE TIMBERS & MILLS ]
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="px-6 py-2.5 border border-white text-white font-condensed tracking-[0.16em] uppercase hover:bg-white/10 transition-colors cursor-pointer text-xs sm:text-sm"
              >
                [ REQUEST TRADE CATALOGUE ]
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
