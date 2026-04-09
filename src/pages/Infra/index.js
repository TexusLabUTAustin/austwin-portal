import PageShell from '../../components/PageShell';
import './styles.css';

function Infra() {
  return (
    <PageShell>
      <div className="container">
        <div className="page-hero">
          <h1 className="page-title">Infra</h1>
          <p className="page-intro">
            Infrastructure assets and lifelines monitoring, condition assessment, and risk prioritization.
          </p>
        </div>

        <div className="page-content">
          <div className="content-grid">
            <div className="content-card">
              <h2>What it does</h2>
              <p>
                Infra monitors critical infrastructure assets and lifelines, assessing their 
                condition and vulnerability to various risks. It provides prioritization 
                frameworks for maintenance, upgrades, and emergency response planning.
              </p>
            </div>

            <div className="content-card">
              <h2>How it connects to the hub</h2>
              <p>
                Infra integrates data from all other systems to assess infrastructure vulnerability. 
                It connects with Fire risk for asset protection, Energy for grid infrastructure, 
                and supports both UTTwin and AUSTWIN for comprehensive city planning.
              </p>
            </div>
          </div>

          <div className="next-steps">
            <h2>Next steps</h2>
            <ul>
              <li>Review asset monitoring systems</li>
              <li>Analyze condition assessments</li>
              <li>Explore risk prioritization</li>
              <li>Connect with maintenance planning</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export default Infra;
