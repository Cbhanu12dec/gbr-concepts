import ContactForm from '../components/ContactForm.jsx';
import Slashes from '../components/Slashes.jsx';
import { site } from '../site.config.js';
import { usePageTitle } from '../usePageTitle.js';

function Detail({ label, value, href }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{!value ? <span className="todo">{label} to be added</span> : href ? <a href={href}>{value}</a> : value}</dd>
    </div>
  );
}

export default function Contact() {
  usePageTitle('Contact');
  return (
    <section className="talk">
      <Slashes />
      <div className="in">
        <div className="onblue">
          <h1>Discuss your project</h1>
          <p className="lead">
            Tell us what you have, what you need and when you need it. A rough description is enough to start.
          </p>
          <dl className="reach">
            <Detail label="Email" value={site.email} href={`mailto:${site.email}`} />
            <Detail label="Phone" value={site.phone} href={`tel:${site.phone.replace(/[^+\d]/g, '')}`} />
            <Detail label="Office" value={site.address} />
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
