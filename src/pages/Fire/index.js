import PageShell from '../../components/PageShell';
import './styles.css';

function Fire() {
  return (
    <PageShell>
      <div className="container">
        <div className="page-hero">
          <h1 className="page-title">Fire</h1>
          <p className="page-intro">
            Wildfire risk assessment, exposure analysis, and response scenario planning.
          </p>
        </div>

        <div className="page-content">
          <div className="content-grid">
            <div className="content-card">
              <h2>What it does</h2>
              <p>
                Fire provides comprehensive wildfire risk assessment and exposure analysis. 
                It models fire behavior, evaluates infrastructure vulnerability, and creates 
                what-if scenarios for emergency response planning and resource allocation.
              </p>
            </div>

            <div className="content-card">
              <h2>How it connects to the hub</h2>
              <p>
                Fire integrates weather data from Hindcast and Downscale with local shock 
                detection to assess fire risk. Its outputs inform Energy grid protection, 
                Infrastructure hardening, and community evacuation planning.
              </p>
            </div>
          </div>

          <div className="next-steps">
            <h2>Next steps</h2>
            <ul>
              <li>Review wildfire risk models</li>
              <li>Analyze exposure assessments</li>
              <li>Explore response scenarios</li>
              <li>Connect with emergency planning</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export default Fire;
