import PageShell from '../../components/PageShell';
import './styles.css';

function CesiumHeat() {
  return (
    <PageShell>
      <div className="container">
        <div className="page-hero">
          <h1 className="page-title">Cesium / Heat</h1>
          <p className="page-intro">
            3D city visualization with thermal layers and scenario playback capabilities.
          </p>
        </div>

        <div className="page-content">
          <div className="content-grid">
            <div className="content-card">
              <h2>What it does</h2>
              <p>
                Cesium/Heat provides immersive 3D city visualization using Cesium technology. 
                It overlays thermal data layers and enables scenario playback for urban 
                planning, emergency response, and community engagement.
              </p>
            </div>

            <div className="content-card">
              <h2>How it connects to the hub</h2>
              <p>
                Cesium/Heat visualizes data from all other systems in an interactive 3D environment. 
                It displays Fire risk zones, Energy demand patterns, Infrastructure conditions, 
                and supports both UTTwin and AUSTWIN with immersive city modeling.
              </p>
            </div>
          </div>

          <div className="next-steps">
            <h2>Next steps</h2>
            <ul>
              <li>Explore 3D city visualization</li>
              <li>Review thermal layer capabilities</li>
              <li>Analyze scenario playback</li>
              <li>Connect with urban planning tools</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export default CesiumHeat;
