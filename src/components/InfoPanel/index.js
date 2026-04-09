import { nodes } from '../../data/nodes';
import './styles.css';

function InfoPanel({ activeNodeId }) {
  if (!activeNodeId || activeNodeId === 'center') {
    return null;
  }

  const activeNode = nodes.find(node => node.id === activeNodeId);
  
  if (!activeNode) {
    return null;
  }

  return (
    <div className="info-panel">
      <div className="info-content">
        <h3 className="info-title">{activeNode.label}</h3>
        <ul className="info-list">
          {activeNode.blurb.map((item, index) => (
            <li key={index} className="info-item">{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default InfoPanel;
