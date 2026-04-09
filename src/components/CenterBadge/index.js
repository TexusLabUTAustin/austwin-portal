import './styles.css';

function CenterBadge({ onActivate }) {
  const handleMouseEnter = () => {
    if (onActivate) {
      onActivate('center');
    }
  };

  const handleMouseLeave = () => {
    if (onActivate) {
      onActivate(null);
    }
  };

  return (
    <div 
      className="center-badge"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="badge-container">
        <div className="logo-container">
          <img 
            src="/images/texus_logo_1.svg" 
            alt="TeXUSLab Logo" 
            className="texus-logo"
          />
        </div>
      </div>
    </div>
  );
}

export default CenterBadge;
