import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../store';
import { Icon, Lines, EASE } from '../ui';
import { COLLECTIONS, SCENTS, SCENT_IDS, byId, img, money } from '../data';

const SLOTS = 3;
const priceOf = id => byId(id).sizes[0].price;

export default function Bundle() {
  const { addCustom, notify } = useStore();
  const [picks, setPicks] = useState([]); // [{ key, id }]
  const full = picks.length === SLOTS;
  const total = picks.reduce((n, p) => n + priceOf(p.id), 0);

  const pick = id => {
    if (full) return notify('Your box is full. Tap a bottle in the box to swap it.');
    setPicks(p => [...p, { key: Date.now(), id }]);
  };
  const buy = e => {
    const names = picks.map(p => SCENTS[p.id].name);
    addCustom({ key: 'bundle:' + picks.map(p => p.id).sort().join('+'), name: 'Your set of three', detail: names.join(', '), price: total, image: img('p-' + picks[0].id) }, e.currentTarget);
    setPicks([]);
  };

  return (
    <section className="bundle">
      <div className="bundle-head">
        <Lines as="h1" lines={['Build your own set']} eager delay={0.3} />
        <p>Choose any three 100 ml bottles, from either collection.</p>
      </div>
      <div className="bundle-body">
        <div className="bundle-options">
          {SCENT_IDS.map(id => {
            const n = picks.filter(p => p.id === id).length;
            return (
              <motion.button key={id} onClick={() => pick(id)} whileTap={{ scale: 0.97 }} className={n ? 'chosen' : ''}>
                <img src={img('p-' + id)} alt="" />
                <b>{SCENTS[id].name}</b>
                <small>{COLLECTIONS[SCENTS[id].collection].short}, {money(priceOf(id))}</small>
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
          <div className="total"><span>{full ? 'Your three' : `${SLOTS - picks.length} more to go`}</span><b>{money(total)}</b></div>
          <button className="btn wide center" disabled={!full} onClick={buy}>Add set to bag</button>
        </aside>
      </div>
    </section>
  );
}
