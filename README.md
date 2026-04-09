# DT Webpage - Digital Twin Hub

A radial hub homepage showcasing a digital twin ecosystem with interconnected nodes for climate, energy, and infrastructure insights.

## Features

- **Radial Hub Design**: Central TeXUS logo with interconnected tiles in a circular layout
- **Interactive Connections**: Hover effects that highlight connections between nodes
- **Responsive Design**: Works on desktop and mobile devices
- **Accessibility**: Semantic HTML, keyboard navigation, focus management, and reduced motion support
- **Page Transitions**: Smooth animations using Framer Motion
- **Dark Theme**: Modern, professional dark theme with accent colors
- **Dual Implementation**: Choose between original CSS-based or @xyflow/react implementation

## Tech Stack

- **React 19** with JavaScript (no TypeScript)
- **React Router DOM** for routing
- **Framer Motion** for animations
- **@xyflow/react** for alternative node-based implementation
- **CSS Modules** for styling (no Tailwind, no CSS-in-JS)
- **Create React App** for build tooling

## Dual Implementation

This project includes two different implementations of the hub:

### 1. Original Implementation (Default)
- Pure CSS-based positioning and animations
- Custom SVG connectors
- Lightweight and performant
- Full control over styling and behavior

### 2. @xyflow/react Implementation
- Node-based graph visualization
- Built-in edge management and animations
- More interactive features (zoom, pan, etc.)
- Professional graph library with extensive customization

### Switching Between Implementations

**Runtime Toggle**: Use the toggle button in the top-right corner of the hub to switch between implementations.

**Configuration**: Edit `src/config/hubConfig.js` to set the default implementation:
```javascript
export const hubConfig = {
  useXYFlow: false, // Set to true for @xyflow/react, false for original
  // ... other config options
};
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header/         # Navigation header
│   ├── Footer/         # Site footer
│   ├── CenterBadge/    # Central TeXUS logo
│   ├── HubCanvas/      # Main hub container (with toggle)
│   │   ├── HubCanvasXYFlow.js  # @xyflow/react implementation
│   │   └── HubCanvasXYFlow.css # XYFlow styles
│   ├── NodeTile/       # Individual hub nodes (original)
│   ├── Connectors/     # SVG connection lines (original)
│   ├── InfoPanel/      # Node information display
│   └── PageShell/      # Page wrapper with animations
├── pages/              # Route pages
│   ├── Home/           # Hub homepage
│   ├── LocalShocks/    # AI/ML shock detection
│   ├── Fire/           # Wildfire risk assessment
│   ├── Energy/         # Demand forecasting
│   ├── Infra/          # Infrastructure monitoring
│   ├── CesiumHeat/     # 3D visualization
│   ├── UTTwin/         # Unit-level digital twin
│   ├── AUSTWIN/        # Austin city twin
│   ├── Partners_TeXUSLab/    # Research partner
│   ├── Partners_UTCityCoLab/ # Urban innovation partner
│   └── NotFound/       # 404 page
├── data/               # Data files
│   └── nodes.js        # Node positions and content
├── config/             # Configuration files
│   └── hubConfig.js    # Implementation settings
├── styles/             # Global styles
│   ├── reset.css       # CSS reset
│   ├── theme.css       # Design tokens
│   └── utilities.css   # Utility classes
├── routes.js           # Route configuration
├── App.js              # Main app component
└── index.js            # App entry point
```

## Hub Nodes

The radial hub features 7 interconnected nodes:

1. **Local Shocks** - AI/ML shock detection with sensor fusion
2. **Fire** - Wildfire risk assessment and response planning
3. **Energy** - Demand forecasting and grid resilience
4. **Infra** - Infrastructure assets and lifelines monitoring
5. **Cesium/Heat** - 3D city visualization with thermal layers
6. **UTTwin** - Unit-level digital twin for operations
7. **AUSTWIN** - Austin city digital twin for policy sandbox

## Partners

- **TeXUSLab** - Research and development in climate and energy systems
- **UT City CoLab** - Urban innovation and community engagement

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dt-webpage
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## Design System

### Colors
- Background: `#0b0f14`
- Surface: `#0f1620`
- Ink: `#e7e9ec`
- Muted: `#9aa5b1`
- Accent: `#5bd0ff`
- Line: `rgba(231, 233, 236, 0.08)`

### Spacing
- Space 1: 6px
- Space 2: 10px
- Space 3: 16px
- Space 4: 24px
- Space 5: 40px

### Border Radius
- Default: 16px

## Accessibility Features

- Semantic HTML landmarks
- Keyboard navigation support
- Focus management with visible focus rings
- Screen reader support
- Reduced motion preferences respected
- High contrast color scheme
- Proper heading hierarchy

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

The app can be deployed to any static hosting service:

1. Build the project:
```bash
npm run build
```

2. Deploy the `build` folder to your hosting service.

## License

This project is licensed under the MIT License.
