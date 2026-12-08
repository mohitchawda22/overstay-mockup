import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../store';
import { Icon, Lines, EASE } from '../ui';
import { SCENTS, SCENT_IDS, img, money } from '../data';

const PRICE = 2950, WAS = 3750, SLOTS = 3;

export default function Bundle() {
  const { addCustom, notify } = useStore();
  const [picks, setPicks] = useState([]); // [{ key, id }]
  const full = picks.length === SLOTS;

  const pick = id => {
    if (full) return notify('Your box is full. Tap a bottle in the box to swap it.');
    setPicks(p => [...p, { key: Date.now(), id }]);
  };
  const buy = e => {
    const names = picks.map(p => SCENTS[p.id].name);
    addCustom({ key: 'bundle:' + picks.map(p => p.id).sort().join('+'), name: 'Your set of three', detail: names.join(', '), price: PRICE, image: img('set-travel') }, e.currentTarget);
    setPicks([]);
  };

  return (
    <section className="bundle">
      <div className="bundle-head">
        <Lines as="h1" lines={['Build your own set']} eager delay={0.3} />
        <p>Choose any three 15 ml sprays for {money(PRICE)}. Buy them one by one and it’s {money(WAS)}.</p>
      </div>
      <div className="bundle-body">
        <div className="bundle-options">
          {SCENT_IDS.map(id => {
            const n = picks.filter(p => p.id === id).length;
            return (
              <motion.button key={id} onClick={() => pick(id)} whileTap={{ scale: 0.97 }} className={n ? 'chosen' : ''}>
                <img src={img('p-' + id)} alt="" />
                <b>{SCENTS[id].name}</b>
                <small>{SCENTS[id].family}</small>
                <span>{n ? `${n} in box` : <><Icon name="plus" size={14} /> Add</>}</span>
              </motion.button>
            );
          })}
        </div>

        <aside className="tray">
          <h3>Your box</h3>
          <div className="slots">
            {Array.from({ length: SLOTS }, (_, i) => {
              const p = picks[i];
              return (
                <div key={i} className="slot">
                  <AnimatePresence mode="popLayout">
                    {p ? (
                      <motion.button
                        key={p.key} aria-label={`Remove ${SCENTS[p.id].name}`} onClick={() => setPicks(a => a.filter(x => x.key !== p.key))}
                        initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      >
                        <img src={img('p-' + p.id)} alt="" />
                        <span>{SCENTS[p.id].name}</span>
                        <i><Icon name="close" size={12} /></i>
                      </motion.button>
                    ) : <em key="empty">{i + 1}</em>}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          <div className="tray-meter"><motion.span animate={{ width: `${(picks.length / SLOTS) * 100}%` }} transition={{ duration: 0.5, ease: EASE }} /></div>
          <div className="total"><span>{full ? <>You save <b>{money(WAS - PRICE)}</b></> : `${SLOTS - picks.length} more to go`}</span><b>{money(PRICE)}</b></div>
          <button className="btn wide center" disabled={!full} onClick={buy}>Add set to bag</button>
        </aside>
      </div>
    </section>
  );
}
