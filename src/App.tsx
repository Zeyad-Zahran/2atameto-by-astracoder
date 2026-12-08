import { useCallback, useMemo, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import './index.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer, { type CartLine } from './components/CartDrawer';
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import About from './pages/About';
import type { MenuItem } from './data/menu';

type Page = 'home' | 'menu' | 'about';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = useCallback((item: MenuItem) => {
    setCart((prev) => {
      const ex = prev.find((l) => l.id === item.id);
      if (ex) return prev.map((l) => (l.id === item.id ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { ...item, qty: 1 }];
    });
    setCartOpen(true);
  }, []);

  const inc = useCallback((id: string) => {
    setCart((p) => p.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)));
  }, []);

  const dec = useCallback((id: string) => {
    setCart((p) =>
      p.flatMap((l) => (l.id === id ? (l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : []) : [l])),
    );
  }, []);

  const remove = useCallback((id: string) => {
    setCart((p) => p.filter((l) => l.id !== id));
  }, []);

  const cartCount = useMemo(() => cart.reduce((s, l) => s + l.qty, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((s, l) => s + l.price * l.qty, 0), [cart]);

  const navigate = useCallback((next: string) => {
    setPage(next as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div dir="rtl" lang="ar" className="min-h-screen bg-[#F0FDFA] text-[#134E4A] antialiased">
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} page={page} onNavigate={navigate} />

      <main className="min-h-[60vh]">
        {page === 'home' && <Home onOrder={() => navigate('menu')} onSeeMenu={() => navigate('menu')} />}
        {page === 'menu' && <MenuPage onAdd={addToCart} />}
        {page === 'about' && <About />}
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        lines={cart}
        onClose={() => setCartOpen(false)}
        onInc={inc}
        onDec={dec}
        onRemove={remove}
      />

      {cartCount > 0 && !cartOpen && (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="fixed bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#0891B2] px-6 py-3.5 text-sm font-black text-white shadow-2xl shadow-[#134E4A]/35 ring-4 ring-[#F0FDFA]/70 transition duration-200 hover:-translate-y-0.5 hover:bg-[#0E7490] active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          aria-label={`فتح السلة: ${cartCount} عنصر بإجمالي ${cartTotal} جنيه`}
        >
          <ShoppingBag size={17} aria-hidden="true" />
          <span className="wrap-anywhere">اطلب ({cartCount})</span>
          <span className="h-4 w-px bg-white/35" aria-hidden="true" />
          <span className="tabular-nums">{cartTotal} ج.م</span>
        </button>
      )}
    </div>
  );
}