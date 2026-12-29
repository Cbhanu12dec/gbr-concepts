import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';
import { emailLink, phoneLink, site } from '../site.config.js';

export default function Footer() {
  return (
    <footer>
      <div className="in">
        <div className="foot">
          <div>
            <img src={logo} alt="GBR Concepts LLC" width="240" height="54" />
            <p>IT consulting: project delivery, systems modernization and staff augmentation.</p>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/contact">Contact us</Link></li>
            </ul>
          </div>
          <div>
            <h2>Legal</h2>
            <ul>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h2>Get in touch</h2>
            <ul>
              {site.email && <li><a href={emailLink}>{site.email}</a></li>}
              {site.phone && <li><a href={phoneLink}>{site.phone}</a></li>}
            </ul>
            {site.address.length > 0 && (
              <address>{site.address.map((line) => <span key={line}>{line}</span>)}</address>
            )}
          </div>
        </div>
        <p className="legal">© {new Date().getFullYear()} GBR Concepts LLC</p>
      </div>
    </footer>
  );
}
