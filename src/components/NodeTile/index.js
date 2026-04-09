import { Link } from 'react-router-dom';
import './styles.css';

function NodeTile({ node, onActivate }) {
  const handleMouseEnter = () => {
    if (onActivate) {
      onActivate(node.id);
    }
  };

  const handleMouseLeave = () => {
    if (onActivate) {
      onActivate(null);
    }
  };

  const isExternal = /^https?:\/\//i.test(node.route);
  const tileBody = (
    <>
      {node.image && (
        <div className="tile-image">
          <img src={node.image} alt={node.label} />
        </div>
      )}
      <h3 className="tile-label">{node.label}</h3>
    </>
  );

  if (isExternal) {
    return (
      <a
        href={node.route}
        className="node-tile"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {tileBody}
      </a>
    );
  }

  return (
    <Link
      to={node.route}
      className="node-tile"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {tileBody}
    </Link>
  );
}

export default NodeTile;
