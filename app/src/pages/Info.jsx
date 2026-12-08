import { Link } from 'react-router-dom';
import { useStore } from '../store';
import { Accordion, ArchReveal, Lines, ProductCard } from '../ui';
import { BRAND, COLLECTIONS, byId, img, mood } from '../data';

export function Wishlist() {
  const { wishlist } = useStore();
  return (
    <section className="section page">
      <Lines as="h1" lines={['Saved for later']} eager delay={0.3} />
      {wishlist.length ? (
        <div className="grid">{wishlist.map(id => <ProductCard key={id} product={byId(id)} />)}</div>
      ) : (
        <div className="empty">
          <p>Tap the heart on any product to keep it here.</p>
          <Link className="btn" to="/shop">Browse the shop</Link>
        </div>
      )}
    </section>
  );
}

const STORY = [
  [mood('after', 2), 'Things you feel later', COLLECTIONS.later.intro],
  [mood('still-here', 1), 'The quiet ones', COLLECTIONS.luxury.intro],
  [img('m-remember'), 'Scent as personality', BRAND.closing],
];
export function Story() {
  return (
    <>
      <section className="story-top">
        <Lines as="h1" lines={['Wear nothing.', 'Say everything.']} eager delay={0.35} />
      </section>
      {STORY.map(([picture, title, text], i) => (
        <section key={title} className={'split' + (i % 2 ? ' reverse' : '')}>
          <ArchReveal src={picture} alt="" />
          <div className="split-copy">
            <Lines lines={[title]} />
            <p>{text}</p>
            {i === 2 && <Link className="btn" to="/quiz">Find your scent</Link>}
          </div>
        </section>
      ))}
    </>
  );
}

export function Help() {
  return (
    <section className="section page narrow">
      <Lines as="h1" lines={['Help']} eager delay={0.3} />
      <Accordion initial={0} items={[
        ['When will my order arrive?', <p key="1">Delivery times will be added once confirmed.</p>],
        ['Can I return a perfume?', <p key="2">The returns policy will be added once confirmed.</p>],
        ['How can I pay?', <p key="3">Payment options will be added with the checkout.</p>],
        ['How do I contact you?', <p key="4">Your email, phone and WhatsApp details go here.</p>],
      ]} />
    </section>
  );
}

export function NotFound() {
  return (
    <section className="section page narrow empty">
      <h1>This one left.</h1>
      <p>The page you wanted isn’t here.</p>
      <Link className="btn" to="/">Back to home</Link>
    </section>
  );
}
