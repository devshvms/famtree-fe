export const VISUALIZATION_CONFIG = {
  sphere: {
    radius: 0.8,
    opacity: {
      default: 0.15,
      hovered: 0.25,
      selected: 0.3,
    },
    colors: {
      default: '#ffffff',
      hovered: '#fbbf24',
      selected: '#00e68a',
    },
  },
  
  avatar: {
    baseScale: 1.0,
    ageScaling: {
      infant: { maxAge: 2, scale: 0.3 },
      toddler: { maxAge: 5, scale: 0.4 },
      child: { maxAge: 10, scale: 0.5 },
      preteen: { maxAge: 15, scale: 0.7 },
      teen: { maxAge: 18, scale: 0.85 },
      adult: { maxAge: 999, scale: 1.0 },
    },
  },
  
  layout: {
    baseRadius: 8,
    radiusIncrement: 4,
    groupsPerRing: 8,
    spouseSpacing: 1.6,
    defaultSpacing: 5,
  },
  
  text: {
    name: {
      fontSize: 0.25,
      color: '#ffffff',
      outlineWidth: 0.02,
      outlineColor: '#000000',
      yOffset: -1.1,
    },
    age: {
      fontSize: 0.18,
      color: '#a0aec0',
      yOffset: -1.4,
    },
  },
  
  animation: {
    scaleSpeed: 0.1,
    rotationSpeed: 0.002,
    hoverScale: 1.2,
    selectedScale: 1.2,
  },
  
  camera: {
    position: [0, 5, 15] as [number, number, number],
    fov: 60,
    minDistance: 5,
    maxDistance: 50,
  },
  
  lighting: {
    ambient: {
      intensity: 0.5,
    },
    point1: {
      position: [10, 10, 10] as [number, number, number],
      intensity: 1,
    },
    point2: {
      position: [-10, -10, -10] as [number, number, number],
      intensity: 0.5,
    },
  },
  
  scene: {
    backgroundColor: '#0a0a0a',
    fogColor: '#0a0a0a',
    fogNear: 10,
    fogFar: 50,
  },
  
  relationships: {
    parent: {
      color: '#00e68a',
      lineWidth: 2,
      dashed: false,
    },
  },
};

export type VisualizationConfig = typeof VISUALIZATION_CONFIG;
