import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../store';
import { Accordion, Carousel, Chips, Heart, Icon, Lines, ProductCard, Spin, EASE } from '../ui';
import { PRODUCTS, SCENTS, byId, img, money } from '../data';
import WearChart, { COLORS } from '../home/WearChart';
import { NotFound } from './Info';

function Zoom({ src, alt }) {
  const [zoom, setZoom] = useState(null);
  const at = e => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  };
  return (
    <button
      className="zoom" aria-label={zoom ? 'Zoom out' : 'Zoom in'}
      onClick={e => setZoom(zoom ? null : at(e))} onMouseMove={e => zoom && setZoom(at(e))} onMouseLeave={() => setZoom(null)}
    >
      <img src={src} alt={alt} style={zoom ? { transform: 'scale(2.2)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined} />
    </button>
  );
}

function Gallery({ product }) {
  const { scent, id, format } = product;
  const perfume = format === 'Eau de parfum';
  const views = perfume
    ? [{ key: 'studio', src: product.image }, { key: 'spin', src: product.image }, { key: 'mood', src: img('m-' + scent) }, { key: 'detail', src: img('d-' + scent) }]
    : [{ key: 'studio', src: product.image }, ...(scent ? [{ key: 'mood', src: img('m-' + scent) }] : [{ key: 'scene', src: img(id === 'set-holiday' ? 'gift-banner' : 'lineup') }])];
  const [i, setI] = useState(0);
  const view = views[Math.min(i, views.length - 1)];

  return (
    <div className="gallery">
      <div className="thumbs">
        {views.map((v, n) => (
          <button key={v.key} aria-current={n === i} onClick={() => setI(n)} aria-label={v.key === 'spin' ? '360 degree view' : `${v.key} photo`}>
            <img src={v.src} alt="" />
            {v.key === 'spin' && <span>360°</span>}
          </button>
        ))}
      </div>
      <div className="stage">
        <AnimatePresence initial={false}>
          <motion.div key={view.key} className="stage-item" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}>
            {view.key === 'spin'
              ? <Spin scent={scent} still={product.image} intro interactive alt={`${product.name}, turn to see every side`} />
              : <Zoom src={view.src} alt={`${product.name} ${format}`} />}
          </motion.div>
        </AnimatePresence>
        {product.tag && <span className="tag">{product.tag}</span>}
      </div>
    </div>
  );
}

function Notes({ scent }) {
  const s = SCENTS[scent];
  const [t, setT] = useState(3);
  return (
    <section className="notes" style={{ background: s.tone }}>
      <div className="notes-copy">
        <Lines lines={['The story']} />
        <p>{s.story}</p>
      </div>
      <div className="notes-wear">
        <div className="clock"><strong>{t}h</strong><span>after spraying</span></div>
        <WearChart t={t} hours={s.hours} />
        <input type="range" min="0" max="12" value={t} onChange={e => setT(+e.target.value)} aria-label="Hours after spraying" />
        <div className="layers">
          {[['Opening', s.top], ['Heart', s.heart], ['Base', s.base]].map(([name, notes], i) => (
            <div key={name} className="layer on" style={{ '--c': COLORS[i] }}><b>{name}</b>{notes.join(', ')}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

function View({ product }) {
  const { add } = useStore();
  const [size, setSize] = useState(0);
  const [qty, setQty] = useState(1);
  const [stuck, setStuck] = useState(false);
  const buy = useRef(null);
  const s = product.sizes[size];
  const scent = product.scent && SCENTS[product.scent];

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(buy.current);
    return () => io.disconnect();
  }, []);

  const pair = product.scent && PRODUCTS.find(p => p.scent === product.scent && p.id !== product.id);
  const related = PRODUCTS.filter(p => p.id !== product.id && (p.format === product.format || p.family === product.family)).slice(0, 8);
  const put = e => add(product, { size, qty, from: e.currentTarget });

  const details = [
    scent && ['Fragrance notes', <p key="n">Opening: {scent.top.join(', ')}. Heart: {scent.heart.join(', ')}. Base: {scent.base.join(', ')}.</p>],
    ['How to use', <p key="u">{{ 'Eau de parfum': 'Spray on pulse points from a hand’s length away. Don’t rub.', 'Body milk': 'Smooth onto damp skin after a shower, then spray perfume on top.', 'Solid perfume': 'Warm with a fingertip and press behind ears and on wrists.', Candle: 'First burn two hours, until the wax melts edge to edge. Trim the wick to 5 mm.', 'Gift set': 'Everything arrives boxed. Add a note at checkout.' }[product.format]}</p>],
    ['Ingredients', <p key="i">The full ingredient list comes from the client’s product data.</p>],
    ['Shipping and returns', <p key="s">Free shipping over ₹1,999. Delivery in 3 to 6 working days. Sealed items can be returned within 14 days.</p>],
  ].filter(Boolean);

  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span><Link to={`/shop?format=${product.format}`}>{product.format}</Link><span>/</span><b>{product.name}</b>
      </nav>

      <section className="pdp">
        <Gallery product={product} />
        <div className="info">
          <div className="info-head">
            <Lines as="h1" lines={[product.name]} eager delay={0.3} />
            <Heart id={product.id} />
          </div>
          <p className="kind">{product.format}{product.family ? `, ${product.family.toLowerCase()}` : ''}</p>
          <p className="blurb">{scent ? scent.line : product.line}</p>
          <p className="big-price">{money(s.price)} {s.was && <s>{money(s.was)}</s>}</p>

          <Chips label="Size" value={size} onChange={setSize} options={product.sizes.map((x, i) => [i, x.label])} />

          <div className="buy" ref={buy}>
            <div className="stepper big">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Less"><Icon name="minus" size={16} /></button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => Math.min(9, q + 1))} aria-label="More"><Icon name="plus" size={16} /></button>
            </div>
            <button className="btn center grow" disabled={product.soldOut} onClick={put}>{product.soldOut ? 'Sold out' : 'Add to bag'}</button>
          </div>

          {pair && (
            <Link className="pair" to={`/product/${pair.id}`}>
              <img src={pair.image} alt="" />
              <span><small>Same scent, another way</small><b>{pair.format}</b></span>
              <Icon name="right" />
            </Link>
          )}
          <Accordion items={details} />
          <p className="reviews-slot">Ratings and reviews load here from your reviews app.</p>
        </div>
      </section>

      {product.scent && <Notes scent={product.scent} />}

      <section className="section">
        <div className="head"><Lines lines={['You might stay for']} /></div>
        <Carousel label="Related products">{related.map(p => <ProductCard key={p.id} product={p} />)}</Carousel>
      </section>

      <AnimatePresence>
        {stuck && !product.soldOut && (
          <motion.div className="sticky-buy" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 0.35, ease: EASE }}>
            <img src={product.image} alt="" />
            <div><b>{product.name}</b><small>{s.label}</small></div>
            <button className="btn" onClick={put}>Add to bag, {money(s.price * qty)}</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function Product() {
  const { id } = useParams();
  const product = byId(id);
  return product ? <View key={id} product={product} /> : <NotFound />;
}
