import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useStore } from './store';
import { money, notesOf, spinFrames } from './data';

export const EASE = [0.22, 0.8, 0.2, 1];

const icons = {
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>,
  user: <><circle cx="12" cy="8.5" r="3.8" /><path d="M4.5 20.5c1-4 4-6 7.5-6s6.500 2 7.500 6" /></>,
  bag: <><path d="M5 8h14l-1 12.5H6z" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></>,
  heart: <path d="M12 20S3.5 14.8 3.500 9A4.4 4.4 0 0 1 12 6.8 4.4 4.4 0 0 1 20.5 9C20.5 14.800 12 20 12 20z" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  left: <path d="m14.500 5-7 7 7 7" />,
  right: <path d="m9.500 5 7 7-7 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  pause: <path d="M9 6v12M15 6v12" />,
  play: <path d="m8 5.5 11 6.5-11 6.500z" />,
  menu: <path d="M3.500 8h17M3.500 16h17" />,
  chat: <path d="M4 5h16v11H11l-5 4v-4H4z" />,
  rotate: <><path d="M4 12c0-2.500 3.600-4.500 8-4.500s8 2 8 4.500-3.600 4.500-8 4.500" /><path d="m14 14-2.500 2.500L14 19" /></>,
};
export const Icon = ({ name, size = 22, fill }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
);

/* Headline that rises out of a mask, one line at a time. */
export function Lines({ as: Tag = 'h2', lines, className, delay = 0, eager }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const show = eager || inView;
  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span className="mask" key={line}>
          <motion.span initial={{ y: '112%' }} animate={{ y: show ? '0%' : '112%' }} transition={{ duration: 0.9, delay: delay + i * 0.1, ease: EASE }}>{line}</motion.span>
          {' '}
        </span>
      ))}
    </Tag>
  );
}

/* Image that is uncovered through a doorway-shaped opening. */
export function ArchReveal({ src, alt, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  return (
    <div ref={ref} className={'arch-reveal ' + className}>
      <motion.img
        src={src} alt={alt}
        initial={{ clipPath: 'inset(100% 18% 0% 18% round 50% 50% 0 0)', scale: 1.18 }}
        animate={inView ? { clipPath: 'inset(0% 0% 0% 0% round 0% 0% 0 0)', scale: 1 } : undefined}
        transition={{ duration: 1.3, ease: EASE }}
      />
    </div>
  );
}

export function Heart({ id }) {
  const { wishlist, toggleWish } = useStore();
  const on = wishlist.includes(id);
  return (
    <motion.button
      className={'heart' + (on ? ' on' : '')} whileTap={{ scale: 0.7 }} aria-pressed={on}
      aria-label={on ? 'Remove from wishlist' : 'Save to wishlist'}
      onClick={e => { e.preventDefault(); e.stopPropagation(); toggleWish(id); }}
    >
      <Icon name="heart" size={18} fill={on} />
    </motion.button>
  );
}

export function ProductCard({ product }) {
  const { add } = useStore();
  const [size, setSize] = useState(0);
  const s = product.sizes[size];
  return (
    <article className="card">
      <div className="card-media">
        <Link to={`/product/${product.id}`} draggable={false} aria-label={`${product.name}, ${product.format}`}>
          <img src={product.image} alt="" loading="lazy" draggable={false} />
          {product.hover && <img className="alt" src={product.hover} alt="" loading="lazy" draggable={false} />}
        </Link>
        {product.tag && <span className="tag">{product.tag}</span>}
        <Heart id={product.id} />
        {product.sizes.length > 1 && (
          <div className="quick" role="group" aria-label="Size">
            {product.sizes.map((x, i) => <button key={x.label} aria-pressed={i === size} onClick={() => setSize(i)}>{x.label}</button>)}
          </div>
        )}
      </div>
      <Link to={`/product/${product.id}`} draggable={false} className="card-text">
        <h3>{product.name}</h3>
        <span className="kind">{product.format}</span>
        <p>{notesOf(product)}</p>
      </Link>
      <button className="btn wide" disabled={product.soldOut} onClick={e => add(product, { size, from: e.currentTarget })}>
        {product.soldOut ? 'Sold out' : <>Add to bag<span>{s.was && <s>{money(s.was)}</s>} {money(s.price)}</span></>}
      </button>
    </article>
  );
}

/* Native scrolling rail with arrows, mouse drag and a progress bar. */
export function Carousel({ children, label }) {
  const rail = useRef(null);
  const drag = useRef(null);
  const [state, setState] = useState({ at: 0, size: 1, start: true, end: false });
  const measure = useCallback(() => {
    const r = rail.current; if (!r) return;
    const max = r.scrollWidth - r.clientWidth;
    setState({ size: r.clientWidth / r.scrollWidth, at: max ? r.scrollLeft / max : 0, start: r.scrollLeft < 4, end: r.scrollLeft > max - 4 });
  }, []);
  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure); ro.observe(rail.current);
    return () => ro.disconnect();
  }, [measure, children]);

  const go = dir => rail.current.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: 'smooth' });
  const settle = useRef();
  const down = e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    clearTimeout(settle.current);
    drag.current = { x: e.clientX, left: rail.current.scrollLeft, moved: false, last: e.clientX, at: e.timeStamp, speed: 0 };
  };
  const move = e => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) { d.moved = true; rail.current.classList.add('dragging'); }
    if (!d.moved) return;
    rail.current.scrollLeft = d.left - dx;
    d.speed = (e.clientX - d.last) / Math.max(1, e.timeStamp - d.at);
    d.last = e.clientX; d.at = e.timeStamp;
  };
  const up = () => {
    const d = drag.current, r = rail.current;
    drag.current = null;
    if (!d?.moved || !r) return;
    const swallow = e => { e.preventDefault(); e.stopPropagation(); };
    r.addEventListener('click', swallow, { capture: true, once: true });
    setTimeout(() => r.removeEventListener('click', swallow, { capture: true }), 0);
    // Carry the throw forward, then glide to the nearest card before snapping is switched back on.
    const step = r.children[0].offsetWidth + parseFloat(getComputedStyle(r).columnGap || 0);
    const aim = Math.round((r.scrollLeft - d.speed * 260) / step) * step;
    r.scrollTo({ left: Math.max(0, Math.min(aim, r.scrollWidth - r.clientWidth)), behavior: 'smooth' });
    settle.current = setTimeout(() => r.classList.remove('dragging'), 600);
  };

  return (
    <div className="carousel" aria-label={label}>
      <div className="rail" ref={rail} onScroll={measure} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up}>
        {children}
      </div>
      <div className="rail-controls">
        <div className="progress"><span style={{ width: `${state.size * 100}%`, left: `${state.at * (1 - state.size) * 100}%` }} /></div>
        <button onClick={() => go(-1)} disabled={state.start} aria-label="Previous"><Icon name="left" /></button>
        <button onClick={() => go(1)} disabled={state.end} aria-label="Next"><Icon name="right" /></button>
      </div>
    </div>
  );
}

/* 360 degree bottle. `turn` (a motion value, 1 = one full turn) drives it from outside,
   `intro` spins it once when it appears, each new `again` spins it once more,
   and `interactive` lets it be dragged. With no `scent` only the still shows. */
export function Spin({ scent, still, turn, intro = false, delay = 0.5, again = 0, interactive = false, className = '', alt = '' }) {
  const root = useRef(null);
  const canvas = useRef(null);
  const images = useRef([]);
  const pos = useRef(0);
  const drag = useRef(null);
  const spinning = useRef(null);
  const [loaded, setLoaded] = useState(null);
  const ready = !!scent && loaded === scent;
  const reduced = useReducedMotion();
  const inView = useInView(root, { margin: '200px' });
  const [wanted, setWanted] = useState(false);
  useEffect(() => { if (inView) setWanted(true); }, [inView]);

  const draw = useCallback(f => {
    pos.current = f;
    const c = canvas.current, im = images.current[((Math.round(f) % 36) + 36) % 36];
    if (!c || !im?.naturalWidth) return;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.drawImage(im, 0, 0, c.width, c.height);
  }, []);

  const stop = () => { spinning.current?.stop(); spinning.current = null; };
  const spinOnce = useCallback(wait => {
    stop();
    spinning.current = animate(0, 36, {
      duration: 2.8, delay: wait, ease: [0.45, 0, 0.2, 1], onUpdate: draw,
      onComplete: () => { spinning.current = null; },
    });
  }, [draw]);

  useEffect(() => {
    if (!wanted || !scent) return;
    let alive = true;
    const list = spinFrames(scent).map(src => { const i = new Image(); i.src = src; return i; });
    Promise.all(list.map(i => i.decode())).then(() => {
      if (!alive) return;
      images.current = list; draw(turn ? turn.get() * 36 : 0); setLoaded(scent);
    }).catch(() => { /* frames missing: the still image stays */ });
    return () => { alive = false; };
  }, [scent, wanted, draw]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => turn?.on('change', v => draw(v * 36)), [turn, draw]);

  useEffect(() => {
    if (!ready || !intro || reduced) return;
    spinOnce(delay);
    return stop;
  }, [ready, intro, reduced, spinOnce]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (ready && again && !reduced && !spinning.current) spinOnce(0);
  }, [again]); // eslint-disable-line react-hooks/exhaustive-deps

  const handlers = interactive ? {
    onPointerDown: e => { stop(); drag.current = { x: e.clientX, from: pos.current }; e.currentTarget.setPointerCapture(e.pointerId); },
    onPointerMove: e => { if (drag.current) draw(drag.current.from + (e.clientX - drag.current.x) / 9); },
    onPointerUp: () => { drag.current = null; },
    onPointerCancel: () => { drag.current = null; },
    onKeyDown: e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault(); stop(); draw(Math.round(pos.current) + (e.key === 'ArrowLeft' ? -1 : 1));
    },
    tabIndex: 0,
  } : {};

  return (
    <div ref={root} className={'spin ' + className + (ready ? ' ready' : '') + (interactive ? ' grab' : '')}>
      <img src={still} alt={alt} draggable={false} />
      <canvas ref={canvas} width="560" height="700" role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} {...handlers} />
      {interactive && ready && <span className="spin-hint"><Icon name="rotate" size={18} /> Drag to turn</span>}
    </div>
  );
}

/* Looping clip that only plays while it is on screen. */
export function LoopVideo({ src, poster, className, label }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { margin: '100px' });
  useEffect(() => {
    if (!ref.current) return;
    inView && !reduced ? ref.current.play().catch(() => {}) : ref.current.pause();
  }, [inView, reduced]);
  return <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} />;
}

export function Accordion({ items, initial = -1 }) {
  const [open, setOpen] = useState(initial);
  return (
    <div className="accordion">
      {items.map(([title, body], i) => (
        <div key={title}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {title}<Icon name={open === i ? 'minus' : 'plus'} size={18} />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} style={{ overflow: 'hidden' }}>
                <div className="accordion-body">{body}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function Chips({ options, value, onChange, label, tone = '' }) {
  return (
    <div className={'chips ' + tone} role="group" aria-label={label}>
      {options.map(o => {
        const [v, text] = Array.isArray(o) ? o : [o, o];
        return <button key={v} className="chip" aria-pressed={v === value} onClick={() => onChange(v)}>{text}</button>;
      })}
    </div>
  );
}
