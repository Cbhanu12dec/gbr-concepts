import { Link } from 'react-router-dom';
import GlassSheet from '../components/GlassSheet.jsx';
import GlassStack from '../components/GlassStack.jsx';
import HeroCanvas from '../components/HeroCanvas.jsx';
import ModernizeSlider from '../components/ModernizeSlider.jsx';
import ProcessSteps from '../components/ProcessSteps.jsx';
import { usePageTitle } from '../usePageTitle.js';

const OFFERS = [
  {
    title: 'IT project delivery',
    text: 'We take an initiative from requirements to go-live, with one plan, one budget and one person answerable for both.',
    to: 'delivery',
    link: 'How delivery works',
    icon: (
      <>
        <path d="M4 50h14l10-14h12l10-18h2" />
        <circle cx="57" cy="14" r="5" />
        <circle cx="4" cy="50" r="2" />
      </>
    ),
  },
  {
    title: 'Systems modernization',
    text: 'We move aging applications to platforms that can be supported, and keep the business rules and data that still matter.',
    to: 'modernization',
    link: 'What modernization covers',
    icon: (
      <>
        <rect x="4" y="26" width="30" height="30" rx="4" strokeDasharray="5 4" />
        <rect x="26" y="8" width="34" height="34" rx="4" />
        <path d="M36 25h14m-6-6 6 6-6 6" />
      </>
    ),
  },
  {
    title: 'Staff augmentation',
    text: 'We add technical people to your team for a fixed period, a hard deadline or a skill you don’t need full time.',
    to: 'staffing',
    link: 'Roles we can fill',
    icon: (
      <>
        <circle cx="22" cy="20" r="9" />
        <path d="M5 54c0-12 7-19 17-19s17 7 17 19M50 22v20M40 32h20" />
      </>
    ),
  },
];

export default function Home() {
  usePageTitle();
  return (
    <>
      <section className="hero onblue">
        <HeroCanvas />
        <div className="in">
          <div>
            <h1>IT consulting that carries the project to the finish</h1>
            <p className="lead">
              GBR Concepts plans, builds and modernizes business technology. We scope the work with you, deliver it in
              stages you can check, and hand over systems your own team can run.
            </p>
            <div className="cta">
              <Link className="btn solid" to="/contact" viewTransition>
                Discuss your project
              </Link>
              <Link className="btn glass" to="/services" viewTransition>
                See our services
              </Link>
            </div>
          </div>
          <GlassStack />
        </div>
      </section>

      <section className="sec offers">
        <div className="in">
          <h2>Three ways to work with us</h2>
          <p className="lead">Give us the whole project, the system nobody wants to touch, or the gap in your team.</p>
          <GlassSheet>
            {OFFERS.map((o) => (
              <div key={o.to}>
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  {o.icon}
                </svg>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
                <Link className="more" to={`/services#${o.to}`}>
                  {o.link}
                </Link>
              </div>
            ))}
          </GlassSheet>
        </div>
      </section>

      <section className="sec">
        <div className="in">
          <h2>Drag the glass to modernize the system</h2>
          <p className="lead">
            Most older systems work, just not together. We map what is there, keep what earns its place and connect the
            rest through one layer you can maintain.
          </p>
          <ModernizeSlider />
        </div>
      </section>

      <section className="sec flow onblue">
        <div className="in">
          <h2>What happens after you call</h2>
          <p className="lead">
            Every project runs through the same four stages. You can stop after any of them and keep what has been
            produced.
          </p>
          <ProcessSteps />
        </div>
      </section>

      <section className="sec" style={{ paddingBottom: 'clamp(56px,7vw,96px)' }}>
        <div className="in">
          <h2>Who we work with</h2>
          <div className="who">
            <div>
              <svg viewBox="0 0 200 160" aria-hidden="true">
                <path d="M20 60 100 18l80 42ZM28 60h144v12H28ZM40 72h14v56H40ZM73 72h14v56H73ZM113 72h14v56h-14ZM146 72h14v56h-14ZM28 128h144v10H28ZM18 138h164v12H18Z" />
              </svg>
              <h3>Public sector</h3>
              <p>
                Agencies work to procurement rules, budget years, accessibility standards and public records law. We
                plan around those from the first meeting, so they don’t surface in the last month.
              </p>
            </div>
            <div>
              <svg viewBox="0 0 200 160" aria-hidden="true">
                <path d="M30 150V60h46v90ZM76 150V20h54v130ZM130 150V78h42v72ZM40 74h10v10H40ZM56 74h10v10H56ZM40 96h10v10H40ZM56 96h10v10H56ZM88 36h12v12H88ZM106 36h12v12h-12ZM88 60h12v12H88ZM106 60h12v12h-12ZM88 84h12v12H88ZM106 84h12v12h-12ZM140 92h9v10h-9ZM154 92h9v10h-9ZM140 114h9v10h-9ZM154 114h9v10h-9Z" />
              </svg>
              <h3>
                Growing and <span style={{ whiteSpace: 'nowrap' }}>mid-size</span> companies
              </h3>
              <p>
                You need systems that hold up like a large company’s, without a large company’s IT department. We size
                the solution to the team that will have to run it.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
