import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';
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
            <h3>Company</h3>
            <ul>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/careers">Careers</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Get in touch</h3>
            <ul>
              <li>
                <Link to="/contact">Contact us</Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="legal">© {new Date().getFullYear()} GBR Concepts LLC</p>
      </div>
    </footer>
  );
}
