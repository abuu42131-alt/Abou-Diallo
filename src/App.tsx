import React, { useState, useMemo, useEffect } from 'react';
import { Product, CartItem } from './types';
import { BOUTIQUE_CONFIG } from './config';
import { INITIAL_PRODUCTS } from './data/products';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { CategoryFilter } from './components/CategoryFilter';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { OwnerGuideModal } from './components/OwnerGuideModal';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';
import { Search, ShoppingBag, Sparkles, RefreshCw, Settings } from 'lucide-react';

export default function App() {
  // Check if URL is /admin
  const [isAdminView, setIsAdminView] = useState(() => {
    return window.location.pathname.includes('admin') || window.location.hash.includes('admin');
  });

  // Listen for browser navigation
  useEffect(() => {
    const handlePopState = () => {
      setIsAdminView(window.location.pathname.includes('admin') || window.location.hash.includes('admin'));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Products state (starts with INITIAL_PRODUCTS and is persisted across edits/admin additions)
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('abou_shop_custom_products');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error('Erreur chargement localStorage', e);
      }
    }
    return INITIAL_PRODUCTS;
  });

  // Search and filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [onlyPromos, setOnlyPromos] = useState(false);
  const [onlyNew, setOnlyNew] = useState(false);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'popular'>('default');

  // Modals & Drawers state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('abou_shop_cart');
    if (savedCart) {
      try {
        return JSON.parse(savedCart);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Save cart to local storage
  useEffect(() => {
    localStorage.setItem('abou_shop_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Handler to update products from Admin
  const handleSaveProductsFromAdmin = (updatedProducts: Product[]) => {
    setProducts(updatedProducts);
    localStorage.setItem('abou_shop_custom_products', JSON.stringify(updatedProducts));
  };

  // Toggle admin view
  const openAdmin = () => {
    setIsAdminView(true);
    window.history.pushState({}, '', '/admin');
  };

  const closeAdmin = () => {
    setIsAdminView(false);
    window.history.pushState({}, '', '/');
  };

  // Cart actions
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Category counts calculation
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Tous: products.length };
    products.forEach((p) => {
      counts[p.categorie] = (counts[p.categorie] || 0) + 1;
    });
    return counts;
  }, [products]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchesName = product.nom.toLowerCase().includes(q);
          const matchesDesc = product.description.toLowerCase().includes(q);
          const matchesCat = product.categorie.toLowerCase().includes(q);
          if (!matchesName && !matchesDesc && !matchesCat) return false;
        }

        // Category filter
        if (selectedCategory !== 'Tous' && product.categorie !== selectedCategory) {
          return false;
        }

        // Promo filter
        if (onlyPromos && !product.badgePromo) {
          return false;
        }

        // New filter
        if (onlyNew && !product.badgeNouveau) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') {
          const priceA = a.prix !== undefined && a.prix !== null ? a.prix : Infinity;
          const priceB = b.prix !== undefined && b.prix !== null ? b.prix : Infinity;
          return priceA - priceB;
        }
        if (sortBy === 'price-desc') {
          const priceA = a.prix !== undefined && a.prix !== null ? a.prix : -Infinity;
          const priceB = b.prix !== undefined && b.prix !== null ? b.prix : -Infinity;
          return priceB - priceA;
        }
        if (sortBy === 'popular') return (b.note || 0) - (a.note || 0);
        return 0;
      });
  }, [products, searchQuery, selectedCategory, onlyPromos, onlyNew, sortBy]);

  const totalCartCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  const scrollToCatalog = () => {
    const catalogEl = document.getElementById('catalog-section');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // If in admin mode, show the dedicated Admin Panel
  if (isAdminView) {
    return (
      <AdminPanel
        products={products}
        onSaveProducts={handleSaveProductsFromAdmin}
        onCloseAdmin={closeAdmin}
        onPreviewProduct={(product) => {
          setSelectedProduct(product);
          closeAdmin();
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-emerald-500 selection:text-white">
      {/* 1. Main Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
        onOpenAdmin={openAdmin}
      />

      {/* 2. Hero Presentation Banner */}
      <main className="flex-1">
        <HeroBanner
          onExploreClick={scrollToCatalog}
          productCount={products.length}
        />

        {/* 3. Catalog Section with Filters */}
        <section id="catalog-section" className="py-4 space-y-5">
          {/* Section Header & Title */}
          <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Nos Produits
                </h2>
                <span className="bg-emerald-100 text-emerald-800 font-bold text-xs px-2.5 py-0.5 rounded-full">
                  {filteredProducts.length} article{filteredProducts.length > 1 ? 's' : ''}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Cliquez sur un produit pour voir tous les détails ou commander sur WhatsApp
              </p>
            </div>

            {/* Quick reset if filters are active */}
            {(searchQuery || selectedCategory !== 'Tous' || onlyPromos || onlyNew) && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Tous');
                  setOnlyPromos(false);
                  setOnlyNew(false);
                  setSortBy('default');
                }}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 self-start sm:self-auto cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Réinitialiser les filtres</span>
              </button>
            )}
          </div>

          {/* Categories & Filter Bar */}
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onlyPromos={onlyPromos}
            onTogglePromos={() => setOnlyPromos(!onlyPromos)}
            onlyNew={onlyNew}
            onToggleNew={() => setOnlyNew(!onlyNew)}
            sortBy={sortBy}
            onSortChange={setSortBy}
            categoryCounts={categoryCounts}
          />

          {/* 4. Products Grid */}
          <div className="max-w-6xl mx-auto px-4">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 text-center space-y-4 shadow-xs my-6">
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                  <Search className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-800">
                    Aucun produit ne correspond à votre recherche
                  </h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Essayez un autre mot-clé ou réinitialisez les filtres pour afficher tout le catalogue.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('Tous');
                    setOnlyPromos(false);
                    setOnlyNew(false);
                  }}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Afficher tous les articles
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product) => {
                  const inCart = cartItems.some((item) => item.product.id === product.id);
                  return (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelectProduct={setSelectedProduct}
                      onAddToCart={handleAddToCart}
                      isInCart={inCart}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* 5. Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        allProducts={products}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={setSelectedProduct}
        onAddToCart={handleAddToCart}
      />

      {/* 6. Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      {/* 7. Owner Guide & Product Generator Modal */}
      <OwnerGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onAddNewProductDirectly={(newProd) => {
          const updated = [newProd, ...products];
          handleSaveProductsFromAdmin(updated);
          setSelectedProduct(newProd);
        }}
      />

      {/* 8. Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* 9. Store Footer */}
      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setSearchQuery('');
        }}
        onOpenGuide={() => setIsGuideOpen(true)}
      />
    </div>
  );
}
