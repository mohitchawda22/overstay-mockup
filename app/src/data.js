// Placeholder catalogue. Replace with the client's products (or a Shopify / CMS feed).
const BASE = import.meta.env.BASE_URL;
export const img = name => `${BASE}img/${name}.webp`;
export const spinFrames = id => Array.from({ length: 36 }, (_, i) => `${BASE}img/spin/${id}-${i}.webp`);
export const spinVideo = id => `${BASE}video/spin-${id}.mp4`;
export const heroVideo = `${BASE}video/hero.mp4`;

export const money = n => '₹' + n.toLocaleString('en-IN');

export const SCENTS = {
  'last-train': {
    name: 'Last Train', family: 'Warm', tone: '#3a0c18', accent: '#e08a3c', hours: 11,
    line: 'Smoke, leather and amber for the ride home.',
    story: 'The platform at 11:52. Cold air, someone’s leather jacket, tea gone smoky in a paper cup. It smells like deciding to stay out.',
    top: ['Cardamom', 'Black pepper'], heart: ['Leather', 'Smoked tea'], base: ['Amber', 'Labdanum'],
  },
  'borrowed-shirt': {
    name: 'Borrowed Shirt', family: 'Warm', tone: '#4a3a29', accent: '#e7cf9c', hours: 8,
    line: 'Clean cotton and warm skin. Quiet on purpose.',
    story: 'A white shirt you meant to return. Washed, slept in, and still carrying somebody else’s morning.',
    top: ['Pear skin', 'Aldehydes'], heart: ['Iris', 'Cotton accord'], base: ['Skin musk', 'Cashmere wood'],
  },
  'spare-key': {
    name: 'Spare Key', family: 'Fresh', tone: '#1f2f1c', accent: '#b9cc66', hours: 7,
    line: 'Fig leaf and vetiver, like a window left open.',
    story: 'Letting yourself in before anyone is home. Green stems in a glass, the balcony door open, cedar drawers.',
    top: ['Bergamot', 'Crushed leaf'], heart: ['Fig', 'Violet leaf'], base: ['Vetiver', 'Cedar'],
  },
  'second-goodbye': {
    name: 'Second Goodbye', family: 'Floral', tone: '#511a33', accent: '#f09aa6', hours: 9,
    line: 'A rose with pepper in it. Romantic, not sweet.',
    story: 'You already said bye at the door. Then you said it again at the gate. This is the walk back between the two.',
    top: ['Pink pepper', 'Lychee'], heart: ['Damask rose', 'Peony'], base: ['Patchouli', 'Musk'],
  },
  'window-seat': {
    name: 'Window Seat', family: 'Fresh', tone: '#17313f', accent: '#a9d3e0', hours: 6,
    line: 'Sea salt and citrus for hot afternoons.',
    story: 'The long way down the coast with the glass down. Salt on your lips, a lemon soda going warm.',
    top: ['Sea salt', 'Lemon'], heart: ['Neroli', 'Sage'], base: ['Driftwood', 'White musk'],
  },
  'lights-out': {
    name: 'Lights Out', family: 'Warm', tone: '#2b1238', accent: '#c987b4', hours: 12,
    line: 'Plum, cacao and vanilla. The longest stayer.',
    story: 'The last lamp goes off and nobody leaves. Plum on the table, cacao, sheets that keep it until morning.',
    top: ['Dark plum', 'Rum'], heart: ['Jasmine', 'Cacao'], base: ['Tonka', 'Vanilla'],
  },
};
export const SCENT_IDS = Object.keys(SCENTS);

export const FORMATS = ['Eau de parfum', 'Body milk', 'Solid perfume', 'Candle', 'Gift set'];
export const FAMILIES = ['Warm', 'Fresh', 'Floral'];

const of = (scent, extra) => ({ scent, family: SCENTS[scent].family, name: SCENTS[scent].name, ...extra });

const perfumes = SCENT_IDS.map(id => of(id, {
  id, format: 'Eau de parfum', image: img('p-' + id), hover: img('m-' + id),
  sizes: [{ label: '50 ml', price: 2950 }, { label: '15 ml', price: 1250 }],
  tag: { 'last-train': 'Bestseller', 'second-goodbye': 'Bestseller', 'lights-out': 'New' }[id],
}));
const milks = ['borrowed-shirt', 'second-goodbye', 'lights-out'].map(s => of(s, {
  id: 'milk-' + s, format: 'Body milk', image: img('milk-' + s), hover: img('m-' + s),
  sizes: [{ label: '150 ml', price: 1650 }], tag: s === 'borrowed-shirt' ? 'New' : undefined,
}));
const solids = ['borrowed-shirt', 'last-train', 'spare-key'].map(s => of(s, {
  id: 'solid-' + s, format: 'Solid perfume', image: img('solid-' + s), hover: img('d-' + s),
  sizes: [{ label: '8 g', price: 950 }], soldOut: s === 'spare-key',
}));
const candles = ['last-train', 'window-seat', 'spare-key'].map(s => of(s, {
  id: 'candle-' + s, format: 'Candle', image: img('candle-' + s), hover: img('m-' + s),
  sizes: [{ label: '200 g', price: 1850 }],
}));
const sets = [
  { id: 'set-discovery', name: 'Discovery set', line: 'All six scents as 7.5 ml minis.', image: img('set-discovery'), sizes: [{ label: '6 × 7.5 ml', price: 1100 }], tag: 'Start here' },
  { id: 'set-holiday', name: 'The gift edit', line: 'A 50 ml Last Train, boxed with a ribbon and a surprise mini.', image: img('set-holiday'), sizes: [{ label: 'Gift box', price: 3200, was: 3900 }], tag: 'Holiday' },
  { id: 'set-layering', name: 'Layering pair', line: 'Second Goodbye perfume with its body milk.', image: img('set-layering'), sizes: [{ label: '50 ml + 150 ml', price: 3900, was: 4600 }], tag: 'Save 15%' },
  { id: 'set-travel', name: 'Travel three', line: 'Three 15 ml sprays for your bag.', image: img('set-travel'), sizes: [{ label: '3 × 15 ml', price: 2950, was: 3750 }], tag: 'Save 21%' },
].map(s => ({ format: 'Gift set', hover: img('gift-banner'), ...s }));

export const PRODUCTS = [...perfumes, ...milks, ...solids, ...candles, ...sets];
export const byId = id => PRODUCTS.find(p => p.id === id);
export const notesOf = p => p.scent ? [SCENTS[p.scent].top[0], SCENTS[p.scent].heart[0], SCENTS[p.scent].base[0]].join(', ') : p.line;

export const SHIPPING_AT = 1999;
export const GIFT_AT = 4999;
