import { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, ArrowRight, ShieldCheck, Check } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const whiteGloveFreeThreshold = 2500;
  const eligibleForFreeShipping = subtotal >= whiteGloveFreeThreshold;

  const handleSimulateCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderComplete(true);
    }, 1200);
  };

  const handleFinishOrder = () => {
    setOrderComplete(false);
    onClearCart();
    onClose();
  };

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
              Shopping Bag
            </h2>
            <span className="font-mono text-xs text-[#D31D21] font-semibold">
              ({items.reduce((acc, i) => acc + i.quantity, 0)})
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:text-[#D31D21] transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {orderComplete ? (
          <div className="p-8 flex-1 flex flex-col items-center justify-center text-center">
            <div className="w-14 h-14 rounded-full bg-[#D31D21] text-white flex items-center justify-center mb-6">
              <Check className="w-7 h-7 stroke-[2.5]" />
            </div>
            <h3 className="text-2xl font-display font-medium text-[#1A1A1A]">
              Order Confirmed
            </h3>
            <p className="mt-2 text-xs font-mono text-[#1A1A1A]/70 uppercase tracking-wider">
              ORDER #FIN-{Math.floor(100000 + Math.random() * 900000)}
            </p>
            <p className="mt-4 text-xs text-[#1A1A1A]/80 leading-relaxed max-w-xs">
              Thank you for ordering with Finind Design. Our Los Angeles workshop has received your reservation. White-glove delivery tracking has been dispatched.
            </p>
            <button
              onClick={handleFinishOrder}
              className="mt-8 px-6 py-3 bg-[#1A1A1A] hover:bg-[#D31D21] text-white text-xs font-mono uppercase tracking-widest transition-colors cursor-pointer"
            >
              Back to Catalogue
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center text-[#1A1A1A]/60">
            <p className="font-mono text-xs uppercase tracking-widest">
              Your bag is currently empty
            </p>
            <p className="text-xs mt-2 max-w-xs font-light">
              Explore our current collection to add architectural Scandinavian furniture to your space.
            </p>
            <button
              onClick={onClose}
              className="mt-6 px-6 py-2.5 border border-[#1A1A1A]/30 text-xs font-mono uppercase tracking-widest text-[#1A1A1A] hover:border-[#1A1A1A] hover:bg-black/5 transition-colors cursor-pointer"
            >
              Discover Pieces
            </button>
          </div>
        ) : (
          <>
            {/* Shipping note */}
            <div className="bg-[#E8E4DA]/60 px-6 py-3 border-b border-[#1A1A1A]/10 text-[11px] font-mono flex items-center justify-between">
              <span className="text-[#1A1A1A]/80">
                {eligibleForFreeShipping
                  ? '✓ Free White-Glove Scandinavian Delivery'
                  : `Add €${(whiteGloveFreeThreshold - subtotal).toLocaleString()} for Free White-Glove Delivery`}
              </span>
              <ShieldCheck className="w-3.5 h-3.5 text-[#D31D21]" />
            </div>

            {/* Item list */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 divide-y divide-[#1A1A1A]/10">
              {items.map((item) => (
                <div key={item.product.id} className="pt-6 first:pt-0 flex gap-4">
                  <div className="w-20 h-20 bg-[#E8E4DA]/60 border border-[#1A1A1A]/10 overflow-hidden shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display font-medium text-sm text-[#1A1A1A] truncate">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-[#1A1A1A]/40 hover:text-[#D31D21] transition-colors p-0.5 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#1A1A1A]/60 font-mono mt-0.5">
                      {item.product.specs}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      {/* Quantity adjuster */}
                      <div className="flex items-center border border-[#1A1A1A]/20 bg-white/40">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2.5 py-1 text-xs hover:bg-black/5 transition-colors cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-mono tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2.5 py-1 text-xs hover:bg-black/5 transition-colors cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-mono text-xs font-semibold text-[#1A1A1A] tabular-nums">
                        €{(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Summary */}
            <div className="p-6 border-t border-[#1A1A1A]/10 bg-[#E8E4DA]/30">
              <div className="flex items-center justify-between text-xs font-mono text-[#1A1A1A]/70 mb-2">
                <span>Subtotal</span>
                <span className="tabular-nums">€{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono text-[#1A1A1A]/70 mb-4">
                <span>Shipping</span>
                <span>{eligibleForFreeShipping ? 'Complimentary' : 'Calculated at checkout'}</span>
              </div>

              <div className="pt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between mb-6">
                <span className="font-display font-medium text-base text-[#1A1A1A]">Total</span>
                <span className="font-mono font-bold text-lg text-[#D31D21] tabular-nums">
                  €{subtotal.toLocaleString()}
                </span>
              </div>

              <button
                onClick={handleSimulateCheckout}
                disabled={isCheckingOut}
                className="w-full py-3.5 bg-[#D31D21] hover:bg-[#b0171a] disabled:bg-[#D31D21]/60 text-white text-sm font-condensed uppercase tracking-[0.18em] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                {isCheckingOut ? (
                  <span>Securing atelier allocation...</span>
                ) : (
                  <>
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="mt-3 text-center text-xs font-condensed text-[#1A1A1A]/70 uppercase tracking-wider">
                Protected by 30-day home trial & 10-year structural warranty
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
