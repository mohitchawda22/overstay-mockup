import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Chips, Lines, ProductCard, EASE } from '../ui';
import { FAMILIES, FORMATS, PRODUCTS, img } from '../data';

const BANNERS = {
  'Eau de parfum': ['lineup', 'Six scents, 50 ml or 15 ml.', '#a7a3b3', false],
  'Body milk': ['milk-feature', 'The scent, moisturised in.', '#d9c3c0', false],
  'Gift set': ['gift-banner', 'Boxed, ribboned and ready to give.', '#4a1220', true],
};
const SORTS = [['featured', 'Featured'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['name', 'Name']];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const format = params.get('format') || 'All';
  const family = params.get('family') || 'All';
  const [sort, setSort] = useState('featured');
  const [inStock, setInStock] = useState(false);

  const set = (key, value) => {
    const next = new URLSearchParams(params);
    value === 'All' ? next.delete(key) : next.set(key, value);
    setParams(next, { replace: true });
  };

  const list = PRODUCTS.filter(p =>
    (format === 'All' || p.format === format) && (family === 'All' || p.family === family) && (!inStock || !p.soldOut));
  if (sort === 'low') list.sort((a, b) => a.sizes[0].price - b.sizes[0].price);
  if (sort === 'high') list.sort((a, b) => b.sizes[0].price - a.sizes[0].price);
  if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

  const [picture, line, color, dark] = BANNERS[format] || ['lineup', 'Everything that stays.', '#a7a3b3', false];
  const title = format !== 'All' ? format : family !== 'All' ? `${family} scents` : 'Shop all';

  return (
    <>
      <section className={'banner' + (dark ? ' dark' : '')} style={{ background: color }}>
        <motion.img key={picture} src={img(picture)} alt="" initial={{ scale: 1.12, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.4, ease: EASE }} />
        <div>
          <Lines as="h1" key={title} lines={[title]} eager delay={0.3} />
          <p>{line}</p>
        </div>
      </section>

      <section className="section">
        <div className="filters">
          <Chips label="Format" value={format} onChange={v => set('format', v)} options={['All', ...FORMATS]} />
          <div className="filter-row">
            <Chips label="Scent family" value={family} onChange={v => set('family', v)} options={[['All', 'Every family'], ...FAMILIES]} />
            <label className="check"><input type="checkbox" checked={inStock} onChange={e => setInStock(e.target.checked)} /> In stock only</label>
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
            <button className="btn" onClick={() => { setParams({}); setInStock(false); }}>Clear filters</button>
          </div>
        )}
      </section>
    </>
  );
}
