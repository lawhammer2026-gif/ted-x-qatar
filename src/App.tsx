import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ExpansionSection } from './components/ExpansionSection';
import { CatalogSection } from './components/CatalogSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { BrandsSection } from './components/BrandsSection';
import { ContactSection } from './components/ContactSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { CompareModal, LegalModal, ProductDetailModal } from './components/Modals';
import { AdminDashboard } from './components/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { DEFAULT_SITE_SETTINGS, SEED_PRODUCTS } from './data/seedCatalog';
import { getCopy } from './data/copy';
import { testConnection } from './lib/firebase';
import { fetchProducts, fetchSiteSettings } from './lib/store';
import { filterAndSortProducts } from './utils/catalog';
import type {
  Currency,
  InquiryType,
  Language,
  Product,
  ProductCategory,
  SiteSettings,
  SortOption,
} from './types';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [currency, setCurrency] = useState<Currency>('IQD');
  const [activeView, setActiveView] = useState<'home' | 'admin'>('home');

  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [catalogFromDb, setCatalogFromDb] = useState(false);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);

  // Catalog filters & state
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  // Compare & modals
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [compareWarning, setCompareWarning] = useState<string | null>(null);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  // Contact form prefill
  const [selectedInquiryType, setSelectedInquiryType] = useState<InquiryType>('contact');
  const [inquiryProduct, setInquiryProduct] = useState<Product | null>(null);

  const loadData = useCallback(async () => {
    setLoadingCatalog(true);
    const [catalogRes, settingsRes] = await Promise.all([
      fetchProducts(),
      fetchSiteSettings(),
    ]);
    setProducts(catalogRes.products);
    setCatalogFromDb(catalogRes.fromDatabase);
    setSettings(settingsRes);
    setLoadingCatalog(false);
  }, []);

  useEffect(() => {
    testConnection();
    loadData();
  }, [loadData]);

  // Synchronize HTML lang & RTL direction whenever language changes
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts({
        products,
        category: selectedCategory,
        searchQuery,
        sortBy,
        currency,
      }),
    [products, selectedCategory, searchQuery, sortBy, currency]
  );

  const comparedProducts = useMemo(
    () => products.filter((p) => compareIds.includes(p.id)),
    [products, compareIds]
  );

  const scrollToSection = (sectionId: string) => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleNavigate = (target: 'home' | 'admin', sectionId?: string) => {
    setActiveView(target);
    if (target === 'home' && sectionId) {
      scrollToSection(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleCompare = (product: Product) => {
    const t = getCopy(lang);
    setCompareWarning(null);
    setCompareIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      if (prev.length >= 3) {
        setCompareWarning(t.catalog.maxCompareNote);
        return prev;
      }
      return [...prev, product.id];
    });
  };

  const handleRequestPrice = (product: Product) => {
    setInquiryProduct(product);
    setSelectedInquiryType('product');
    setActiveView('home');
    scrollToSection('contact');
  };

  const handleRegisterInterest = () => {
    setInquiryProduct(null);
    setSelectedInquiryType('partnership');
    setActiveView('home');
    scrollToSection('contact');
  };

  const handleFooterCategory = (category: ProductCategory) => {
    setSelectedCategory(category);
    setActiveView('home');
    scrollToSection('catalog');
  };

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#05070C] text-slate-100">
          <Header
            lang={lang}
            onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
            activeView={activeView}
            onNavigate={handleNavigate}
          />

          {activeView === 'admin' ? (
            <AdminDashboard
              lang={lang}
              products={products}
              catalogFromDb={catalogFromDb}
              settings={settings}
              onBack={() => handleNavigate('home', 'hero')}
              onRefreshCatalog={loadData}
              onSettingsUpdated={setSettings}
            />
          ) : (
            <main>
              <HeroSection
                lang={lang}
                settings={settings}
                onExploreProducts={() => scrollToSection('catalog')}
                onContactRep={() => {
                  setSelectedInquiryType('contact');
                  scrollToSection('contact');
                }}
              />

              <ExpansionSection
                lang={lang}
                settings={settings}
                onRegisterInterest={handleRegisterInterest}
              />

              <CatalogSection
                lang={lang}
                currency={currency}
                onChangeCurrency={setCurrency}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                sortBy={sortBy}
                onSortChange={setSortBy}
                products={filteredProducts}
                loading={loadingCatalog}
                compareIds={compareIds}
                compareWarning={compareWarning}
                onToggleCompare={handleToggleCompare}
                onOpenCompare={() => setCompareOpen(true)}
                onClearCompare={() => {
                  setCompareIds([]);
                  setCompareWarning(null);
                }}
                onViewDetails={setDetailProduct}
                onRequestPrice={handleRequestPrice}
              />

              <WhyChooseSection lang={lang} />

              <BrandsSection lang={lang} />

              <ContactSection
                lang={lang}
                currency={currency}
                selectedInquiryType={selectedInquiryType}
                selectedProduct={inquiryProduct}
                onClearSelectedProduct={() => setInquiryProduct(null)}
              />

              <LocationSection lang={lang} />
            </main>
          )}

          <Footer
            lang={lang}
            onSelectCategory={handleFooterCategory}
            onOpenLegal={setLegalDoc}
          />

          <ProductDetailModal
            product={detailProduct}
            lang={lang}
            currency={currency}
            onClose={() => setDetailProduct(null)}
            onInquire={handleRequestPrice}
          />

          <CompareModal
            open={compareOpen}
            products={comparedProducts}
            lang={lang}
            currency={currency}
            onClose={() => setCompareOpen(false)}
            onRemove={(id) =>
              setCompareIds((prev) => prev.filter((itemId) => itemId !== id))
            }
          />

          <LegalModal
            doc={legalDoc}
            lang={lang}
            onClose={() => setLegalDoc(null)}
          />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
