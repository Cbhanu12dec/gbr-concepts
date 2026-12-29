import GlassSheet from '../components/GlassSheet.jsx';
import PageTop from '../components/PageTop.jsx';
import { services } from '../data/services.js';
import { usePageTitle } from '../usePageTitle.js';

const ENGAGEMENTS = [
  ['Fixed scope', 'A defined result for an agreed price, paid by milestone.', 'projects with clear requirements.'],
  [
    'Dedicated team',
    'A steady team at a monthly rate, working from your priorities.',
    'products and programs that keep changing.',
  ],
  [
    'Advisory',
    'A short review of a plan, a vendor proposal or a troubled project.',
    'decisions that need a second opinion.',
  ],
];

export default function Services() {
  usePageTitle('Services');
  return (
    <>
      <PageTop title="Services">
        Seven practice areas. Most projects draw on two or three of them, under one plan.
      </PageTop>
      <section className="sec">
        <div className="in">
          {services.map((s) => (
            <article className="svc" id={s.id} key={s.id}>
              <div>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </div>
              <ul className="ticks">
                {s.includes.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="tools">
                <b>{s.noteTitle}</b>
                {s.note}
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="sec fit">
        <div className="in">
          <h2>Choose how you engage us</h2>
          <GlassSheet>
            {ENGAGEMENTS.map(([title, text, best]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
                <p>
                  <b>Best for</b> {best}
                </p>
              </div>
            ))}
          </GlassSheet>
        </div>
      </section>
    </>
  );
}
