import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react';
import { Chips, Spin } from '../ui';
import { SCENTS, SCENT_IDS, cutout, mood } from '../data';
import { scrollToY } from '../App';
import WearChart, { COLORS, LAYERS, leadLayer } from './WearChart';

// Only the scents whose notes are in the deck. The numbers pick the photos for the heart and base.
const PHOTOS = { loud: [1, 2], someone: [2, 1], after: [2, 1], remember: [2, 4] };
const NOTED = SCENT_IDS.filter(id => PHOTOS[id]);
const WHEN = ['what you smell first', 'what people connect with you', 'what stays after you leave'];

// Scrolling through this section takes a scent from its opening to its base.
export default function WearScroll() {
  const ref = useRef(null);
  const [id, setId] = useState('loud');
  const [t, setT] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // The spring takes the steps out of wheel scrolling; `day` runs 0 to 1 across the section.
  const eased = useSpring(scrollYProgress, { stiffness: 130, damping: 30, restDelta: 0.0004 });
  const day = useTransform(eased, p => Math.min(1, Math.max(0, p * 1.08 - 0.04)));
  const scale = useTransform(day, [0, 1], [1, 1.1]);
  useMotionValueEvent(day, 'change', p => setT(Math.round(p * 240) / 20));

  const s = SCENTS[id];
  const lead = leadLayer(t);
  const notes = [s.top, s.heart, s.base];

  const jump = at => {
    const el = ref.current;
    const travel = el.offsetHeight - window.innerHeight;
    scrollToY(el.getBoundingClientRect().top + window.scrollY + ((at / 12 + 0.04) / 1.08) * travel);
  };

  return (
    <section className="wear" id="wear" ref={ref} style={{ '--tone': s.tone, '--accent': s.accent }}>
      <div className="wear-stick">
        <div className="wear-head">
          <h2>How it unfolds</h2>
          <p>Keep scrolling to watch a scent open, settle and stay.</p>
          <Chips tone="on-dark scroller" label="Choose a scent" value={id} onChange={setId} options={NOTED.map(k => [k, SCENTS[k].name])} />
        </div>
        <div className="wear-body">
          <div className="doorway">
            <motion.div className="layers-media" style={{ scale }}>
              {/* the studio backdrop for the opening, then the moods behind the heart and the base */}
              {PHOTOS[id].map((n, i) => <img key={id + n} src={mood(id, n)} alt="" style={{ opacity: lead === i + 1 ? 1 : 0 }} />)}
            </motion.div>
            <div className="dusk" style={{ opacity: (t / 12) * 0.35 }} />
            <Spin key={id} scent={id} still={cutout(id)} turn={day} className="on-stage" alt={`${s.name} bottle`} />
          </div>
          <div className="wear-info">
            <div className="clock"><strong>{LAYERS[lead]}</strong><span>{WHEN[lead]}</span></div>
            <p className="moment">{notes[lead].slice(0, 3).join(', ')}.</p>
            <WearChart t={t} />
            <div className="axis">{[[0, 'Just sprayed'], [12, 'Hours later']].map(([at, text]) => <button key={at} onClick={() => jump(at)}>{text}</button>)}</div>
            <div className="layers">
              {LAYERS.map((name, i) => (
                <div key={name} className={'layer' + (lead === i ? ' on' : '')} style={{ '--c': COLORS[i] }}>
                  <b>{name}</b>{notes[i].join(', ')}
                </div>
              ))}
            </div>
            <div className="wear-cta">
              <Link className="btn light" to={`/product/${id}`}>Shop {s.name}</Link>
              <span>Illustrative wear profile. Skin and weather change it.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
