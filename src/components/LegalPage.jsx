import { Link } from 'react-router-dom';
import { emailLink, phoneLink, site } from '../site.config.js';
import PageTop from './PageTop.jsx';

// sections: [{ id, title, body }]
export default function LegalPage({ title, intro, sections }) {
  const all = [...sections, { id: 'contact-us', title: 'Contact us', body: <ContactBlock /> }];
  return (
    <>
      <PageTop title={title}>{intro} Last updated {site.legalUpdated}.</PageTop>
      <section className="sec">
        <div className="in doc">
          <nav aria-label="On this page">
            <h2>On this page</h2>
            <ul>{all.map((s) => <li key={s.id}><Link to={`#${s.id}`}>{s.title}</Link></li>)}</ul>
          </nav>
          <div className="doc-body">
            {all.map((s) => <section key={s.id} id={s.id}><h2>{s.title}</h2>{s.body}</section>)}
          </div>
        </div>
      </section>
    </>
  );
}

function ContactBlock() {
  return (
    <p>
      <span className="line">GBR Concepts LLC</span>
      {site.address.map((line) => <span className="line" key={line}>{line}</span>)}
      <span className="line">Email: <a href={emailLink}>{site.email}</a></span>
      <span className="line">Phone: <a href={phoneLink}>{site.phone}</a></span>
    </p>
  );
}
