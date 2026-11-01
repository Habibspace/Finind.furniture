/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Product, CartItem, PageId } from './types';
import { PRODUCTS, ROOM_SCENES } from './data/products';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import SavedDrawer from './components/SavedDrawer';
import SearchModal from './components/SearchModal';
import QuickViewModal from './components/QuickViewModal';
import NotificationToast from './components/NotificationToast';

// Distinct Pages
import HomePage from './pages/HomePage';
import CataloguePage from './pages/CataloguePage';
import RoomsPage from './pages/RoomsPage';
import AboutPage from './pages/AboutPage';
import MaterialsPage from './pages/MaterialsPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const isIntroAlreadySeen = typeof window !== 'undefined' && Boolean(sessionStorage.getItem('halden_intro_v2_seen'));
  const [showPreloader, setShowPreloader] = useState(!isIntroAlreadySeen);
  const [isRevealed, setIsRevealed] = useState(isIntroAlreadySeen);
  
  // Page routing state
  const getInitialPage = (): PageId => {
    const hash = window.location.hash.replace('#/', '').replace('#', '').toLowerCase();
    if (['catalogue', 'rooms', 'about', 'materials', 'contact'].includes(hash)) {
      return hash as PageId;
    }
    return 'home';
  };

  const [activePage, setActivePage] = useState<PageId>(getInitialPage());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: PRODUCTS[2], // Marlow Two-Seater
      quantity: 1,
      selectedFinish: PRODUCTS[2].finish,
    },
  ]);
  const [savedProductIds, setSavedProductIds] = useState<string[]>([
    'elara-lounge-chair',
    'torp-dining-chair',
  ]);

  // Drawer & Modal States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync hash with browser navigation
  useEffect(() => {
    const handleHashChange = () => {
      const page = getInitialPage();
      setActivePage(page);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (page === 'home') {
      window.location.hash = '';
    } else {
      window.location.hash = `#/${page}`;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Cart total items count
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Cart Handlers
  const handleAddToCart = (product: Product, quantity = 1, finish?: string) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          product,
          quantity,
          selectedFinish: finish || product.finish,
        },
      ];
    });
    setToastMessage(`Added "${product.name}" to shopping bag`);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Saved / Wishlist Handlers
  const handleToggleSave = (product: Product) => {
    setSavedProductIds((prev) => {
      if (prev.includes(product.id)) {
        setToastMessage(`Removed "${product.name}" from saved pieces`);
        return prev.filter((id) => id !== product.id);
      } else {
        setToastMessage(`Saved "${product.name}" to your wishlist`);
        return [...prev, product.id];
      }
    });
  };

  const handleRemoveSaved = (productId: string) => {
    setSavedProductIds((prev) => prev.filter((id) => id !== productId));
  };

  const savedProducts = PRODUCTS.filter((p) => savedProductIds.includes(p.id));

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#1A1A1A] selection:bg-[#D31D21] selection:text-white font-sans flex flex-col justify-between">
      {/* 1. Preloader Animation */}
      {showPreloader && (
        <Preloader
          onRevealStart={() => setIsRevealed(true)}
          onComplete={() => {
            setShowPreloader(false);
            setIsRevealed(true);
          }}
        />
      )}

      {/* 2. Fixed Top Navigation */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        savedCount={savedProductIds.length}
        cartCount={cartCount}
        isRevealed={isRevealed}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenSaved={() => setIsSavedOpen(true)}
        onOpenBag={() => setIsCartOpen(true)}
      />

      {/* Main Page Content - Switches based on activePage */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            products={PRODUCTS}
            rooms={ROOM_SCENES}
            savedProductIds={savedProductIds}
            selectedCategory={selectedCategory}
            isRevealed={isRevealed}
            onSelectCategory={setSelectedCategory}
            onSelectProduct={(p) => setQuickViewProduct(p)}
            onAddToCart={handleAddToCart}
            onToggleSave={handleToggleSave}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'catalogue' && (
          <CataloguePage
            products={PRODUCTS}
            savedProductIds={savedProductIds}
            initialCategory={selectedCategory}
            onSelectProduct={(p) => setQuickViewProduct(p)}
            onAddToCart={handleAddToCart}
            onToggleSave={handleToggleSave}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'rooms' && (
          <RoomsPage
            rooms={ROOM_SCENES}
            products={PRODUCTS}
            onSelectProduct={(p) => setQuickViewProduct(p)}
            onAddToCart={handleAddToCart}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'materials' && (
          <MaterialsPage
            onNavigate={handleNavigate}
            onToast={(msg) => setToastMessage(msg)}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
            onToast={(msg) => setToastMessage(msg)}
          />
        )}
      </main>

      {/* 3. Editorial Footer with sitemap links and full brand bottom */}
      <Footer
        onNavigate={handleNavigate}
        onReplayPreloader={() => {
          sessionStorage.removeItem('halden_intro_v2_seen');
          setIsRevealed(false);
          setShowPreloader(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Global Interactive Drawers & Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      <SavedDrawer
        isOpen={isSavedOpen}
        onClose={() => setIsSavedOpen(false)}
        savedProducts={savedProducts}
        onRemoveSaved={handleRemoveSaved}
        onAddToCart={(p) => {
          handleAddToCart(p);
          setIsSavedOpen(false);
          setIsCartOpen(true);
        }}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p, qty, finish) => handleAddToCart(p, qty, finish)}
        onToggleSave={handleToggleSave}
        isSaved={quickViewProduct ? savedProductIds.includes(quickViewProduct.id) : false}
      />

      <NotificationToast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
}
