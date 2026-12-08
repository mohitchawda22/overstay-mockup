import { useEffect, useLayoutEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { SearchPanel, AccountPanel } from './components/Panels';
import Chat from './components/Chat';
import Logo from './Logo';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Product from './pages/Product';
import Quiz from './pages/Quiz';
import Bundle from './pages/Bundle';
import { Wishlist, Story, Help, NotFound } from './pages/Info';
import { useStore } from './store';

let lenis = null;
export const scrollToId = id => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.4 });
  else el.scrollIntoView();
};
export const scrollToY = y => (lenis ? lenis.scrollTo(y, { duration: 1 }) : window.scrollTo(0, y));

export default function App() {
  const location = useLocation();
  const { panel, setPanel } = useStore();
  const reduced = useReducedMotion();

  // `shown` stays on the old page until the curtain has covered it.
  const [shown, setShown] = useState(location);
  const covering = !reduced && location.pathname !== shown.pathname;
  const page = covering ? shown : location;

  useEffect(() => {
    if (reduced) return;
    lenis = new Lenis({ lerp: 0.11, autoRaf: true, prevent: node => node.closest?.('[data-scroll]') });
    return () => { lenis.destroy(); lenis = null; };
  }, [reduced]);

  useEffect(() => { setPanel(null); }, [location.pathname, setPanel]);
  useEffect(() => { if (!covering) setShown(location); }, [location, covering]);
  useLayoutEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [page.pathname]);

  useEffect(() => {
    document.body.style.overflow = panel ? 'hidden' : '';
    if (lenis) panel ? lenis.stop() : lenis.start();
    const esc = e => e.key === 'Escape' && setPanel(null);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [panel, setPanel]);

  return (
    <>
      <a className="skip" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main').focus(); }}>Skip to content</a>
      <Header pathname={page.pathname} />
      <main id="main" tabIndex={-1}>
        <div key={page.pathname}>
          <Routes location={page}>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/bundle" element={<Bundle />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/story" element={<Story />} />
            <Route path="/help" element={<Help />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <Footer />
      <CartDrawer />
      <SearchPanel />
      <AccountPanel />
      <Chat />
      {!reduced && (
        <motion.div
          className="curtain" aria-hidden="true"
          initial={{ y: '0%' }} animate={{ y: covering ? '0%' : '-135%' }}
          transition={covering ? { duration: 0.45, ease: [0.65, 0, 0.35, 1] } : { duration: 0.75, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => { if (covering) setShown(location); }}
        >
          <Logo />
        </motion.div>
      )}
    </>
  );
}
