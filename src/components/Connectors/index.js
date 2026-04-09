import { nodes } from '../../data/nodes';
import './styles.css';

function Connectors({ activeNodeId, centerX, centerY }) {
  // Convert polar coordinates to Cartesian
  const getNodePosition = (angle, r) => {
    const rad = (angle * Math.PI) / 180;
    return {
      x: centerX + r * Math.cos(rad),
      y: centerY + r * Math.sin(rad)
    };
  };

  // Get all node positions
  const nodePositions = nodes.map(node => ({
    ...node,
    ...getNodePosition(node.angle, node.r)
  }));

  // Check if a line should be active
  const isLineActive = (fromId, toId) => {
    if (!activeNodeId) return false;
    if (activeNodeId === 'center') return fromId === 'center' || toId === 'center';
    return fromId === activeNodeId || toId === activeNodeId;
  };

  // Create curved path for connections
  const createCurvedPath = (startX, startY, endX, endY) => {
    const midX = (startX + endX) / 2;
    const midY = (startY + endY) / 2;
    const distance = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
    const curveOffset = distance * 0.2; // Reduced curve for better visibility
    
    // Create a curved path using quadratic bezier
    return `M ${startX} ${startY} Q ${midX} ${midY - curveOffset} ${endX} ${endY}`;
  };

  return (
    <svg className="connectors" width="100%" height="100%">
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        
        {/* Solid gradient for better visibility */}
        <linearGradient id="solidGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{stopColor: 'rgba(59, 130, 246, 0.6)', stopOpacity: 1}} />
          <stop offset="50%" style={{stopColor: 'rgba(59, 130, 246, 0.9)', stopOpacity: 1}} />
          <stop offset="100%" style={{stopColor: 'rgba(59, 130, 246, 0.6)', stopOpacity: 1}} />
        </linearGradient>
        
        {/* Radial gradient for curved lines */}
        <radialGradient id="curveGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" style={{stopColor: 'rgba(59, 130, 246, 0.9)', stopOpacity: 1}} />
          <stop offset="100%" style={{stopColor: 'rgba(59, 130, 246, 0.4)', stopOpacity: 1}} />
        </radialGradient>
      </defs>
      
      {/* Center to node curved connections */}
      {nodePositions.map(node => (
        <path
          key={`center-${node.id}`}
          d={createCurvedPath(centerX, centerY, node.x, node.y)}
          className={`connector-curve ${isLineActive('center', node.id) ? 'active' : ''}`}
          fill="none"
          stroke="url(#solidGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          style={{
            stroke: isLineActive('center', node.id) ? '#3b82f6' : 'rgba(59, 130, 246, 0.7)'
          }}
        />
      ))}
    </svg>
  );
}

export default Connectors;
