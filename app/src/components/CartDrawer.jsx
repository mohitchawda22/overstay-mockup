import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useStore } from '../store';
import { Icon, EASE } from '../ui';
import { GIFT_AT, SHIPPING_AT, byId, money } from '../data';

export function Drawer({ open, onClose, title, children, className = '' }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside
            className={'drawer ' + className} role="dialog" aria-modal="true" aria-label={title}
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="drawer-top">
              <h3>{title}</h3>
              <button onClick={onClose} aria-label="Close" autoFocus><Icon name="close" /></button>
            </div>
            {children}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default function CartDrawer() {
  const { panel, setPanel, lines, count, subtotal, setQty, add, notify } = useStore();
  const close = () => setPanel(null);
  const next = subtotal < SHIPPING_AT ? SHIPPING_AT : GIFT_AT;
  const upsell = byId(lines.some(l => l.productId === 'set-discovery') ? 'solid-last-train' : 'set-discovery');
  const showUpsell = lines.length > 0 && !lines.some(l => l.productId === upsell.id);

  return (
    <Drawer open={panel === 'bag'} onClose={close} title={`Your bag (${count})`}>
      <div className="meter">
        <p>
          {subtotal >= GIFT_AT ? 'Free shipping and a free tote are yours.'
            : subtotal >= SHIPPING_AT ? <>Shipping is free. Add <b>{money(GIFT_AT - subtotal)}</b> for a free tote.</>
            : <>Add <b>{money(next - subtotal)}</b> for free shipping.</>}
        </p>
        <div><motion.span animate={{ width: `${Math.min(100, (subtotal / GIFT_AT) * 100)}%` }} transition={{ duration: 0.6, ease: EASE }} /><i style={{ left: `${(SHIPPING_AT / GIFT_AT) * 100}%` }} /></div>
      </div>

      <div className="drawer-body" data-scroll>
        {lines.length === 0 && (
          <div className="empty">
            <p>Nothing here yet. If you can’t pick a scent, start with all six.</p>
            <Link className="btn" to="/product/set-discovery" onClick={close}>See the discovery set</Link>
          </div>
        )}
        <AnimatePresence initial={false}>
          {lines.map(l => (
            <motion.div className="line" key={l.key} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }}>
              <img src={l.image} alt="" />
              <div>
                <b>{l.name}</b>
                <small>{l.detail}</small>
                <div className="stepper">
                  <button onClick={() => setQty(l.key, l.qty - 1)} aria-label={`One less ${l.name}`}><Icon name="minus" size={14} /></button>
                  <span>{l.qty}</span>
                  <button onClick={() => setQty(l.key, l.qty + 1)} aria-label={`One more ${l.name}`}><Icon name="plus" size={14} /></button>
                </div>
              </div>
              <div className="line-end">
                <b>{money(l.qty * l.price)}</b>
                <button onClick={() => setQty(l.key, 0)}>Remove</button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {showUpsell && (
          <div className="upsell">
            <img src={upsell.image} alt="" />
            <div><small>Goes well with this</small><b>{upsell.name}</b><span>{money(upsell.sizes[0].price)}</span></div>
            <button className="btn small" onClick={() => add(upsell)}>Add</button>
          </div>
        )}
      </div>

      <div className="drawer-foot">
        <div className="total"><span>Subtotal</span><b>{money(subtotal)}</b></div>
        <button className="btn wide center" disabled={!lines.length} onClick={() => notify('Checkout connects to the payment gateway in development.')}>Check out</button>
        <small>A free sample comes with every order. Taxes included.</small>
      </div>
    </Drawer>
  );
}
