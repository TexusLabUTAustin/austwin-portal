import PageShell from '../../components/PageShell';
import './styles.css';

function Partners_TeXUSLab() {
  return (
    <PageShell>
      <div className="container">
        <div className="page-hero">
          <h1 className="page-title">TeXUSLab</h1>
          <p className="page-intro">
            Research and development partner specializing in climate and energy systems.
          </p>
        </div>

        <div className="page-content">
          <div className="content-grid">
            <div className="content-card">
              <h2>What it does</h2>
              <p>
                TeXUSLab conducts cutting-edge research in climate modeling, energy systems, 
                and environmental technologies. It provides scientific expertise and 
                innovative solutions for the digital twin ecosystem.
              </p>
            </div>

            <div className="content-card">
              <h2>How it connects to the hub</h2>
              <p>
                TeXUSLab collaborates with UT City CoLab to provide research foundation and 
                technical expertise. It supports all hub systems with scientific validation, 
                methodology development, and innovative technology solutions.
              </p>
            </div>
          </div>

          <div className="next-steps">
            <h2>Next steps</h2>
            <ul>
              <li>Explore research capabilities</li>
              <li>Review climate modeling expertise</li>
              <li>Analyze energy systems research</li>
              <li>Connect with technical collaboration</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export default Partners_TeXUSLab;
