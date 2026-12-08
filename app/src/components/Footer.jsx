import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import Logo from '../Logo';

const COLUMNS = [
  ['Shop', [['All fragrances', '/shop'], ['Things You Feel Later', '/shop?collection=later'], ['The Luxury Collection', '/shop?collection=luxury'], ['Build your own', '/bundle']]],
  ['About', [['Our story', '/story'], ['Scent quiz', '/quiz'], ['Wishlist', '/wishlist']]],
  ['Help', [['Shipping', '/help'], ['Returns', '/help'], ['Contact us', '/help']]],
];

export default function Footer() {
  const [done, setDone] = useState(false);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, [0.4, 1], ['60%', '0%']);

  return (
    <footer ref={ref}>
      <div className="foot-top">
        <div>
          <h3>Wear nothing. Say everything.</h3>
          <p>New scents and restocks by email. Nothing daily.</p>
          <AnimatePresence mode="wait">
            {done ? (
              <motion.p key="ok" className="signed" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>You’re on the list. (Preview only: nothing was sent.)</motion.p>
            ) : (
              <motion.form key="form" exit={{ opacity: 0, y: -10 }} onSubmit={e => { e.preventDefault(); setDone(true); }}>
                <input type="email" required placeholder="Your email" aria-label="Your email" />
                <button>Sign up</button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
        {COLUMNS.map(([title, links]) => (
          <ul key={title}>
            <li><b>{title}</b></li>
            {links.map(([text, to]) => <li key={text}><Link to={to}>{text}</Link></li>)}
          </ul>
        ))}
      </div>
      <div className="giant" aria-hidden="true">
        <motion.div style={{ y }}><Logo /></motion.div>
      </div>
      <p className="legal">Design preview. Names, notes, stories and prices come from the ANON brand deck. Bottle imagery is composed from the deck. The free-shipping threshold, help text, reviews and video slots are placeholders.</p>
    </footer>
  );
}
