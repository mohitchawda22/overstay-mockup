import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { byId } from './data';

const Store = createContext(null);
export const useStore = () => useContext(Store);

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const save = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private window */ }
};

export function StoreProvider({ children }) {
  const [lines, setLines] = useState(() => load('anon-bag', []).filter(l => l.productId ? byId(l.productId) : true));
  const [wishlist, setWishlist] = useState(() => load('anon-wish', []).filter(byId));
  const [panel, setPanel] = useState(null); // 'bag' | 'search' | 'account' | 'menu'
  const [toast, setToast] = useState(null);
  const [flights, setFlights] = useState([]);
  const timer = useRef();
  const bagRef = useRef(null);

  useEffect(() => save('anon-bag', lines), [lines]);
  useEffect(() => save('anon-wish', wishlist), [wishlist]);

  const notify = useCallback(message => {
    setToast(message);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const push = useCallback((line, qty = 1) => {
    setLines(all => all.some(l => l.key === line.key)
      ? all.map(l => l.key === line.key ? { ...l, qty: l.qty + qty } : l)
      : [...all, { ...line, qty }]);
  }, []);

  // Thumbnail flies from the button that was pressed into the bag, then the bag opens.
  const fly = useCallback((src, from) => {
    const to = bagRef.current?.getBoundingClientRect();
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!from || !to || still) { setPanel('bag'); return; }
    const start = from.getBoundingClientRect();
    setFlights(f => [...f, { id: Math.random(), src, start, to }]);
  }, []);

  const add = useCallback((product, { size = 0, qty = 1, from } = {}) => {
    const s = product.sizes[size];
    push({ key: `${product.id}:${size}`, productId: product.id, name: product.name, detail: `${product.format}, ${s.label}`, price: s.price, image: product.image }, qty);
    fly(product.image, from);
  }, [push, fly]);

  const addCustom = useCallback((line, from) => { push(line); fly(line.image, from); }, [push, fly]);

  const setQty = useCallback((key, qty) => {
    setLines(all => qty > 0 ? all.map(l => l.key === key ? { ...l, qty } : l) : all.filter(l => l.key !== key));
  }, []);

  const toggleWish = useCallback(id => {
    setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
  }, []);

  const value = useMemo(() => ({
    lines, add, addCustom, setQty, wishlist, toggleWish, panel, setPanel, notify, bagRef,
    count: lines.reduce((n, l) => n + l.qty, 0),
    subtotal: lines.reduce((n, l) => n + l.qty * l.price, 0),
  }), [lines, add, addCustom, setQty, wishlist, toggleWish, panel, notify]);

  return (
    <Store.Provider value={value}>
      {children}
      {flights.map(f => (
        <motion.img
          key={f.id} src={f.src} alt="" className="flight"
          initial={{ x: f.start.left + f.start.width / 2 - 40, y: f.start.top - 50, scale: 1, opacity: 1 }}
          animate={{ x: f.to.left + f.to.width / 2 - 40, y: f.to.top + f.to.height / 2 - 50, scale: 0.15, opacity: 0.6 }}
          transition={{ duration: 0.7, ease: [0.5, -0.2, 0.3, 1] }}
          onAnimationComplete={() => { setFlights(a => a.filter(x => x.id !== f.id)); setPanel('bag'); }}
        />
      ))}
      <AnimatePresence>
        {toast && (
          <motion.div className="toast" role="status" initial={{ opacity: 0, y: 20, x: '-50%' }} animate={{ opacity: 1, y: 0, x: '-50%' }} exit={{ opacity: 0, y: 12, x: '-50%' }}>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </Store.Provider>
  );
}
