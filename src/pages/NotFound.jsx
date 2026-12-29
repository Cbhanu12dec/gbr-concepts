import { Link } from 'react-router-dom';
import PageTop from '../components/PageTop.jsx';
export default function NotFound() {
  return (
    <PageTop title="Page not found">
      This address doesn’t match a page on the site. <Link to="/">Go to the home page</Link>.
    </PageTop>
  );
}
