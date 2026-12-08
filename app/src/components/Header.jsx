import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useStore } from '../store';
import { Icon, EASE } from '../ui';
import { SCENTS, idsIn, img, mood } from '../data';
import Logo from '../Logo';

const NOTICES = [
  ['Wear nothing. Say everything.', '/shop'],
  ['The Luxury Collection: eau de parfum, ₹2,499', '/shop?collection=luxury'],
  ['Pick any three bottles as one set', '/bundle'],
];

function Notice() {
  const [[i, dir], set] = useState([0, 1]);
  const [hold, setHold] = useState(false);
  const step = d => set(([n]) => [(n + d + NOTICES.length) % NOTICES.length, d]);
  useEffect(() => {
    if (hold) return;
    const t = setInterval(() => step(1), 4500);
    return () => clearInterval(t);
  }, [hold]);
  const [text, to] = NOTICES[i];
  return (
    <div className="notice" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <button onClick={() => step(-1)} aria-label="Previous message"><Icon name="left" size={14} /></button>
      <div>
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.div key={i} initial={{ x: 40 * dir, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40 * dir, opacity: 0 }} transition={{ duration: 0.35 }}>
            <Link to={to}>{text}</Link>
          </motion.div>
        </AnimatePresence>
      </div>
      <button onClick={() => step(1)} aria-label="Next message"><Icon name="right" size={14} /></button>
    </div>
  );
}

const scentLinks = c => idsIn(c).map(id => [SCENTS[id].name, `/product/${id}`, img('m-' + id)]);
const MENUS = {
  Shop: {
    columns: [
      ['Things You Feel Later', scentLinks('later')],
      ['The Luxury Collection', scentLinks('luxury')],
      ['Browse', [['All eight', '/shop', img('p-loud')], ['Day', '/shop?time=Day', mood('still-here', 1)], ['Evening', '/shop?time=Evening', mood('after-midnight', 1)]]],
    ],
    feature: img('m-loud'),
  },
  Gifts: {
    columns: [
      ['To give', [['The Luxury Collection', '/shop?collection=luxury', img('set-holiday')], ['Second Date', '/product/second-date', img('m-second-date')], ['Still Here', '/product/still-here', img('m-still-here')]]],
      ['Make your own', [['Build a set of three', '/bundle', img('set-travel')]]],
    ],
    feature: img('set-holiday'),
  },
};

export default function Header({ pathname }) {
  const navigate = useNavigate();
  const { count, wishlist, panel, setPanel, bagRef } = useStore();
  const [menu, setMenu] = useState(null);
  const [preview, setPreview] = useState(null);
  const [top, setTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', y => {
    const prev = scrollY.getPrevious() ?? 0;
    setTop(y < 40);
    if (Math.abs(y - prev) > 2) setHidden(y > 500 && y > prev); // ignore sub-pixel jitter
  });
  useEffect(() => { setMenu(null); }, [pathname]);
  useEffect(() => { setPreview(null); }, [menu]);

  const overDark = pathname === '/' && top && !menu;
  const open = name => { setMenu(name); setHidden(false); };

  return (
    <>
      <Notice />
      <motion.header
        className={'site-header' + (overDark ? ' clear' : '') + (pathname === '/' ? ' overlay' : '')}
        animate={{ y: hidden && !menu && !panel ? '-100%' : '0%' }} transition={{ duration: 0.35, ease: EASE }}
        onMouseLeave={() => setMenu(null)}
        onKeyDown={e => e.key === 'Escape' && setMenu(null)}
      >
        <div className="bar">
          <button className="menu-btn" onClick={() => setPanel('menu')} aria-label="Open menu"><Icon name="menu" /></button>
          <nav aria-label="Main">
            {Object.keys(MENUS).map(name => (
              <button key={name} aria-expanded={menu === name} onMouseEnter={() => open(name)} onClick={() => (menu === name ? setMenu(null) : open(name))}>{name}</button>
            ))}
            <Link to="/quiz" onMouseEnter={() => setMenu(null)}>Scent quiz</Link>
            <Link to="/story" onMouseEnter={() => setMenu(null)}>Our story</Link>
          </nav>
          <Link className="wordmark" to="/" aria-label="ANON home"><Logo /></Link>
          <div className="tools">
            <button onClick={() => setPanel('search')} aria-label="Search"><Icon name="search" /></button>
            <button className="desk" onClick={() => setPanel('account')} aria-label="Account"><Icon name="user" /></button>
            <button className="desk badge-wrap" onClick={() => navigate('/wishlist')} aria-label={`Wishlist, ${wishlist.length} saved`}>
              <Icon name="heart" />{wishlist.length > 0 && <i>{wishlist.length}</i>}
            </button>
            <button ref={bagRef} className="badge-wrap" onClick={() => setPanel('bag')} aria-label={`Bag, ${count} items`}>
              <Icon name="bag" />
              {count > 0 && <motion.i key={count} initial={{ scale: 1.7 }} animate={{ scale: 1 }}>{count}</motion.i>}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menu && (
            <motion.div className="mega" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.4, ease: EASE }}>
              <motion.div className="mega-inner" key={menu} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                {MENUS[menu].columns.map(([title, items]) => (
                  <ul key={title}>
                    <li className="mega-title">{title}</li>
                    {items.map(([text, to, picture]) => (
                      <li key={text}><Link to={to} onMouseEnter={() => setPreview(picture)} onFocus={() => setPreview(picture)} onClick={() => setMenu(null)}>{text}</Link></li>
                    ))}
                  </ul>
                ))}
                <div className="mega-preview">
                  <AnimatePresence initial={false}>
                    <motion.img key={preview ?? MENUS[menu].feature} src={preview ?? MENUS[menu].feature} alt="" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} />
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {panel === 'menu' && (
          <motion.nav className="mobile-menu" data-scroll aria-label="Mobile" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ duration: 0.45, ease: EASE }}>
            <button onClick={() => setPanel(null)} aria-label="Close menu"><Icon name="close" /></button>
            {[['Shop all', '/shop'], ['Feel Later', '/shop?collection=later'], ['Luxury', '/shop?collection=luxury'], ['Build your own set', '/bundle'], ['Scent quiz', '/quiz'], ['Our story', '/story'], ['Wishlist', '/wishlist'], ['Help', '/help']].map(([text, to], i) => (
              <motion.div key={to} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                <Link to={to} onClick={() => setPanel(null)}>{text}</Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
