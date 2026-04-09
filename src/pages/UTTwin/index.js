import PageShell from '../../components/PageShell';
import './styles.css';

function UTTwin() {
  return (
    <PageShell>
      <div className="container">
        <div className="page-hero">
          <h1 className="page-title">UTTwin</h1>
          <p className="page-intro">
            Unit-level digital twin for operations, workflows, and UT ecosystem integration.
          </p>
        </div>

        <div className="page-content">
          <div className="content-grid">
            <div className="content-card">
              <h2>What it does</h2>
              <p>
                UTTwin creates unit-level digital twins for operational management and workflow 
                optimization. It integrates with the broader UT ecosystem to provide detailed 
                insights for decision-making and process improvement.
              </p>
            </div>

            <div className="content-card">
              <h2>How it connects to the hub</h2>
              <p>
                UTTwin leverages data from all other systems to create comprehensive unit-level 
                models. It connects with Energy for operational efficiency, Infrastructure for 
                asset management, and provides the foundation for AUSTWIN city-scale modeling.
              </p>
            </div>
          </div>

          <div className="next-steps">
            <h2>Next steps</h2>
            <ul>
              <li>Review unit-level modeling</li>
              <li>Analyze operational workflows</li>
              <li>Explore UT ecosystem integration</li>
              <li>Connect with process optimization</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export default UTTwin;
