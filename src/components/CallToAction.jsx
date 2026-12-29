import { Link } from 'react-router-dom';
import Slashes from './Slashes.jsx';
export default function CallToAction() {
  return (
    <section className="close onblue">
      <Slashes />
      <div className="in">
        <div>
          <h2>Have a project in mind, or one in trouble?</h2>
          <p>We’ll start with your situation and tell you what we would do first.</p>
        </div>
        <Link className="btn solid" to="/contact" viewTransition>
          Discuss your project
        </Link>
      </div>
    </section>
  );
}
