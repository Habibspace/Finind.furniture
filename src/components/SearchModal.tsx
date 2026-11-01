import { useState, useEffect, useRef } from 'react';
import { Product } from '../types';
import { Search, X, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export default function SearchModal({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filtered = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.materials.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.specs.toLowerCase().includes(query.toLowerCase())
      )
    : products.slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-[#F4F1EA] shadow-2xl border border-[#1A1A1A]/15 z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Search input bar */}
        <div className="flex items-center gap-3 p-4 sm:p-5 border-b border-[#1A1A1A]/10">
          <Search className="w-5 h-5 text-[#1A1A1A]/50 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search oak chairs, dining tables, crimson velvet, credenzas..."
            className="w-full bg-transparent text-sm sm:text-base font-sans text-[#1A1A1A] placeholder-[#1A1A1A]/40 focus:outline-hidden"
          />
          <button
            onClick={onClose}
            className="p-1 hover:text-[#D31D21] transition-colors cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Tags */}
        <div className="px-5 py-2.5 bg-[#E8E4DA]/50 border-b border-[#1A1A1A]/10 flex flex-wrap items-center gap-2 text-[11px] font-mono">
          <span className="text-[#1A1A1A]/50 uppercase">Popular:</span>
          {['Oak', 'Ash', 'Crimson', 'Bouclé', 'Table', 'Sideboard'].map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="text-[#1A1A1A]/80 hover:text-[#D31D21] underline decoration-[#1A1A1A]/20 cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[380px] overflow-y-auto p-4 sm:p-5 divide-y divide-[#1A1A1A]/10">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs font-mono text-[#1A1A1A]/60 uppercase tracking-widest">
              No matching pieces found for "{query}"
            </div>
          ) : (
            filtered.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="group py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4 cursor-pointer hover:bg-black/5 px-2 -mx-2 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#E8E4DA] border border-[#1A1A1A]/10 overflow-hidden shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <h4 className="font-display font-medium text-sm text-[#1A1A1A] group-hover:text-[#D31D21] transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-[11px] text-[#1A1A1A]/60 font-mono">
                      {product.specs} · {product.leadTime}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs font-semibold text-[#1A1A1A] tabular-nums">
                    €{product.price.toLocaleString()}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#1A1A1A]/30 group-hover:text-[#D31D21] group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
