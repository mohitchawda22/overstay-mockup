import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import Hero from '../home/Hero';
import WearScroll from '../home/WearScroll';
import { ArchReveal, Carousel, Chips, Lines, LoopVideo, ProductCard, EASE } from '../ui';
import { useStore } from '../store';
import { BRAND, COLLECTIONS, PRODUCTS, SCENTS, SCENT_IDS, TIMES, byId, cutout, idsIn, img, mood, money, turnVideo } from '../data';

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
  'All eight': () => true,
  'Feel Later': p => p.collection === 'later',
  Luxury: p => p.collection === 'luxury',
};

function Shelf() {
  const [tab, setTab] = useState('All eight');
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

// Which mood photo sits behind each scent.
const PHOTO = { loud: 2, someone: 2, after: 2, remember: 2, 'still-here': 1, 'second-date': 1, 'slow-burn': 3, 'after-midnight': 1 };

// Four arches, one per scent: the open one shows the bottle and the line written on it.
function Fragments() {
  const [on, setOn] = useState(0);
  const c = COLLECTIONS.later;
  return (
    <section className="section">
      <div className="head">
        <div>
          <Lines lines={['Things you feel later']} />
          <p>{c.intro}</p>
        </div>
        <Link className="btn" to="/shop?collection=later">Shop the four</Link>
      </div>
      <div className="moods">
        {idsIn('later').map((id, i) => (
          <Link key={id} to={`/product/${id}`} className={'mood' + (on === i ? ' on' : '')} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
            <img className="photo" src={mood(id, PHOTO[id])} alt="" loading="lazy" />
            <img className="bottle" src={cutout(id)} alt="" loading="lazy" />
            <div><h3>{SCENTS[id].name}</h3><p>{SCENTS[id].line}</p><span className="btn light small">Shop, {money(c.price)}</span></div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// The luxury scents are split by time of day, so the whole section turns from day to evening.
function Luxury() {
  const { add } = useStore();
  const [time, setTime] = useState('Day');
  return (
    <section className={'luxe ' + time.toLowerCase()}>
      <div className="head">
        <div>
          <Lines lines={['The Luxury Collection']} />
          <p>{COLLECTIONS.luxury.intro}</p>
        </div>
        <Chips tone={time === 'Evening' ? 'on-dark' : ''} label="Time of day" value={time} onChange={setTime} options={TIMES} />
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={time} className="luxe-grid" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4, ease: EASE }}>
          {idsIn('luxury').filter(id => SCENTS[id].time === time).map(id => (
            <article key={id}>
              <Link className="luxe-media" to={`/product/${id}`} aria-label={SCENTS[id].name}>
                <img className="photo" src={mood(id, PHOTO[id])} alt="" loading="lazy" />
                <img className="bottle" src={cutout(id)} alt="" loading="lazy" />
              </Link>
              <h3>{SCENTS[id].name}</h3>
              <p>{SCENTS[id].feels}</p>
              <button className={'btn' + (time === 'Evening' ? ' light' : '')} onClick={e => add(byId(id), { from: e.currentTarget })}>Add to bag<span>{money(COLLECTIONS.luxury.price)}</span></button>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>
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
      <motion.img src={img('lineup')} alt="All eight ANON fragrances in a line" style={{ x, scale: 1.14 }} loading="lazy" />
    </section>
  );
}

function BundleTeaser() {
  return (
    <section className="split reverse">
      <ArchReveal src={img('set-travel')} alt="Loud, Second Date and Remember bottles" />
      <div className="split-copy">
        <Lines lines={['Can’t pick one?', 'Take three.']} />
        <p>Choose any three bottles, from either collection, and add them to your bag in one go.</p>
        <Link className="btn" to="/bundle">Build your set</Link>
      </div>
    </section>
  );
}

const REELS = [
  ['loud', 'Unboxing video'], ['second-date', 'First spray reaction'], ['still-here', 'Get ready with me'], ['after-midnight', 'Night-out diary'], ['someone', 'Creator review'], ['slow-burn', 'Customer story'], ['after', 'Wear test'], ['remember', 'Gift reveal'],
];
function Community() {
  return (
    <section className="section">
      <div className="head">
        <div>
          <Lines lines={['Worn out in the world']} />
          <p>These slots take your creators’ videos. For now each bottle takes a turn.</p>
        </div>
      </div>
      <Carousel label="Community videos">
        {REELS.map(([id, caption]) => (
          <Link key={id} to={`/product/${id}`} className="reel" draggable={false} style={{ background: SCENTS[id].tone }}>
            <LoopVideo className="reel-video" src={turnVideo(id)} poster={img('m-' + id)} label={`${SCENTS[id].name} bottle turning`} />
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
  const words = `Some people enter a room quietly and still become the only thing anyone remembers. ${BRAND.closing}`.split(' ');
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
  return (
    <div className="promises">
      <div><b>Eight fragrances</b><span>In two collections</span></div>
      <div><b>100 ml bottles</b><span>From {money(COLLECTIONS.later.price)}</span></div>
      <div><b>Eau de parfum</b><span>The Luxury Collection, {money(COLLECTIONS.luxury.price)}</span></div>
      <div><b>Not sure yet?</b><span><Link className="inline" to="/quiz">Find yours in four taps</Link></span></div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Shelf />
      <Fragments />
      <WearScroll />
      <Luxury />
      <Finder />
      <BundleTeaser />
      <Community />
      <Manifesto />
      <Promises />
    </>
  );
}
