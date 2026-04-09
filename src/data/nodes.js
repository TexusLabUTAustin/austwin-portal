export const partners = [
  { id: 'texuslab', label: 'TeXUSLab', route: '/partners/texuslab' },
  { id: 'utcolab', label: 'UT City CoLab', route: '/partners/ut-city-colab' }
];
export const nodes = [
  { 
    id: 'local-shocks', 
    label: 'Large Scale Shocks & Stressors', 
    route: '/local-shocks', 
    angle: 0, 
    r: 540,
    blurb: ['AI/ML shock detection', 'Sensors fusion', 'Actionable alerts'],
    image: '/images/local-shocks.svg'
  },
  { 
    id: 'fire', 
    label: 'Fire', 
    route: 'https://fire.austindigitaltwin.com/', 
    angle: 30, 
    r: 560,
    blurb: ['Wildfire risk', 'Exposure & response', 'What-if scenarios'],
    image: '/images/fire2.svg'
  },
  { 
    id: 'energy', 
    label: 'Energy', 
    route: '/energy', 
    angle: 60, 
    r: 520,
    blurb: ['Demand & resilience', 'Grid constraints', 'Heat-energy coupling'],
    image: '/images/energy.svg'
  },
  { 
    id: 'infra', 
    label: 'Infra', 
    route: '/infra', 
    angle: 90, 
    r: 500,
    blurb: ['Assets & lifelines', 'Condition & risk', 'Prioritization'],
    image: '/images/infra.svg'
  },
  { 
    id: 'heat', 
    label: 'Heat', 
    route: 'https://coolest-route-planner.vercel.app/', 
    angle: 120, 
    r: 520,
    blurb: ['3D city visualization (Cesium)', 'Thermal layers', 'Scenario playback'],
    image: '/images/cesium-heat.svg'
  },
  { 
    id: 'utwin', 
    label: 'UTwin', 
    route: 'https://us.opencitiesplanner.bentley.com/university-of-texas/utwin', 
    angle: 150, 
    r: 640,
    blurb: ['Unit-level twin', 'Ops & workflows', 'UT ecosystem'],
    image: '/images/uttwin.svg'
  },
  { 
    id: 'austwin', 
    label: 'AUStwin', 
    route: '/austwin', 
    angle: 180, 
    r: 630,
    blurb: ['Austin city twin', 'Policy sandbox', 'Community insights'],
    image: '/images/austwin.svg'
  }
];
