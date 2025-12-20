import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Line } from '@react-three/drei';
import * as THREE from 'three';
import type { Person, FamilyTreeNode } from '@core/types/familyTree.types';

interface PersonNodeProps {
  person: Person;
  position: [number, number, number];
  isSelected: boolean;
  onClick: () => void;
}

const PersonNode = ({ person, position, isSelected, onClick }: PersonNodeProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (meshRef.current && (isSelected || hovered)) {
      meshRef.current.scale.lerp(new THREE.Vector3(1.3, 1.3, 1.3), 0.1);
    } else if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
    }
  });

  const color = isSelected ? '#00e68a' : person.gender === 'MALE' ? '#3b82f6' : person.gender === 'FEMALE' ? '#ec4899' : '#8b5cf6';

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isSelected || hovered ? 0.5 : 0.2}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>
      <Text
        position={[0, -0.8, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {person.firstName} {person.lastName}
      </Text>
    </group>
  );
};

interface RelationshipLineProps {
  start: [number, number, number];
  end: [number, number, number];
  type: 'PARENT' | 'SPOUSE';
}

const RelationshipLine = ({ start, end, type }: RelationshipLineProps) => {
  const color = type === 'SPOUSE' ? '#ec4899' : '#00e68a';
  const lineWidth = type === 'SPOUSE' ? 3 : 2;

  return (
    <Line
      points={[start, end]}
      color={color}
      lineWidth={lineWidth}
      dashed={type === 'SPOUSE'}
    />
  );
};

interface FamilyTreeSceneProps {
  nodes: FamilyTreeNode[];
  selectedPersonId: string | null;
  onNodeClick: (personId: string) => void;
}

const FamilyTreeScene = ({ nodes, selectedPersonId, onNodeClick }: FamilyTreeSceneProps) => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />

      {nodes.map((node) => (
        <PersonNode
          key={node.person.id}
          person={node.person}
          position={node.position || [0, 0, 0]}
          isSelected={node.person.id === selectedPersonId}
          onClick={() => onNodeClick(node.person.id)}
        />
      ))}

      {nodes.map((node) => {
        const lines: React.ReactElement[] = [];
        
        node.children.forEach((child) => {
          const childNode = nodes.find(n => n.person.id === child.id);
          if (childNode && node.position && childNode.position) {
            lines.push(
              <RelationshipLine
                key={`${node.person.id}-${child.id}`}
                start={node.position}
                end={childNode.position}
                type="PARENT"
              />
            );
          }
        });

        node.spouses.forEach((spouse) => {
          const spouseNode = nodes.find(n => n.person.id === spouse.id);
          if (spouseNode && node.position && spouseNode.position) {
            lines.push(
              <RelationshipLine
                key={`${node.person.id}-spouse-${spouse.id}`}
                start={node.position}
                end={spouseNode.position}
                type="SPOUSE"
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
        minDistance={5}
        maxDistance={50}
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

  useEffect(() => {
    const nodesWithPositions = nodes.map((node, index) => {
      if (node.position) return node;

      const angle = (index / nodes.length) * Math.PI * 2;
      const radius = 5 + Math.floor(index / 10) * 3;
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
      <Canvas camera={{ position: [0, 5, 15], fov: 60 }}>
        <color attach="background" args={['#0a0a0a']} />
        <fog attach="fog" args={['#0a0a0a', 10, 50]} />
        <FamilyTreeScene
          nodes={layoutNodes}
          selectedPersonId={selectedPersonId}
          onNodeClick={onNodeClick}
        />
      </Canvas>
    </div>
  );
};
