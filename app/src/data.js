// ANON catalogue. Names, lines, stories, notes and prices come from the brand deck.
const BASE = import.meta.env.BASE_URL;
export const img = name => `${BASE}img/${name}.webp`;
export const mood = (id, n = 1) => img(`mood/${id}-${n}`);
export const clipVideo = id => `${BASE}video/${id}.mp4`;
export const cutout = id => img('cut/' + id); // bottle on a transparent background
export const spinFrames = id => Array.from({ length: 36 }, (_, i) => img(`spin/${id}-${i}`)); // one turn, 10° apart
export const turnVideo = id => `${BASE}video/turn-${id}.mp4`;

export const money = n => '₹' + n.toLocaleString('en-IN');

export const BRAND = {
  tagline: 'Wear nothing. Say everything.',
  closing: 'You don’t need a personality, your scent is your personality.',
};

export const COLLECTIONS = {
  later: {
    name: 'Things You Feel Later', short: 'Feel Later', format: 'Fragrance', price: 1199,
    intro: 'Four scents that feel like fragments: memories, late-night thoughts, things someone felt but never said.',
  },
  luxury: {
    name: 'The Luxury Collection', short: 'Luxury', format: 'Eau de parfum', price: 2499,
    intro: 'Built around moments that stay with you longer than they should. Not loud memories. The quiet ones.',
  },
};
export const TIMES = ['Day', 'Evening'];

export const SCENTS = {
  loud: {
    name: 'Loud', collection: 'later', tone: '#3a0c18', accent: '#ff8f8f',
    line: 'Loud without saying a word.',
    mood: 'Bold. Addictive. Night-out energy.',
    story: ['Some people enter a room quietly and still become the only thing anyone remembers.', 'LOUD isn’t attention-seeking. It’s magnetic. Warm skin. Dark eyes. One more drink. The kind of presence that lingers long after the music stops.'],
    top: ['Litchi', 'Rhubarb', 'Bergamot'], heart: ['Turkish rose', 'Musk', 'Vanilla'], base: ['Cashmere', 'Incense', 'Cedar', 'Vetiver'],
  },
  someone: {
    name: 'Someone', collection: 'later', tone: '#4a3a29', accent: '#e7cf9c',
    line: 'Feels familiar. Every time.',
    mood: 'Intimate. Nostalgic. Skin-close.',
    story: ['Smells like someone you used to know. Or maybe someone you never fully forgot.', 'Familiar in the strangest way. Soft skin, white fabric, late replies, almost-love. The kind of scent that stays in your head longer than it should.'],
    top: ['Plum', 'Apple', 'Liquorice', 'Cumin', 'Pink pepper', 'Sweet fruits'], heart: ['Labdanum', 'Amber', 'Patchouli', 'Ylang ylang'], base: ['Tobacco', 'Honey', 'Vanilla', 'Sandalwood', 'Musk', 'Cashmere wood'],
  },
  after: {
    name: 'After', collection: 'later', tone: '#3b2316', accent: '#e8a86b',
    line: 'Stays after you leave.',
    mood: 'Sensual. Lingering. Emotional.',
    story: ['Not every moment leaves a mark. This one does.', 'AFTER is about what stays on skin, in rooms, in memory. The feeling after midnight. After the last text. After they leave.'],
    top: ['Cinnamon', 'Nutmeg', 'Bergamot'], heart: ['Dates', 'Praline', 'Tuberose', 'Florals'], base: ['Vanilla', 'Tonka bean', 'Amberwood', 'Myrrh', 'Benzoin', 'Agarwood'],
  },
  remember: {
    name: 'Remember', collection: 'later', tone: '#511a33', accent: '#f09aa6',
    line: 'You won’t remember the name. You’ll remember the room.',
    mood: 'Warm. Cinematic. Romantic.',
    story: ['You won’t remember the playlist. Or what time you got home. But you’ll remember the feeling.', 'The lighting. The tension. The way they looked at you. And somehow, this scent. REMEMBER feels like a memory already happening.'],
    top: ['Calabrian bergamot', 'Pepper'], heart: ['Sichuan pepper', 'Lavender', 'Pink pepper', 'Vetiver', 'Patchouli', 'Geranium', 'Elemi'], base: ['Amber', 'Cedar', 'Labdanum'],
  },
  'still-here': {
    name: 'Still Here', collection: 'luxury', time: 'Day', tone: '#453d2c', accent: '#efe3bd',
    line: 'Lingering and comforting long after you leave.',
    mood: 'Comforting. Intimate. Unforgettable in silence.',
    feels: 'Morning light. Fresh sheets. Someone staying longer than planned.',
    story: ['Some people disappear from a room and somehow still remain in it.', 'STILL HERE is the feeling of warmth left behind: a white shirt on a chair, sunlight on skin, the trace of someone on your sleeve hours later. It doesn’t ask for attention. It never needs to.', 'Minimal. Quiet. Expensive in the way confidence is.'],
  },
  'second-date': {
    name: 'Second Date', collection: 'luxury', time: 'Day', tone: '#541f2b', accent: '#f4b6a8',
    line: 'You already know the feeling.',
    mood: 'Flirtation. Chemistry. Modern intimacy.',
    feels: 'Late coffee. Longer conversations. Texting before you get home.',
    story: ['The second date is never really about getting to know someone. It’s about wanting to know more.', 'SECOND DATE captures the tension between familiarity and curiosity: lingering eye contact, nervous confidence, conversations that move too easily.', 'Easy to wear. Hard to forget.'],
  },
  'slow-burn': {
    name: 'Slow Burn', collection: 'luxury', time: 'Evening', tone: '#4a1d0c', accent: '#e08a3c',
    line: 'Takes its time.',
    mood: 'Addictive. Magnetic. Controlled intensity.',
    feels: 'Dim lighting. Slow music. Staying longer than intended.',
    story: ['Not everything intense happens instantly.', 'SLOW BURN unfolds like tension across a table. Rich amber, smoked vanilla and dark woods evolve gradually on skin, becoming deeper and warmer with every hour.', 'This isn’t the fragrance that enters first. It’s the one remembered last.'],
  },
  'after-midnight': {
    name: 'After Midnight', collection: 'luxury', time: 'Evening', tone: '#17233f', accent: '#a9bde8',
    line: 'Some nights stay.',
    mood: 'Mystery. Desire. After-hours energy.',
    feels: 'City lights on wet roads. The last song. A memory you replay alone.',
    story: ['There’s a version of every city that only exists after midnight.', 'AFTER MIDNIGHT is built around that feeling: dark streets glowing under neon, leather jackets carrying traces of perfume and smoke, conversations blurred by music and time.', 'Some nights disappear by morning. Some don’t.'],
  },
};
export const SCENT_IDS = Object.keys(SCENTS);
export const idsIn = collection => SCENT_IDS.filter(id => SCENTS[id].collection === collection);

export const PRODUCTS = SCENT_IDS.map(id => {
  const s = SCENTS[id], c = COLLECTIONS[s.collection];
  return {
    id, scent: id, name: s.name, collection: s.collection, time: s.time,
    format: c.format, image: img('p-' + id), hover: img('m-' + id), tag: s.time,
    sizes: [{ label: '100 ml', price: c.price }],
  };
});
export const byId = id => PRODUCTS.find(p => p.id === id);
// The deck lists notes for the first collection only, so the others show their line.
export const notesOf = p => {
  const s = SCENTS[p.scent];
  return s.top ? [s.top[0], s.heart[0], s.base[0]].join(', ') : s.line;
};

// One scent from the other collection to try next.
export const PAIRS = {
  loud: 'after-midnight', 'after-midnight': 'loud',
  someone: 'still-here', 'still-here': 'someone',
  after: 'slow-burn', 'slow-burn': 'after',
  remember: 'second-date', 'second-date': 'remember',
};

export const SHIPPING_AT = 1999; // placeholder: the deck has no shipping policy
