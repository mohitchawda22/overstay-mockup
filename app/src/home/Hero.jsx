import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Icon, Lines, EASE } from '../ui';
import { heroVideo, img } from '../data';

const SLIDES = [
  {
    key: 'stay', title: ['You left.', 'It stayed.'],
    text: 'Eau de parfum made to outlast the goodbye. Six scents, each named for a moment you didn’t want to end.',
    actions: [['Shop the six', '/shop?format=Eau de parfum'], ['Find your scent', '/quiz']],
    image: 'hero-poster', mobile: 'hero-mobile', video: true, color: '#3a0c18',
  },
  {
    key: 'gift', title: ['Give the part', 'that lingers.'],
    text: 'Holiday gift sets, boxed and ribboned. Save up to 21% on perfume, body milk and travel sprays.',
    actions: [['Shop gift sets', '/shop?format=Gift set'], ['Build your own', '/bundle']],
    image: 'gift-banner', mobile: 'set-holiday', color: '#4a1220',
  },
];
const SECONDS = 9;

export default function Hero() {
  const ref = useRef(null);
  const video = useRef(null);
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [wide] = useState(() => matchMedia('(min-width: 761px)').matches); // phones get the still, not the video
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const slide = SLIDES[i];

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    playing ? v.play().catch(() => {}) : v.pause();
  }, [playing, i]);

  return (
    <section className="hero" ref={ref} style={{ background: slide.color }} aria-roledescription="carousel">
      <motion.div className="hero-media" style={reduced ? undefined : { y }}>
        <AnimatePresence initial={false}>
          <motion.div key={slide.key} className="hero-slide" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2, ease: EASE }}>
            <img className="wide-only" src={img(slide.image)} alt="" />
            <img className="narrow-only" src={img(slide.mobile)} alt="" />
            {slide.video && wide && <video className="wide-only" ref={video} src={heroVideo} muted loop playsInline autoPlay={!reduced} preload="auto" />}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <motion.div className="hero-copy" style={{ opacity: fade }} key={slide.key}>
        <Lines as="h1" lines={slide.title} eager delay={0.5} />
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}>{slide.text}</motion.p>
        <motion.div className="actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95, duration: 0.8 }}>
          {slide.actions.map(([text, to], n) => <Link key={text} className={'btn ' + (n ? 'ghost' : 'light')} to={to}>{text}</Link>)}
        </motion.div>
      </motion.div>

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
