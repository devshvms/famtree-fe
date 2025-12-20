import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Text, Line } from '@react-three/drei';
import * as THREE from 'three';
import type { Person, FamilyTreeNode } from '@core/types/familyTree.types';
import { Avatar3D } from './Avatar3D';
import { getAvatarConfig, getAvatarScale, calculateSpouseGroupPositions } from '@core/utils/avatarUtils';
import { VISUALIZATION_CONFIG } from '@core/config/visualization.config';
import { useTheme } from '@core/context/ThemeContext';

interface PersonNodeProps {
  person: Person;
  position: [number, number, number];
  isSelected: boolean;
  isHighlighted: boolean;
  isDimmed: boolean;
  onClick: () => void;
  onHover: (personId: string | null) => void;
}

const PersonNode = ({ person, position, isSelected, isHighlighted, isDimmed, onClick, onHover }: PersonNodeProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const billboardRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const { camera } = useThree();

  useFrame((state) => {
    const targetScale = isSelected || hovered || isHighlighted ? 1.3 : isDimmed ? 0.85 : 1;
    if (groupRef.current) {
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
    }
    
    if (sphereRef.current) {
      sphereRef.current.rotation.y += 0.002;
    }
    
    if (glowRef.current && glowRef.current.material && !Array.isArray(glowRef.current.material)) {
      const pulseScale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      glowRef.current.scale.setScalar(pulseScale);
      const material = glowRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = (isSelected || isHighlighted) ? 0.3 + Math.sin(state.clock.elapsedTime * 3) * 0.1 : 0;
    }
    
    if (billboardRef.current) {
      billboardRef.current.quaternion.copy(camera.quaternion);
    }
  });

  const avatarConfig = getAvatarConfig(person);
  const avatarScale = getAvatarScale(avatarConfig.age);
  
  const sphereColor = isSelected 
    ? VISUALIZATION_CONFIG.sphere.colors.selected 
    : isHighlighted
      ? '#fbbf24'
      : hovered 
        ? VISUALIZATION_CONFIG.sphere.colors.hovered 
        : VISUALIZATION_CONFIG.sphere.colors.default;
        
  const sphereOpacity = isDimmed 
    ? 0.05
    : isSelected 
      ? VISUALIZATION_CONFIG.sphere.opacity.selected 
      : isHighlighted || hovered 
        ? VISUALIZATION_CONFIG.sphere.opacity.hovered 
        : VISUALIZATION_CONFIG.sphere.opacity.default;
        
  const emissiveIntensity = isSelected || isHighlighted ? 0.5 : hovered ? 0.3 : 0.1;

  const handlePointerOver = () => {
    setHovered(true);
    onHover(person.id);
  };
  
  const handlePointerOut = () => {
    setHovered(false);
    onHover(null);
  };

  return (
    <group ref={groupRef} position={position}>
      <mesh
        ref={glowRef}
        visible={isSelected || isHighlighted}
      >
        <sphereGeometry args={[VISUALIZATION_CONFIG.sphere.radius * 1.4, 32, 32]} />
        <meshBasicMaterial
          color={isSelected ? '#00e68a' : '#fbbf24'}
          transparent={true}
          opacity={0}
          side={THREE.BackSide}
        />
      </mesh>
      
      <mesh
        ref={sphereRef}
        onClick={onClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <sphereGeometry args={[VISUALIZATION_CONFIG.sphere.radius, 32, 32]} />
        <meshStandardMaterial
          color={sphereColor}
          transparent={true}
          opacity={sphereOpacity}
          emissive={sphereColor}
          emissiveIntensity={emissiveIntensity}
          metalness={0.1}
          roughness={0.2}
        />
      </mesh>
      
      <group ref={billboardRef}>
        <Avatar3D config={avatarConfig} scale={avatarScale} />
        
        <Text
          position={[0, VISUALIZATION_CONFIG.text.name.yOffset, 0]}
          fontSize={VISUALIZATION_CONFIG.text.name.fontSize}
          color={VISUALIZATION_CONFIG.text.name.color}
          anchorX="center"
          anchorY="middle"
          outlineWidth={VISUALIZATION_CONFIG.text.name.outlineWidth}
          outlineColor={VISUALIZATION_CONFIG.text.name.outlineColor}
        >
          {person.firstName} {person.lastName}
        </Text>
        
        {avatarConfig.age > 0 && (
          <Text
            position={[0, VISUALIZATION_CONFIG.text.age.yOffset, 0]}
            fontSize={VISUALIZATION_CONFIG.text.age.fontSize}
            color={VISUALIZATION_CONFIG.text.age.color}
            anchorX="center"
            anchorY="middle"
          >
            Age: {avatarConfig.age}
          </Text>
        )}
      </group>
    </group>
  );
};

interface RelationshipLineProps {
  start: [number, number, number];
  end: [number, number, number];
  type: 'PARENT';
  isHighlighted: boolean;
  isDimmed: boolean;
}

const RelationshipLine = ({ start, end, isHighlighted, isDimmed }: RelationshipLineProps) => {
  const lineRef = useRef<any>(null);
  
  useFrame(() => {
    if (lineRef.current) {
      const targetOpacity = isDimmed ? 0.1 : isHighlighted ? 1 : 0.6;
      if (lineRef.current.material) {
        lineRef.current.material.opacity = THREE.MathUtils.lerp(
          lineRef.current.material.opacity || 0.6,
          targetOpacity,
          0.1
        );
      }
    }
  });
  
  const lineColor = isHighlighted ? '#fbbf24' : VISUALIZATION_CONFIG.relationships.parent.color;
  const lineWidth = isHighlighted ? 4 : VISUALIZATION_CONFIG.relationships.parent.lineWidth;
  
  return (
    <Line
      ref={lineRef}
      points={[start, end]}
      color={lineColor}
      lineWidth={lineWidth}
      dashed={VISUALIZATION_CONFIG.relationships.parent.dashed}
      transparent
      opacity={isDimmed ? 0.1 : isHighlighted ? 1 : 0.6}
    />
  );
};

interface FamilyTreeSceneProps {
  nodes: FamilyTreeNode[];
  selectedPersonId: string | null;
  hoveredPersonId: string | null;
  onNodeClick: (personId: string) => void;
  onNodeHover: (personId: string | null) => void;
}

const FamilyTreeScene = ({ nodes, selectedPersonId, hoveredPersonId, onNodeClick, onNodeHover }: FamilyTreeSceneProps) => {
  const getConnectedNodeIds = (personId: string | null): Set<string> => {
    if (!personId) return new Set();
    const connected = new Set<string>([personId]);
    const node = nodes.find(n => n.person.id === personId);
    if (node) {
      node.parents.forEach(p => connected.add(p.id));
      node.children.forEach(c => connected.add(c.id));
      node.spouses.forEach(s => connected.add(s.id));
    }
    return connected;
  };
  
  const highlightedNodes = getConnectedNodeIds(hoveredPersonId || selectedPersonId);
  const hasHighlight = highlightedNodes.size > 0;
  
  return (
    <>
      <ambientLight intensity={VISUALIZATION_CONFIG.lighting.ambient.intensity} />
      <pointLight 
        position={VISUALIZATION_CONFIG.lighting.point1.position} 
        intensity={VISUALIZATION_CONFIG.lighting.point1.intensity} 
      />
      <pointLight 
        position={VISUALIZATION_CONFIG.lighting.point2.position} 
        intensity={VISUALIZATION_CONFIG.lighting.point2.intensity} 
      />

      {nodes.map((node) => {
        const isHighlighted = highlightedNodes.has(node.person.id);
        const isDimmed = hasHighlight && !isHighlighted;
        
        return (
          <PersonNode
            key={node.person.id}
            person={node.person}
            position={node.position || [0, 0, 0]}
            isSelected={node.person.id === selectedPersonId}
            isHighlighted={isHighlighted && node.person.id !== selectedPersonId && node.person.id !== hoveredPersonId}
            isDimmed={isDimmed}
            onClick={() => onNodeClick(node.person.id)}
            onHover={onNodeHover}
          />
        );
      })}

      {nodes.map((node) => {
        const lines: React.ReactElement[] = [];
        
        node.children.forEach((child) => {
          const childNode = nodes.find(n => n.person.id === child.id);
          if (childNode && node.position && childNode.position) {
            const isLineHighlighted = highlightedNodes.has(node.person.id) && highlightedNodes.has(child.id);
            const isLineDimmed = hasHighlight && !isLineHighlighted;
            
            lines.push(
              <RelationshipLine
                key={`${node.person.id}-${child.id}`}
                start={node.position}
                end={childNode.position}
                type="PARENT"
                isHighlighted={isLineHighlighted}
                isDimmed={isLineDimmed}
              />
            );
          }
        });

        return lines;
      })}

      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={VISUALIZATION_CONFIG.camera.minDistance}
        maxDistance={VISUALIZATION_CONFIG.camera.maxDistance}
      />
    </>
  );
};

interface FamilyTreeVisualizationProps {
  nodes: FamilyTreeNode[];
  selectedPersonId: string | null;
  onNodeClick: (personId: string) => void;
}

export const FamilyTreeVisualization = ({ nodes, selectedPersonId, onNodeClick }: FamilyTreeVisualizationProps) => {
  const [layoutNodes, setLayoutNodes] = useState<FamilyTreeNode[]>([]);
  const [hoveredPersonId, setHoveredPersonId] = useState<string | null>(null);
  const { theme } = useTheme();
  
  const isDarkTheme = theme === 'midnight' || theme === 'velvet';
  const sceneBackground = isDarkTheme ? '#0f172a' : '#f8fafc';
  const fogColor = isDarkTheme ? '#0f172a' : '#f8fafc';

  useEffect(() => {
    const spouseGroups = new Map<string, Person[]>();
    const processedPersons = new Set<string>();
    
    nodes.forEach((node) => {
      if (processedPersons.has(node.person.id)) return;
      
      if (node.spouses.length > 0) {
        const group = [node.person, ...node.spouses];
        const groupKey = group.map(p => p.id).sort().join('-');
        
        if (!spouseGroups.has(groupKey)) {
          spouseGroups.set(groupKey, group);
          group.forEach(p => processedPersons.add(p.id));
        }
      }
    });
    
    const spousePositionMap = new Map<string, [number, number, number]>();
    let groupIndex = 0;
    
    spouseGroups.forEach((group) => {
      const angle = (groupIndex / Math.max(spouseGroups.size, 1)) * Math.PI * 2;
      const radius = VISUALIZATION_CONFIG.layout.baseRadius + 
        Math.floor(groupIndex / VISUALIZATION_CONFIG.layout.groupsPerRing) * 
        VISUALIZATION_CONFIG.layout.radiusIncrement;
      const centerX = Math.cos(angle) * radius;
      const centerZ = Math.sin(angle) * radius;
      const centerY = 0;
      
      const positions = calculateSpouseGroupPositions(
        group,
        [centerX, centerY, centerZ],
        VISUALIZATION_CONFIG.layout.spouseSpacing
      );
      
      positions.forEach((pos, personId) => {
        spousePositionMap.set(personId, pos);
      });
      
      groupIndex++;
    });
    
    const nodesWithPositions = nodes.map((node, index) => {
      if (node.position) return node;
      
      if (spousePositionMap.has(node.person.id)) {
        return {
          ...node,
          position: spousePositionMap.get(node.person.id)!,
        };
      }
      
      const angle = (index / nodes.length) * Math.PI * 2;
      const radius = VISUALIZATION_CONFIG.layout.defaultSpacing + Math.floor(index / 10) * 3;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = Math.random() * 2 - 1;

      return {
        ...node,
        position: [x, y, z] as [number, number, number],
      };
    });

    setLayoutNodes(nodesWithPositions);
  }, [nodes]);

  return (
    <div className="w-full h-full">
      <Canvas camera={{ 
        position: VISUALIZATION_CONFIG.camera.position, 
        fov: VISUALIZATION_CONFIG.camera.fov 
      }}>
        <color attach="background" args={[sceneBackground]} />
        <fog attach="fog" args={[
          fogColor, 
          VISUALIZATION_CONFIG.scene.fogNear, 
          VISUALIZATION_CONFIG.scene.fogFar
        ]} />
        <FamilyTreeScene
          nodes={layoutNodes}
          selectedPersonId={selectedPersonId}
          hoveredPersonId={hoveredPersonId}
          onNodeClick={onNodeClick}
          onNodeHover={setHoveredPersonId}
        />
      </Canvas>
    </div>
  );
};
