// Configuration for hub implementation
export const hubConfig = {
  // Set to true to use @xyflow/react implementation, false for original
  useXYFlow: false,
  
  // Node positioning and styling
  nodeConfig: {
    width: 160,
    height: 120,
    radius: 280, // Base radius for node positioning
  },
  
  // Animation settings
  animation: {
    duration: 200,
    easing: 'ease',
  },
  
  // Connection line settings
  connections: {
    strokeWidth: 1,
    activeStrokeWidth: 2,
    strokeColor: 'rgba(255, 255, 255, 0.22)',
    activeStrokeColor: '#5bd0ff',
    glowFilter: 'drop-shadow(0 0 6px rgba(91, 208, 255, 0.55))',
  },
};

// Helper function to get the current implementation
export const getCurrentImplementation = () => {
  return hubConfig.useXYFlow ? 'xyflow' : 'original';
};

// Helper function to toggle implementation
export const toggleImplementation = () => {
  hubConfig.useXYFlow = !hubConfig.useXYFlow;
  return hubConfig.useXYFlow;
};
