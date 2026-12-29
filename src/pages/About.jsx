import PageTop from '../components/PageTop.jsx';
import { usePageTitle } from '../usePageTitle.js';

const PROMISES = [
  ['One person answers for the result', 'Every project has a named lead, from the first call to handover.'],
  ['Scope is in writing', 'Changes are priced and agreed before anyone starts on them.'],
  ['Bad news arrives early', 'If a date or a cost is at risk, you hear it from us while there is still time to act.'],
  ['You own what we build', 'Code, documentation and accounts are set up so that you can carry on without us.'],
];

export default function About() {
  usePageTitle('About');
  return (
    <>
      <PageTop title="About GBR Concepts">
        An IT consulting company for organizations that need the work finished as well as recommended.
      </PageTop>
      <section className="sec">
        <div className="in two">
          <h2>Advice and delivery belong together</h2>
          <div className="txt">
            <p>
              Many technology projects are planned by one firm, built by a second and supported by a third. Each handoff
              loses something: a requirement, a reason, a warning somebody gave in the second week.
            </p>
            <p>
              GBR Concepts keeps those stages with one team. The people who assess your systems help build the
              replacement, and they are there when your staff take it over.
            </p>
            <p>
              We work with public agencies and with growing and mid-size companies, on projects ranging from a short
              technical review to a full platform replacement.
            </p>
          </div>
        </div>
      </section>
      <section className="sec bluefield onblue">
        <div className="in">
          <h2>What you can hold us to</h2>
          <div className="vow">
            {PROMISES.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
