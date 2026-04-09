import PageShell from '../../components/PageShell';
import './styles.css';

function Partners_UTCityCoLab() {
  return (
    <PageShell>
      <div className="container">
        <div className="page-hero">
          <h1 className="page-title">UT City CoLab</h1>
          <p className="page-intro">
            Urban innovation and community engagement partner for city-scale digital twin development.
          </p>
        </div>

        <div className="page-content">
          <div className="content-grid">
            <div className="content-card">
              <h2>What it does</h2>
              <p>
                UT City CoLab focuses on urban innovation and community engagement for 
                city-scale digital twin development. It bridges academic research with 
                practical urban planning and community needs.
              </p>
            </div>

            <div className="content-card">
              <h2>How it connects to the hub</h2>
              <p>
                UT City CoLab collaborates with TeXUSLab to translate research into practical 
                applications. It ensures all hub systems address real urban challenges and 
                engage with community stakeholders for meaningful impact.
              </p>
            </div>
          </div>

          <div className="next-steps">
            <h2>Next steps</h2>
            <ul>
              <li>Explore urban innovation projects</li>
              <li>Review community engagement</li>
              <li>Analyze city-scale applications</li>
              <li>Connect with stakeholder collaboration</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export default Partners_UTCityCoLab;
