import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import Hero from '../home/Hero';
import WearScroll from '../home/WearScroll';
import { ArchReveal, Carousel, Chips, Lines, LoopVideo, ProductCard, EASE } from '../ui';
import { useStore } from '../store';
import { PRODUCTS, SCENTS, SCENT_IDS, byId, img, money, spinVideo } from '../data';

function Ticker() {
  const names = SCENT_IDS.map(id => SCENTS[id].name);
  return (
    <div className="ticker" aria-hidden="true">
      <div>
        {[0, 1].map(k => <p key={k}>{names.map(n => <span key={n}>{n}<i /></span>)}</p>)}
      </div>
    </div>
  );
}

const TABS = {
  Bestsellers: p => ['last-train', 'second-goodbye', 'milk-borrowed-shirt', 'set-discovery', 'borrowed-shirt', 'candle-last-train', 'solid-last-train', 'lights-out'].includes(p.id),
  Perfume: p => p.format === 'Eau de parfum',
  'Body and solid': p => p.format === 'Body milk' || p.format === 'Solid perfume',
  Candles: p => p.format === 'Candle',
};

function Shelf() {
  const [tab, setTab] = useState('Bestsellers');
  const list = PRODUCTS.filter(TABS[tab]);
  return (
    <section className="section shelf">
      <div className="head">
        <Lines lines={['Wear it your way']} />
        <Chips label="Choose a category" value={tab} onChange={setTab} options={Object.keys(TABS)} />
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35, ease: EASE }}>
          <Carousel label={tab}>{list.map(p => <ProductCard key={p.id} product={p} />)}</Carousel>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

function MilkFeature() {
  return (
    <section className="split">
      <ArchReveal src={img('milk-feature')} alt="Overstay body milk bottle with a solid perfume" />
      <div className="split-copy">
        <Lines lines={['Perfume,', 'moisturised in']} />
        <p>Body milk with the same scent as the bottle. No alcohol, soft on dry skin, and it gives your perfume something to hold on to.</p>
        <ul className="facts">
          <li><b>Layer first</b><span>Milk on damp skin, spray on top</span></li>
          <li><b>Three scents</b><span>Borrowed Shirt, Second Goodbye, Lights Out</span></li>
        </ul>
        <Link className="btn" to="/shop?format=Body milk">Shop body milk</Link>
      </div>
    </section>
  );
}

const MOODS = [
  ['Warm', 'm-last-train', 'Amber, leather, vanilla'],
  ['Fresh', 'm-window-seat', 'Salt, citrus, fig leaf'],
  ['Floral', 'm-second-goodbye', 'Rose, pepper, peony'],
];
function Moods() {
  const [on, setOn] = useState(0);
  return (
    <section className="section">
      <div className="head"><Lines lines={['What pulls you in?']} /></div>
      <div className="moods">
        {MOODS.map(([name, picture, notes], i) => (
          <Link key={name} to={`/shop?family=${name}`} className={'mood' + (on === i ? ' on' : '')} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
            <img src={img(picture)} alt="" loading="lazy" />
            <div><h3>{name}</h3><p>{notes}</p><span className="btn light small">Explore {name.toLowerCase()}</span></div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Gifts() {
  const sets = ['set-holiday', 'set-layering', 'set-travel', 'set-discovery'].map(byId);
  return (
    <section className="gifts">
      <div className="head">
        <div>
          <Lines lines={['The holiday edit']} />
          <p>Boxed, ribboned and ready to hand over.</p>
        </div>
        <Link className="btn ghost" to="/shop?format=Gift set">See all gift sets</Link>
      </div>
      <div className="gift-grid">
        {sets.map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: i * 0.1, duration: 0.8, ease: EASE }}>
            <ProductCard product={p} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Finder() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);
  return (
    <section className="finder" ref={ref}>
      <div className="finder-copy">
        <Lines lines={['Find your scent', 'in four taps']} />
        <p>Tell us where you wear it and what you reach for. We’ll point you to a bottle.</p>
        <Link className="btn" to="/quiz">Take the scent quiz</Link>
      </div>
      <motion.img src={img('lineup')} alt="All six Overstay perfumes in a line" style={{ x, scale: 1.14 }} loading="lazy" />
    </section>
  );
}

function BundleTeaser() {
  return (
    <section className="split reverse">
      <ArchReveal src={img('set-travel')} alt="Three travel-size Overstay perfumes with their box" />
      <div className="split-copy">
        <Lines lines={['Can’t pick one?', 'Take three.']} />
        <p>Choose any three 15 ml sprays. They come boxed together for {money(2950)} instead of {money(3750)}.</p>
        <Link className="btn" to="/bundle">Build your set</Link>
      </div>
    </section>
  );
}

const REELS = [
  ['last-train', 'Unboxing video'], ['second-goodbye', 'First spray reaction'], ['window-seat', 'Get ready with me'], ['lights-out', 'Layering routine'], ['spare-key', 'Creator review'], ['borrowed-shirt', 'Customer story'],
];
function Community() {
  return (
    <section className="section">
      <div className="head">
        <div>
          <Lines lines={['Worn out in the world']} />
          <p>Tag @overstay to be featured. These six slots take your creators’ videos.</p>
        </div>
      </div>
      <Carousel label="Community videos">
        {REELS.map(([id, caption]) => (
          <Link key={id} to={`/product/${id}`} className="reel" draggable={false} style={{ background: SCENTS[id].tone }}>
            <LoopVideo className="reel-video" src={spinVideo(id)} poster={img('p-' + id)} label={`${SCENTS[id].name} turning`} />
            <div><small>Video slot</small><b>{caption}</b><span>{SCENTS[id].name}</span></div>
          </Link>
        ))}
      </Carousel>
    </section>
  );
}

function Word({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.13, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}
function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = 'The last train home. A shirt you never gave back. A goodbye that took two tries. We make perfume for the part of the night that follows you.'.split(' ');
  return (
    <section className="manifesto">
      <p ref={ref}>
        {words.map((w, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}
      </p>
      <Link className="btn" to="/story">Read our story</Link>
    </section>
  );
}

function Promises() {
  const { notify } = useStore();
  return (
    <div className="promises">
      <div><b>Free shipping</b><span>On orders over ₹1,999</span></div>
      <div><b>Try before you open</b><span>A sample comes with every bottle</span></div>
      <div><b>Easy returns</b><span>14 days on sealed bottles</span></div>
      <div onClick={() => notify('UPI, cards, net banking and cash on delivery are planned.')}><b>Pay your way</b><span>UPI, cards or cash on delivery</span></div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Shelf />
      <WearScroll />
      <MilkFeature />
      <Moods />
      <Gifts />
      <Finder />
      <BundleTeaser />
      <Community />
      <Manifesto />
      <Promises />
    </>
  );
}
