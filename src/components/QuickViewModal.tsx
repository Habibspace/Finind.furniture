import { useState } from 'react';
import { Product } from '../types';
import { X, Bookmark, ShoppingBag, Truck, Shield, Ruler } from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, finish?: string) => void;
  onToggleSave: (product: Product) => void;
  isSaved: boolean;
}

export default function QuickViewModal({
  product,
  onClose,
  onAddToCart,
  onToggleSave,
  isSaved,
}: QuickViewModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedFinish, setSelectedFinish] = useState(product?.finish || 'Natural Oiled');

  if (!product) return null;

  const finishes = [
    product.finish,
    'Natural Matte Ash',
    'Smoked Dark Oak',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-[#F4F1EA] border border-[#1A1A1A]/15 shadow-2xl z-10 overflow-hidden my-auto animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-[#F4F1EA]/80 backdrop-blur-xs hover:text-[#D31D21] transition-colors cursor-pointer border border-[#1A1A1A]/10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Product Image */}
          <div className="relative aspect-square md:aspect-auto bg-[#E8E4DA]/60 p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#1A1A1A]/10">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full max-h-[460px] object-cover shadow-sm"
            />
            <div className="absolute bottom-4 left-4 text-[10px] font-mono tracking-widest uppercase text-[#1A1A1A]/60 bg-[#F4F1EA]/90 px-2 py-1">
              DESIGN BY {product.designer.toUpperCase()}
            </div>
          </div>

          {/* Right: Specifications & Ordering Details */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono tracking-widest uppercase text-[#D31D21] mb-2">
                <span>{product.number} · {product.categoryLabel}</span>
                <span className="text-[#1A1A1A]/60">{product.leadTime}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#1A1A1A] leading-tight">
                {product.name}
              </h2>

              <p className="font-mono text-xl sm:text-2xl font-bold text-[#1A1A1A] mt-2 tabular-nums">
                €{product.price.toLocaleString()}
              </p>

              <p className="mt-4 text-xs sm:text-sm text-[#1A1A1A]/80 font-light leading-relaxed">
                {product.description}
              </p>

              {/* Specs & Dimensions */}
              <div className="mt-6 space-y-2.5 pt-4 border-t border-[#1A1A1A]/10 text-xs">
                <div className="flex items-start gap-2">
                  <Ruler className="w-4 h-4 text-[#1A1A1A]/50 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-condensed font-semibold text-[#1A1A1A]/70 uppercase text-xs tracking-wider block">Dimensions</span>
                    <span className="font-medium text-[#1A1A1A]">{product.dimensions}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-[#1A1A1A]/50 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-condensed font-semibold text-[#1A1A1A]/70 uppercase text-xs tracking-wider block">Materials & Joinery</span>
                    <span className="text-[#1A1A1A]/80 leading-relaxed">{product.materials}</span>
                  </div>
                </div>
              </div>

              {/* Finish Selector */}
              <div className="mt-6">
                <label className="block text-xs font-condensed uppercase tracking-widest text-[#1A1A1A]/70 mb-2 font-semibold">
                  Wood Finish & Upholstery
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {finishes.map((f, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedFinish(f)}
                      className={`px-3 py-2 text-left text-xs font-sans transition-all border cursor-pointer ${
                        selectedFinish === f
                          ? 'border-[#D31D21] bg-white text-[#D31D21] font-semibold'
                          : 'border-[#1A1A1A]/15 hover:border-[#1A1A1A]/40 text-[#1A1A1A]/80'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 pt-6 border-t border-[#1A1A1A]/10">
              <div className="flex items-center gap-3">
                {/* Quantity */}
                <div className="flex items-center border border-[#1A1A1A]/20 bg-white/50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-sm font-condensed hover:bg-black/5 transition-colors cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-3 text-sm font-condensed font-bold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-sm font-condensed hover:bg-black/5 transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Add to Bag Button */}
                <button
                  onClick={() => {
                    onAddToCart(product, quantity, selectedFinish);
                    onClose();
                  }}
                  className="flex-1 py-3 px-4 bg-[#D31D21] hover:bg-[#b0171a] text-white text-sm font-condensed uppercase tracking-[0.16em] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add to Bag — €{(product.price * quantity).toLocaleString()}</span>
                </button>

                {/* Wishlist Button */}
                <button
                  onClick={() => onToggleSave(product)}
                  className={`p-3 border transition-colors cursor-pointer ${
                    isSaved
                      ? 'border-[#D31D21] text-[#D31D21] bg-white'
                      : 'border-[#1A1A1A]/20 text-[#1A1A1A] hover:border-[#1A1A1A]'
                  }`}
                  aria-label="Save product"
                >
                  <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#D31D21]' : ''}`} />
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between text-[10px] font-mono uppercase text-[#1A1A1A]/60 tracking-wider">
                <span className="flex items-center gap-1">
                  <Truck className="w-3 h-3 text-[#D31D21]" /> White Glove Assembly Included
                </span>
                <span>10-Yr Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
