import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Chips, Lines, ProductCard, EASE } from '../ui';
import { COLLECTIONS, PRODUCTS, SCENTS, SCENT_IDS, TIMES, cutout, idsIn } from '../data';

const BANNERS = {
  All: [SCENT_IDS, 'Eight fragrances, 100 ml each.', '#a7a3b3', false],
  later: [idsIn('later'), 'Four scents that feel like fragments.', '#d9c3c0', false],
  luxury: [idsIn('luxury'), 'Eau de parfum for the quiet moments.', '#4a1220', true],
};
const SORTS = [['featured', 'Featured'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['name', 'Name']];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const collection = params.get('collection') || 'All';
  const time = params.get('time') || 'All';
  const [sort, setSort] = useState('featured');

  const set = (key, value) => {
    const next = new URLSearchParams(params);
    value === 'All' ? next.delete(key) : next.set(key, value);
    setParams(next, { replace: true });
  };

  const list = PRODUCTS.filter(p => (collection === 'All' || p.collection === collection) && (time === 'All' || p.time === time));
  if (sort === 'low') list.sort((a, b) => a.sizes[0].price - b.sizes[0].price);
  if (sort === 'high') list.sort((a, b) => b.sizes[0].price - a.sizes[0].price);
  if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

  const [bottles, line, color, dark] = BANNERS[collection] || BANNERS.All;
  const title = collection !== 'All' ? COLLECTIONS[collection]?.name ?? 'Shop all' : time !== 'All' ? `${time} wear` : 'Shop all';

  return (
    <>
      <section className={'banner' + (dark ? ' dark' : '')} style={{ background: color }}>
        <div>
          <Lines as="h1" key={title} lines={[title]} eager delay={0.3} />
          <p>{line}</p>
        </div>
        <ul key={collection} className={bottles.length > 4 ? 'many' : ''}>
          {bottles.map((id, n) => (
            <motion.li key={id} className={SCENTS[id].collection} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + n * 0.07, duration: 0.9, ease: EASE }}>
              <img src={cutout(id)} alt={SCENTS[id].name} />
            </motion.li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="filters">
          <Chips label="Collection" value={collection} onChange={v => set('collection', v)} options={[['All', 'All'], ...Object.entries(COLLECTIONS).map(([k, c]) => [k, c.name])]} />
          <div className="filter-row">
            <Chips label="Time of day" value={time} onChange={v => set('time', v)} options={[['All', 'Any time'], ...TIMES]} />
            <label className="select">Sort
              <select value={sort} onChange={e => setSort(e.target.value)}>{SORTS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
            </label>
            <span className="found">{list.length} {list.length === 1 ? 'product' : 'products'}</span>
          </div>
        </div>

        <motion.div className="grid" layout>
          <AnimatePresence mode="popLayout">
            {list.map(p => (
              <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.4, ease: EASE }}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {!list.length && (
          <div className="empty">
            <p>Nothing matches those filters.</p>
            <button className="btn" onClick={() => setParams({})}>Clear filters</button>
          </div>
        )}
      </section>
    </>
  );
}
