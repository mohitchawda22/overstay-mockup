import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../store';
import { Icon, Spin, EASE } from '../ui';
import { SCENTS, SCENT_IDS, byId, money, mood } from '../data';

// Each answer adds points to scents:
// [loud, someone, after, remember, still-here, second-date, slow-burn, after-midnight]
const QUESTIONS = [
  { q: 'Where is it going with you?', options: [
    ['Slow mornings', mood('still-here', 2), [0, 2, 0, 0, 3, 1, 0, 0]],
    ['Coffee that runs long', mood('second-date', 1), [0, 1, 0, 1, 1, 3, 0, 0]],
    ['Dinner under dim lights', mood('slow-burn', 3), [0, 0, 2, 2, 0, 1, 3, 0]],
    ['A night out', mood('loud', 2), [4, 0, 0, 0, 0, 0, 0, 3]],
  ] },
  { q: 'What should they feel?', options: [
    ['At ease with you', mood('still-here', 5), [0, 1, 0, 0, 3, 1, 0, 0]],
    ['Curious about you', mood('second-date', 2), [1, 0, 0, 1, 0, 3, 1, 2]],
    ['Like they know you', mood('someone', 1), [0, 3, 2, 1, 0, 0, 0, 0]],
    ['Unable to look away', mood('loud', 4), [3, 0, 0, 0, 0, 0, 2, 2]],
  ] },
  { q: 'Pick your hour.', options: [
    ['Morning light', mood('still-here', 1), [0, 2, 0, 0, 3, 1, 0, 0]],
    ['Golden hour', mood('remember', 2), [0, 0, 0, 3, 0, 2, 1, 0]],
    ['Candlelight', mood('second-date', 4), [0, 0, 2, 1, 0, 0, 3, 0]],
    ['After midnight', mood('after-midnight', 1), [1, 0, 2, 0, 0, 0, 0, 4]],
  ] },
  { q: 'How should it stay?', options: [
    ['Close to the skin', mood('someone', 5), [0, 3, 0, 0, 2, 0, 0, 0]],
    ['In the room', mood('remember', 3), [1, 0, 0, 3, 0, 1, 0, 2]],
    ['After you have left', mood('after', 3), [0, 0, 3, 0, 1, 0, 2, 1]],
  ] },
];

function Result({ answers, restart }) {
  const { add } = useStore();
  const totals = SCENT_IDS.map((_, i) => answers.reduce((n, a, q) => n + QUESTIONS[q].options[a][2][i], 0));
  const best = QUESTIONS.reduce((n, q) => n + Math.max(...q.options.flatMap(o => o[2])), 0);
  const ranked = SCENT_IDS.map((id, i) => [id, Math.round(55 + (totals[i] / best) * 43)]).sort((a, b) => b[1] - a[1]);
  const [id] = ranked[0];
  const s = SCENTS[id];
  const p = byId(id);

  return (
    <motion.div className="result" style={{ background: s.tone }} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div className="doorway" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}>
        <Spin className="studio" scent={id} still={p.image} intro delay={1.2} interactive alt={`${s.name} bottle, drag to turn it`} />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <p>Your scent is</p>
        <h1>{s.name}</h1>
        <p className="blurb">{s.line}</p>
        <ul className="matches">
          {ranked.slice(0, 3).map(([other, pct], i) => (
            <li key={other}>
              <Link to={`/product/${other}`}>{SCENTS[other].name}</Link>
              <i><motion.b initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.9 + i * 0.15, duration: 0.8, ease: EASE }} /></i>
              <span>{pct}%</span>
            </li>
          ))}
        </ul>
        <div className="actions">
          <button className="btn light" onClick={e => add(p, { from: e.currentTarget })}>Add {s.name}, {money(p.sizes[0].price)}</button>
          <Link className="btn ghost" to={`/product/${id}`}>Read more</Link>
        </div>
        <button className="link" onClick={restart}>Start again</button>
      </motion.div>
    </motion.div>
  );
}

export default function Quiz() {
  const [answers, setAnswers] = useState([]);
  const [picked, setPicked] = useState(null);
  const step = answers.length;

  const choose = i => {
    if (picked !== null) return;
    setPicked(i);
    setTimeout(() => { setAnswers(a => [...a, i]); setPicked(null); }, 380);
  };

  if (step === QUESTIONS.length) return <Result answers={answers} restart={() => setAnswers([])} />;
  const { q, options } = QUESTIONS[step];

  return (
    <section className="quiz">
      <div className="quiz-top">
        <button onClick={() => setAnswers(a => a.slice(0, -1))} disabled={!step}><Icon name="left" size={18} /> Back</button>
        <div className="progress" aria-label={`Question ${step + 1} of ${QUESTIONS.length}`}>
          <motion.span animate={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }} transition={{ duration: 0.5, ease: EASE }} />
        </div>
        <span>{step + 1} of {QUESTIONS.length}</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.35, ease: EASE }}>
          <h1>{q}</h1>
          <div className={'answers n' + options.length}>
            {options.map(([text, picture], i) => (
              <motion.button
                key={text} onClick={() => choose(i)} aria-pressed={picked === i}
                initial={{ opacity: 0, y: 40 }} animate={{ opacity: picked === null || picked === i ? 1 : 0.35, y: 0 }}
                transition={{ delay: picked === null ? 0.1 + i * 0.08 : 0 }} whileHover={{ y: -8 }}
              >
                <img src={picture} alt="" />
                <span>{text}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
