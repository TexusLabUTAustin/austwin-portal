import PageShell from '../../components/PageShell';
import './styles.css';

function Energy() {
  return (
    <PageShell>
      <div className="container">
        <div className="page-hero">
          <h1 className="page-title">Energy</h1>
          <p className="page-intro">
            Demand forecasting, grid resilience analysis, and heat-energy coupling optimization.
          </p>
        </div>

        <div className="page-content">
          <div className="content-grid">
            <div className="content-card">
              <h2>What it does</h2>
              <p>
                Energy provides demand forecasting and grid resilience analysis. It models 
                energy consumption patterns, evaluates grid constraints, and optimizes 
                heat-energy coupling for efficient resource management and planning.
              </p>
            </div>

            <div className="content-card">
              <h2>How it connects to the hub</h2>
              <p>
                Energy integrates weather and climate data to forecast demand patterns. 
                It connects with Fire risk assessment for grid protection, Infrastructure 
                planning for energy distribution, and supports both UTTwin and AUSTWIN systems.
              </p>
            </div>
          </div>

          <div className="next-steps">
            <h2>Next steps</h2>
            <ul>
              <li>Review demand forecasting models</li>
              <li>Analyze grid resilience</li>
              <li>Explore heat-energy coupling</li>
              <li>Connect with infrastructure planning</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export default Energy;
