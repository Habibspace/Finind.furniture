import { Product } from '../types';
import { X, Trash2, ShoppingBag } from 'lucide-react';

interface SavedDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedProducts: Product[];
  onRemoveSaved: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export default function SavedDrawer({
  isOpen,
  onClose,
  savedProducts,
  onRemoveSaved,
  onAddToCart,
}: SavedDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer content */}
      <div className="relative w-full max-w-md bg-[#F4F1EA] h-full shadow-2xl flex flex-col z-10 border-l border-[#1A1A1A]/10 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-6 border-b border-[#1A1A1A]/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-display font-semibold uppercase tracking-tight text-[#1A1A1A]">
              Saved Pieces
            </h2>
            <span className="font-mono text-xs text-[#D31D21] font-semibold">
              ({savedProducts.length})
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:text-[#D31D21] transition-colors cursor-pointer"
            aria-label="Close saved items"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        {savedProducts.length === 0 ? (
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center text-[#1A1A1A]/60">
            <p className="font-mono text-xs uppercase tracking-widest">
              No saved pieces yet
            </p>
            <p className="text-xs mt-2 max-w-xs font-light">
              Click the bookmark icon on any furniture piece to save it to your private wishlist for later review.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 space-y-6 divide-y divide-[#1A1A1A]/10">
            {savedProducts.map((product) => (
              <div key={product.id} className="pt-6 first:pt-0 flex gap-4">
                <div className="w-20 h-20 bg-[#E8E4DA]/60 border border-[#1A1A1A]/10 overflow-hidden shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display font-medium text-sm text-[#1A1A1A] truncate">
                      {product.name}
                    </h4>
                    <button
                      onClick={() => onRemoveSaved(product.id)}
                      className="text-[#1A1A1A]/40 hover:text-[#D31D21] transition-colors p-0.5 cursor-pointer"
                      aria-label="Remove saved item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-[11px] text-[#1A1A1A]/60 font-mono mt-0.5">
                    {product.specs}
                  </p>
                  <p className="font-mono text-xs font-semibold text-[#1A1A1A] mt-2">
                    €{product.price.toLocaleString()}
                  </p>

                  <div className="mt-3">
                    <button
                      onClick={() => {
                        onAddToCart(product);
                      }}
                      className="w-full py-1.5 px-3 bg-[#1A1A1A] hover:bg-[#D31D21] text-white text-[11px] font-mono uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Move to Bag</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
