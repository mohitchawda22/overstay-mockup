import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../store';
import { Icon, EASE } from '../ui';
import { Drawer } from './CartDrawer';
import { COLLECTIONS, PRODUCTS, SCENTS, money } from '../data';

const haystack = p => {
  const s = SCENTS[p.scent];
  return [p.name, p.format, COLLECTIONS[p.collection].name, p.time, s.line, s.mood, s.feels, ...(s.top ? [...s.top, ...s.heart, ...s.base] : [])].join(' ').toLowerCase();
};

export function SearchPanel() {
  const { panel, setPanel } = useStore();
  const [q, setQ] = useState('');
  const input = useRef(null);
  const open = panel === 'search';
  useEffect(() => { if (open) { setQ(''); setTimeout(() => input.current?.focus(), 50); } }, [open]);

  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = words.length ? PRODUCTS.filter(p => words.every(w => haystack(p).includes(w))) : PRODUCTS;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPanel(null)} />
          <motion.div className="search" role="dialog" aria-modal="true" aria-label="Search" initial={{ y: '-100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.45, ease: EASE }}>
            <div className="search-field">
              <Icon name="search" size={28} />
              <input ref={input} value={q} onChange={e => setQ(e.target.value)} placeholder="Try “rose”, “vanilla” or “night”" aria-label="Search products" />
              <button onClick={() => setPanel(null)} aria-label="Close search"><Icon name="close" /></button>
            </div>
            <p className="search-note">{words.length ? `${results.length} found` : 'All fragrances'}</p>
            <div className="search-results" data-scroll>
              {results.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 8) * 0.04 }}>
                  <Link to={`/product/${p.id}`} onClick={() => setPanel(null)}>
                    <img src={p.image} alt="" />
                    <b>{p.name}</b>
                    <small>{p.format}</small>
                    <span>{money(p.sizes[0].price)}</span>
                  </Link>
                </motion.div>
              ))}
              {!results.length && <p>No match for “{q}”. Try a note like amber, rose or musk.</p>}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function AccountPanel() {
  const { panel, setPanel, notify } = useStore();
  return (
    <Drawer open={panel === 'account'} onClose={() => setPanel(null)} title="Sign in">
      <div className="drawer-body">
        <p>Get a one-time sign-in link by email. No password to remember.</p>
        <form className="stack" onSubmit={e => { e.preventDefault(); e.target.reset(); notify('Sign-in will be connected in development.'); }}>
          <input type="email" required placeholder="Email address" aria-label="Email address" />
          <button className="btn wide center">Email me a link</button>
        </form>
        <ul className="perks">
          <li>Track orders and returns</li>
          <li>Keep your wishlist on every device</li>
          <li>Early access to new scents</li>
        </ul>
      </div>
    </Drawer>
  );
}
