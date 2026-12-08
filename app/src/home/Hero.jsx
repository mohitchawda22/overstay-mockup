import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Icon, Lines, Spin, EASE } from '../ui';
import { SCENTS, cutout, idsIn } from '../data';

// One slide per collection: the headline on top, its four bottles standing underneath.
const SLIDES = [
  {
    key: 'later', title: ['Wear nothing.', 'Say everything.'],
    text: 'Eight fragrances for the things you feel later. Each one named for a moment that stayed.',
    actions: [['Shop all eight', '/shop'], ['Find your scent', '/quiz']],
    color: '#3a0c18',
  },
  {
    key: 'luxury', title: ['Some nights', 'stay.'],
    text: 'The Luxury Collection. Four eau de parfum for the quiet moments, two for day and two for evening.',
    actions: [['Shop Luxury', '/shop?collection=luxury'], ['Build your own set', '/bundle']],
    color: '#17233f',
  },
];
const SECONDS = 9;

// Phones keep still photos: four sets of frames are more than they need to hold.
const LARGE = '(min-width: 900px) and (hover: hover)';

function Bottle({ id, n }) {
  const [again, setAgain] = useState(0);
  const large = window.matchMedia(LARGE).matches;
  return (
    <Link to={`/product/${id}`} onMouseEnter={() => setAgain(a => a + 1)}>
      <div className="cell">
        <Spin className="fit" scent={large ? id : null} still={cutout(id)} intro delay={0.9 + n * 0.18} again={again} />
      </div>
      <span>{SCENTS[id].name}</span>
    </Link>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const slide = SLIDES[i];

  return (
    <section className={'hero' + (playing ? '' : ' still')} ref={ref} style={{ background: slide.color }} aria-roledescription="carousel">
      <AnimatePresence mode="wait">
        <motion.div key={slide.key} className="hero-stage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <motion.div className="hero-copy" style={{ opacity: fade }}>
            <Lines as="h1" lines={slide.title} eager delay={0.3} />
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}>{slide.text}</motion.p>
          </motion.div>

          <motion.ul className={'hero-bottles ' + slide.key} style={reduced ? undefined : { y }}>
            {idsIn(slide.key).map((id, n) => (
              <motion.li key={id} initial={{ opacity: 0, y: 90 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + n * 0.12, duration: 1, ease: EASE }}>
                <Bottle id={id} n={n} />
              </motion.li>
            ))}
          </motion.ul>

          <motion.div className="actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}>
            {slide.actions.map(([text, to], n) => <Link key={text} className={'btn ' + (n ? 'ghost' : 'light')} to={to}>{text}</Link>)}
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <div className="hero-controls">
        {SLIDES.map((s, n) => (
          <button key={s.key} onClick={() => setI(n)} aria-current={n === i} aria-label={`Show slide ${n + 1}`}>
            <i>
              {n === i && (
                <b
                  key={i} className="timer"
                  style={{ animationDuration: `${SECONDS}s`, animationPlayState: playing ? 'running' : 'paused' }}
                  onAnimationEnd={() => setI((i + 1) % SLIDES.length)}
                />
              )}
            </i>
          </button>
        ))}
        <button className="play" onClick={() => setPlaying(p => !p)} aria-label={playing ? 'Pause' : 'Play'}><Icon name={playing ? 'pause' : 'play'} size={16} /></button>
      </div>
    </section>
  );
}
