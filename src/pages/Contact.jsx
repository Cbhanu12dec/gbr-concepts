import ContactForm from '../components/ContactForm.jsx';
import Slashes from '../components/Slashes.jsx';
import { emailLink, phoneLink, site } from '../site.config.js';

function Detail({ label, value, href }) {
  if (!value) return null;
  return (
    <div>
      <dt>{label}</dt>
      <dd>{href ? <a href={href}>{value}</a> : value}</dd>
    </div>
  );
}

export default function Contact() {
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
            <Detail label="Email" value={site.email} href={emailLink} />
            <Detail label="Phone" value={site.phone} href={phoneLink} />
            <Detail label="Office" value={site.address.length > 0 && site.address.map((line) => <span key={line}>{line}</span>)} />
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
