import { Link } from 'react-router-dom';
import PageShell from '../../components/PageShell';
import './styles.css';

function NotFound() {
  return (
    <PageShell>
      <div className="container">
        <div className="not-found">
          <h1 className="not-found-title">404</h1>
          <h2 className="not-found-subtitle">Page Not Found</h2>
          <p className="not-found-text">
            The page you're looking for doesn't exist. Return to the hub to explore our digital twin ecosystem.
          </p>
          <Link to="/" className="btn">
            Return to Hub
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

export default NotFound;
