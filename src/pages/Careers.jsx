import { Link } from 'react-router-dom';
import PageTop from '../components/PageTop.jsx';
import { CAREERS_TOPIC } from '../data/services.js';
import { site } from '../site.config.js';

const SKILLS = [
  ['Software development', 'Back end, front end, mobile'],
  ['Cloud and DevOps', 'Azure, AWS, automation'],
  ['Data engineering', 'Pipelines, warehousing, reporting'],
  ['Security', 'Assessment, identity, compliance'],
  ['Quality assurance', 'Manual and automated testing'],
  ['Project management', 'Delivery leads, business analysts'],
];

export default function Careers() {
  return (
    <>
      <PageTop title="Careers">For technical people who like seeing a project all the way through.</PageTop>
      <section className="sec">
        <div className="in">
          <h2>Open positions</h2>
          <div className="jobs">
            {site.jobs.map((j) => (
              <div className="job" key={j.title}>
                <div>
                  <h3>{j.title}</h3>
                  <p>{j.details}</p>
                </div>
                <Link className="btn blue" to="/contact" state={{ topic: CAREERS_TOPIC }}>
                  Apply
                </Link>
              </div>
            ))}
            {!site.jobs.length && (
              <div className="none">
                <h3>No positions are listed right now</h3>
                <p>Send us your background and we will contact you when a role matches.</p>
                <Link className="btn blue" to="/contact" state={{ topic: CAREERS_TOPIC }}>
                  Introduce yourself
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="in two">
          <div>
            <h2>Skills we look for</h2>
            <p className="lead">
              If one of these is your field, introduce yourself even when no matching role is listed.
            </p>
          </div>
          <ul className="areas">
            {SKILLS.map(([title, text]) => (
              <li key={title}>
                <b>{title}</b>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
