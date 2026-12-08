import './index.css';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import PromoBanner from './components/PromoBanner';
import CartDrawer, { type CartLine } from './components/CartDrawer';
import Footer from './components/Footer';
import AboutPage from './pages/About';
import type { MenuItem } from './data/menu';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function Shell() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = useCallback((item: MenuItem) => {
    setCart((prev) => {
      const ex = prev.find((l) => l.id === item.id);
      if (ex) return prev.map((l) => (l.id === item.id ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { ...item, qty: 1 }];
    });
  }, []);

  const inc = useCallback((id: string) => {
    setCart((p) => p.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)));
  }, []);

  const dec = useCallback((id: string) => {
    setCart((p) => p.flatMap((l) => (l.id === id ? (l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : []) : [l])));
  }, []);

  const remove = useCallback((id: string) => {
    setCart((p) => p.filter((l) => l.id !== id));
  }, []);

  const cartCount = useMemo(() => cart.reduce((s, l) => s + l.qty, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((s, l) => s + l.price * l.qty, 0), [cart]);

  const nav = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div dir="rtl" lang="ar" className="min-h-screen max-w-full overflow-x-hidden bg-[var(--color-bg)] text-[var(--color-fg)]">
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} onNav={nav} />
      <main className="max-w-full overflow-x-hidden">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero onOrder={() => nav('menu')} />
                <MenuSection onAdd={addToCart} />
                <PromoBanner />
              </>
            }
          />
          <Route path="/menu" element={<MenuSection onAdd={addToCart} standalone />} />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="*"
            element={
              <>
                <Hero onOrder={() => nav('menu')} />
                <MenuSection onAdd={addToCart} />
                <PromoBanner />
              </>
            }
          />
        </Routes>
      </main>
      <Footer />
      <CartDrawer open={cartOpen} lines={cart} onClose={() => setCartOpen(false)} onInc={inc} onDec={dec} onRemove={remove} />
      {cartCount > 0 && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-4 start-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-[var(--brand-red-dark)] bg-[var(--brand-red)] px-5 py-3 text-sm font-black text-white shadow-[0_3px_0_0_var(--brand-red-dark)] active:translate-y-[2px] active:shadow-none lg:hidden"
        >
          <ShoppingCart size={18} aria-hidden="true" />
          اطلب ({cartCount}) — {cartTotal} ج.م
        </button>
      )}
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Shell />
    </HashRouter>
  );
}