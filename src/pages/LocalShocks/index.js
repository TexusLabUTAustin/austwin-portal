import PageShell from '../../components/PageShell';
import './styles.css';

function LocalShocks() {
  return (
    <PageShell>
      <div className="container">
        <div className="page-hero">
          <h1 className="page-title">Local Shocks</h1>
          <p className="page-intro">
            AI/ML-powered shock detection using sensor fusion for actionable alerts and response.
          </p>
        </div>

        <div className="page-content">
          <div className="content-grid">
            <div className="content-card">
              <h2>What it does</h2>
              <p>
                Local Shocks uses advanced AI and machine learning algorithms to detect and analyze 
                sudden environmental changes and infrastructure disruptions. It combines data from 
                multiple sensors to provide real-time, actionable alerts for emergency response.
              </p>
            </div>

            <div className="content-card">
              <h2>How it connects to the hub</h2>
              <p>
                Local Shocks integrates downscaled weather data with real-time sensor networks to 
                detect anomalies. Its alerts feed into Fire risk assessment, Energy grid management, 
                and Infrastructure monitoring systems across the digital twin ecosystem.
              </p>
            </div>
          </div>

          <div className="next-steps">
            <h2>Next steps</h2>
            <ul>
              <li>Review AI/ML detection algorithms</li>
              <li>Explore sensor fusion capabilities</li>
              <li>Analyze alert systems</li>
              <li>Connect with response protocols</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export default LocalShocks;
