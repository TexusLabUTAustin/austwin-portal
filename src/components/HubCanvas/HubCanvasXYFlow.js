import React, { useCallback, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ReactFlow,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  addEdge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { nodes as hubNodes } from '../../data/nodes';
import CenterBadge from '../CenterBadge';
import InfoPanel from '../InfoPanel';
import './HubCanvasXYFlow.css';

// Custom node component for our tiles
const HubNode = ({ data, id }) => {
  const navigate = useNavigate();

  const handleMouseEnter = () => {
    if (data.onActivate) {
      data.onActivate(id);
    }
  };

  const handleMouseLeave = () => {
    if (data.onActivate) {
      data.onActivate(null);
    }
  };

  const handleClick = () => {
    if (/^https?:\/\//i.test(data.route)) {
      window.open(data.route, '_blank', 'noopener,noreferrer');
      return;
    }
    navigate(data.route);
  };

  return (
    <div
      className="hub-node"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <div className="node-content">
        {data.image && (
          <div className="node-image">
            <img src={data.image} alt={data.label} />
          </div>
        )}
        <h3 className="node-title">{data.label}</h3>
        <p className="node-subtitle">{data.blurb[0]}</p>
      </div>
    </div>
  );
};

const nodeTypes = {
  hubNode: HubNode,
};

function HubCanvasXYFlow({ activeNodeId, onActivate }) {
  // Convert our hub nodes to XYFlow nodes
  const initialNodes = useMemo(() => {
    return hubNodes.map((node, index) => {
      const angle = (node.angle * Math.PI) / 180;
      const radius = node.r;
      const x = 400 + radius * Math.cos(angle);
      const y = 300 + radius * Math.sin(angle);

      return {
        id: node.id,
        type: 'hubNode',
        position: { x, y },
        data: {
          ...node,
          onActivate,
        },
        draggable: false,
        selectable: false,
      };
    });
  }, [onActivate]);

  // Create edges from center to each node
  const initialEdges = useMemo(() => {
    const edges = [];
    
    // Center to node connections
    hubNodes.forEach((node) => {
      edges.push({
        id: `center-${node.id}`,
        source: 'center',
        target: node.id,
        type: 'smoothstep',
        style: {
          stroke: 'rgba(30, 41, 59, 0.22)',
          strokeWidth: 1,
        },
        animated: false,
      });
    });

    // Node to node ring connections
    hubNodes.forEach((node, index) => {
      const nextNode = hubNodes[(index + 1) % hubNodes.length];
      edges.push({
        id: `${node.id}-${nextNode.id}`,
        source: node.id,
        target: nextNode.id,
        type: 'smoothstep',
        style: {
          stroke: 'rgba(30, 41, 59, 0.22)',
          strokeWidth: 1,
        },
        animated: false,
      });
    });

    return edges;
  }, []);

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update edge styles based on active node
  const updateEdgeStyles = useCallback(() => {
    setEdges((eds) =>
      eds.map((edge) => {
        const isActive = activeNodeId === 'center' 
          ? edge.source === 'center' || edge.target === 'center'
          : edge.source === activeNodeId || edge.target === activeNodeId;

        return {
          ...edge,
          style: {
            ...edge.style,
            stroke: isActive ? '#3b82f6' : 'rgba(30, 41, 59, 0.22)',
            strokeWidth: isActive ? 2 : 1,
            filter: isActive ? 'drop-shadow(0 0 6px rgba(59, 130, 246, 0.55))' : 'none',
          },
        };
      })
    );
  }, [activeNodeId, setEdges]);

  // Update edge styles when activeNodeId changes
  useEffect(() => {
    updateEdgeStyles();
  }, [activeNodeId, updateEdgeStyles]);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="hub-canvas-xyflow">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
        className="react-flow-container"
      >
        <Background />
        <Controls showInteractive={false} />
      </ReactFlow>
      
      {/* Center badge overlay */}
      <div className="center-badge-overlay">
        <CenterBadge onActivate={onActivate} />
      </div>
      
      {/* Info panel overlay */}
      <InfoPanel activeNodeId={activeNodeId} />
    </div>
  );
}

export default HubCanvasXYFlow;
