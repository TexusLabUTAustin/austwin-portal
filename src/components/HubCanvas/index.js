import { useState, useRef, useEffect } from 'react';
import { nodes } from '../../data/nodes';
import CenterBadge from '../CenterBadge';
import NodeTile from '../NodeTile';
import Connectors from '../Connectors';
import InfoPanel from '../InfoPanel';
import HubCanvasXYFlow from './HubCanvasXYFlow';
import { hubConfig } from '../../config/hubConfig';
import './styles.css';

function HubCanvas() {
  const [activeNodeId, setActiveNodeId] = useState(null);
  const [centerX, setCenterX] = useState(0);
  const [centerY, setCenterY] = useState(0);
  const [graphHeight, setGraphHeight] = useState(800);
  const [useXYFlow, setUseXYFlow] = useState(hubConfig.useXYFlow);
  const canvasRef = useRef(null);
  const graphRef = useRef(null);

  useEffect(() => {
    const updateCenter = () => {
      if (graphRef.current) {
        const rect = graphRef.current.getBoundingClientRect();
        setCenterX(rect.width / 2);
        setCenterY(rect.height / 2);
      }
    };

    updateCenter();
    window.addEventListener('resize', updateCenter);
    return () => window.removeEventListener('resize', updateCenter);
  }, []);

  // Calculate required height based on node positions
  useEffect(() => {
    const calculateRequiredHeight = () => {
      if (!graphRef.current) return;

      const rect = graphRef.current.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate the maximum Y position of any node
      let maxY = 0;
      nodes.forEach(node => {
        const angle = (node.angle * Math.PI) / 180;
        const y = centerY + node.r * Math.sin(angle);
        // Add half the node height (100px) to account for the node's bottom edge
        const nodeBottomY = y + 100;
        maxY = Math.max(maxY, nodeBottomY);
      });

      // Add padding to ensure nodes aren't cut off
      const requiredHeight = maxY + 100; // 100px bottom padding
      setGraphHeight(requiredHeight);
    };

    calculateRequiredHeight();
    window.addEventListener('resize', calculateRequiredHeight);
    return () => window.removeEventListener('resize', calculateRequiredHeight);
  }, []);

  const getNodePosition = (angle, r) => {
    const rad = (angle * Math.PI) / 180;
    return {
      x: centerX + r * Math.cos(rad),
      y: centerY + r * Math.sin(rad)
    };
  };

  const handleActivate = (nodeId) => {
    setActiveNodeId(nodeId);
  };

  // Toggle between implementations
  const toggleImplementation = () => {
    const newValue = !useXYFlow;
    setUseXYFlow(newValue);
    hubConfig.useXYFlow = newValue;
  };

  if (useXYFlow) {
    return (
      <div className="hub-canvas" ref={canvasRef}>
        <button 
          className="toggle-button"
          onClick={toggleImplementation}
          title="Switch to original implementation"
        >
          Switch to Original
        </button>
        <HubCanvasXYFlow 
          activeNodeId={activeNodeId}
          onActivate={handleActivate}
        />
      </div>
    );
  }

  return (
    <div className="hub-canvas" ref={canvasRef}>
      <button 
        className="toggle-button"
        onClick={toggleImplementation}
        title="Switch to @xyflow/react implementation"
      >
        Switch to XYFlow
      </button>
      
      {/* Title Section */}
      <div className="title-section">
        <h1 className="main-title">
          <span className="title-line title-line-1">AUSTWIN</span>
        </h1>
        
        <div className="subtitle-section">
          <p className="subtitle">
            connecting AI, ideas, data & decisions
          </p>
          
          <div className="definition-container">
            <p className="definition">
              Our definition of a city digital twin – end to end system that is not just about infrastructure & city activities, but a coupled entity with weather shocks & stressors, risks and smart sensing and data to decision.
            </p>
          </div>
        </div>
      </div>
      
      {/* Graph Section */}
      <div 
        className="graph-section" 
        ref={graphRef}
        style={{ height: `${graphHeight}px` }}
      >
        <Connectors 
          activeNodeId={activeNodeId} 
          centerX={centerX} 
          centerY={centerY} 
        />
        
        <CenterBadge onActivate={handleActivate} />
        
        {nodes.map(node => {
          const position = getNodePosition(node.angle, node.r);
          return (
            <div
              key={node.id}
              className="node-container"
              style={{
                left: position.x,
                top: position.y
              }}
            >
              <NodeTile node={node} onActivate={handleActivate} />
            </div>
          );
        })}
      </div>
      
      <InfoPanel activeNodeId={activeNodeId} />
    </div>
  );
}

export default HubCanvas;
