import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Icon, EASE } from '../ui';
import { byId } from '../data';

// Scripted helper for the preview. In development this slot takes the client's chat or AI tool.
const ANSWERS = {
  'Something for evenings': { text: 'Go warm. Last Train is smoky leather and amber, Lights Out is plum and vanilla.', picks: ['last-train', 'lights-out'] },
  'Something fresh for daytime': { text: 'Window Seat is salty citrus. Spare Key is greener, with fig leaf.', picks: ['window-seat', 'spare-key'] },
  'A gift for someone': { text: 'The discovery set is the safe one: they get all six and choose.', picks: ['set-discovery', 'set-holiday'] },
  'Shipping and returns': { text: 'Free shipping over ₹1,999. Sealed bottles can be returned within 14 days.', picks: [] },
};

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState([{ from: 'us', text: 'Hi. What are you looking for?' }]);
  const [typing, setTyping] = useState(false);
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }); }, [log, typing, open]);

  const ask = q => {
    setLog(l => [...l, { from: 'you', text: q }]);
    setTyping(true);
    setTimeout(() => { setTyping(false); setLog(l => [...l, { from: 'us', ...ANSWERS[q] }]); }, 700);
  };

  return (
    <div className="chat">
      <AnimatePresence>
        {open && (
          <motion.div className="chat-window" role="dialog" aria-label="Scent helper" initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.95 }} transition={{ duration: 0.3, ease: EASE }}>
            <div className="chat-top"><b>Scent helper</b><button onClick={() => setOpen(false)} aria-label="Close chat"><Icon name="close" size={18} /></button></div>
            <div className="chat-log" data-scroll aria-live="polite">
              {log.map((m, i) => (
                <motion.div key={i} className={'bubble ' + m.from} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  {m.text}
                  {m.picks?.map(id => { const p = byId(id); return (
                    <Link key={id} to={`/product/${id}`} onClick={() => setOpen(false)}><img src={p.image} alt="" />{p.name}</Link>
                  ); })}
                </motion.div>
              ))}
              {typing && <div className="bubble us dots"><i /><i /><i /></div>}
              <div ref={end} />
            </div>
            <div className="chat-asks">{Object.keys(ANSWERS).map(q => <button key={q} onClick={() => ask(q)} disabled={typing}>{q}</button>)}</div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button className="chat-btn" onClick={() => setOpen(o => !o)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} aria-expanded={open}>
        <Icon name={open ? 'close' : 'chat'} size={18} /><span>Ask us</span>
      </motion.button>
    </div>
  );
}
