import { Link } from 'react-router-dom';
import { useStore } from '../store';
import { Accordion, ArchReveal, Lines, ProductCard } from '../ui';
import { byId, img } from '../data';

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
  ['m-last-train', 'It started with a missed train', 'The best nights are the ones that run over. We wanted perfume that behaves like that: still there on your scarf the next morning.'],
  ['d-second-goodbye', 'Named for moments, not fantasies', 'No yachts, no gods, no deserts. A spare key, a borrowed shirt, a second goodbye. Things that actually happened to somebody.'],
  ['set-discovery', 'Try before you commit', 'Scent is personal and skin changes it. That is why every bottle ships with a sample, and the discovery set comes off your first full size.'],
];
export function Story() {
  return (
    <>
      <section className="story-top">
        <Lines as="h1" lines={['We make perfume', 'for the part of the night', 'that follows you.']} eager delay={0.35} />
      </section>
      {STORY.map(([picture, title, text], i) => (
        <section key={title} className={'split' + (i % 2 ? ' reverse' : '')}>
          <ArchReveal src={img(picture)} alt="" />
          <div className="split-copy">
            <Lines lines={[title]} />
            <p>{text}</p>
            {i === 2 && <Link className="btn" to="/product/set-discovery">See the discovery set</Link>}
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
        ['When will my order arrive?', <p key="1">Delivery takes 3 to 6 working days. You get a tracking link by email and SMS.</p>],
        ['Can I return a perfume?', <p key="2">Sealed bottles can be returned within 14 days. Try the sample first and keep the bottle sealed if you’re unsure.</p>],
        ['How can I pay?', <p key="3">UPI, cards, net banking and cash on delivery.</p>],
        ['How do I contact you?', <p key="4">The client’s email, phone and WhatsApp details go here.</p>],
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
