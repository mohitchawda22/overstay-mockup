import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react';
import { Chips, Spin } from '../ui';
import { SCENTS, SCENT_IDS, img } from '../data';
import { scrollToY } from '../App';
import WearChart, { COLORS, leadLayer } from './WearChart';

// Scrolling through this section moves the clock from 0 to 12 hours and turns the bottle.
export default function WearScroll() {
  const ref = useRef(null);
  const [id, setId] = useState('last-train');
  const [t, setT] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // The spring takes the steps out of wheel scrolling; `day` runs 0 to 1 across the section.
  const eased = useSpring(scrollYProgress, { stiffness: 130, damping: 30, restDelta: 0.0004 });
  const day = useTransform(eased, p => Math.min(1, Math.max(0, p * 1.08 - 0.04)));
  useMotionValueEvent(day, 'change', p => setT(Math.round(p * 240) / 20));

  const s = SCENTS[id];
  const lead = leadLayer(t, s.hours);
  const shownT = Math.round(t * 4) / 4;
  const whole = Math.floor(shownT), mins = Math.round((shownT - whole) * 60);
  const pair = notes => `${notes[0]} and ${notes[1].toLowerCase()}`;
  const moment = t > s.hours
    ? `Mostly gone from skin. Your collar still remembers the ${s.base[0].toLowerCase()}.`
    : [
      `${pair(s.top)}. This is what people notice as you walk in.`,
      `${pair(s.heart)}. The scent people will connect with you.`,
      `${pair(s.base)}. Quiet now, close to the skin, still there.`,
    ][lead];

  const jump = hours => {
    const el = ref.current;
    const travel = el.offsetHeight - window.innerHeight;
    scrollToY(el.getBoundingClientRect().top + window.scrollY + ((hours / 12 + 0.04) / 1.08) * travel);
  };

  return (
    <section className="wear" id="wear" ref={ref} style={{ '--tone': s.tone, '--accent': s.accent }}>
      <div className="wear-stick">
        <div className="wear-head">
          <h2>How long it stays</h2>
          <p>Keep scrolling. Each turn of the bottle is a few hours on your skin.</p>
          <Chips tone="on-dark scroller" label="Choose a scent" value={id} onChange={setId} options={SCENT_IDS.map(k => [k, SCENTS[k].name])} />
        </div>
        <div className="wear-body">
          <div className="doorway">
            <Spin scent={id} still={img('p-' + id)} turn={day} alt={`${s.name} bottle`} />
            <div className="dusk" style={{ opacity: (t / 12) * 0.45 }} />
          </div>
          <div className="wear-info">
            <div className="clock"><strong>{whole}h{mins ? <small>{mins}</small> : null}</strong><span>{t === 0 ? 'just sprayed' : 'after spraying'}</span></div>
            <p className="moment">{moment}</p>
            <WearChart t={t} hours={s.hours} />
            <div className="axis">{[0, 3, 6, 9, 12].map(h => <button key={h} onClick={() => jump(h)}>{h === 0 ? 'Spray' : h + 'h'}</button>)}</div>
            <div className="layers">
              {[['Opening', 'First hour', s.top], ['Heart', 'Hours 1 to 3', s.heart], ['Base', `Up to ${s.hours} hours`, s.base]].map(([name, when, notes], i) => (
                <div key={name} className={'layer' + (t <= s.hours && lead === i ? ' on' : '')} style={{ '--c': COLORS[i] }}>
                  <b>{name}</b><small>{when}</small>{notes.join(', ')}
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
