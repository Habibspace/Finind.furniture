import { Product, PageId } from '../types';
import Hero from '../components/Hero';
import MarqueeBanner from '../components/MarqueeBanner';
import CategoryIndex from '../components/CategoryIndex';
import ProductCatalog from '../components/ProductCatalog';
import LifestyleGallery from '../components/LifestyleGallery';
import MaterialsSection from '../components/MaterialsSection';

interface HomePageProps {
  products: Product[];
  rooms: any[];
  savedProductIds: string[];
  selectedCategory: string;
  isRevealed?: boolean;
  onSelectCategory: (cat: string) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity?: number, finish?: string) => void;
  onToggleSave: (product: Product) => void;
  onNavigate: (page: PageId) => void;
}

export default function HomePage({
  products,
  rooms,
  savedProductIds,
  selectedCategory,
  isRevealed = true,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
  onToggleSave,
  onNavigate,
}: HomePageProps) {
  return (
    <div>
      {/* 1. Hero Section */}
      <Hero
        products={products}
        onSelectProduct={onSelectProduct}
        onExploreClick={() => onNavigate('catalogue')}
        isRevealed={isRevealed}
      />

      {/* 2. Marquee Strip & Crimson Statement */}
      <MarqueeBanner
        onChairClick={() => onSelectProduct(products[0])}
      />

      {/* 3. Category Index */}
      <CategoryIndex
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          onSelectCategory(cat);
          onNavigate('catalogue');
        }}
      />

      {/* 4. Product Catalog Preview */}
      <div className="relative">
        <ProductCatalog
          products={products}
          onSelectProduct={onSelectProduct}
          onAddToCart={onAddToCart}
          onToggleSave={onToggleSave}
          savedProductIds={savedProductIds}
        />
        {/* View full catalogue link button */}
        <div className="bg-[#F4F1EA] py-8 text-center border-t border-[#D31D21]/20">
          <button
            onClick={() => onNavigate('catalogue')}
            className="text-base sm:text-lg font-condensed tracking-[0.16em] uppercase text-[#D31D21] hover:text-[#1A1A1A] transition-colors cursor-pointer py-2 px-6 border border-[#D31D21] hover:border-[#1A1A1A]"
          >
            [ VIEW COMPLETE ARCHIVE · 14 PIECES ]
          </button>
        </div>
      </div>

      {/* 5. Lifestyle Gallery (Room Studies) */}
      <div className="relative">
        <LifestyleGallery
          rooms={rooms}
          products={products}
          onSelectProduct={onSelectProduct}
          onAddToCart={onAddToCart}
        />
        <div className="bg-[#F4F1EA] py-6 text-center border-t border-[#D31D21]/20">
          <button
            onClick={() => onNavigate('rooms')}
            className="text-base sm:text-lg font-condensed tracking-[0.16em] uppercase text-[#D31D21] hover:text-[#1A1A1A] transition-colors cursor-pointer py-2 px-6 border border-[#D31D21] hover:border-[#1A1A1A]"
          >
            [ EXPLORE ALL ROOM STUDIES ]
          </button>
        </div>
      </div>

      {/* 6. Materials & Provenance Section */}
      <div className="relative">
        <MaterialsSection />
        <div className="bg-[#F4F1EA] py-6 text-center border-t border-[#D31D21]/20">
          <button
            onClick={() => onNavigate('materials')}
            className="text-base sm:text-lg font-condensed tracking-[0.16em] uppercase text-[#D31D21] hover:text-[#1A1A1A] transition-colors cursor-pointer py-2 px-6 border border-[#D31D21] hover:border-[#1A1A1A]"
          >
            [ EXPLORE MATERIALS & MILLS ]
          </button>
        </div>
      </div>
    </div>
  );
}
