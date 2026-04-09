import PageShell from '../../components/PageShell';
import './styles.css';

function AUSTWIN() {
  return (
    <PageShell>
      <div className="container">
        <div className="page-hero">
          <h1 className="page-title">AUSTWIN</h1>
          <p className="page-intro">
            Austin city digital twin for policy sandbox and community insights.
          </p>
        </div>

        <div className="page-content">
          <div className="content-grid">
            <div className="content-card">
              <h2>What it does</h2>
              <p>
                AUSTWIN creates a comprehensive digital twin of Austin for policy testing and 
                community engagement. It provides a sandbox environment for exploring urban 
                policies and their impacts on the community and infrastructure.
              </p>
            </div>

            <div className="content-card">
              <h2>How it connects to the hub</h2>
              <p>
                AUSTWIN integrates all other systems to create a complete city-scale digital twin. 
                It leverages UTTwin for unit-level details, Cesium/Heat for visualization, 
                and all other systems for comprehensive urban modeling and policy analysis.
              </p>
            </div>
          </div>

          <div className="next-steps">
            <h2>Next steps</h2>
            <ul>
              <li>Explore Austin city modeling</li>
              <li>Review policy sandbox capabilities</li>
              <li>Analyze community insights</li>
              <li>Connect with urban planning tools</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export default AUSTWIN;
