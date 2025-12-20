import { useEffect, useRef, useMemo } from 'react';
import ForceGraph3D from 'react-force-graph-3d';
import * as THREE from 'three';
import SpriteText from 'three-spritetext';
import type { FamilyTreeNode } from '@core/types/familyTree.types';
import { getAvatarConfig, getAvatarScale } from '@core/utils/avatarUtils';
import { useTheme } from '@core/context/ThemeContext';

interface ForceGraphVisualizationProps {
  nodes: FamilyTreeNode[];
  selectedPersonId: string | null;
  onNodeClick: (personId: string) => void;
}

interface GraphNode {
  id: string;
  name: string;
  person: FamilyTreeNode;
  group: string;
}

interface GraphLink {
  source: string;
  target: string;
  type: 'parent' | 'spouse';
}

const createAvatarMesh = (node: GraphNode): THREE.Group => {
  const group = new THREE.Group();
  const person = node.person.person;
  const avatarConfig = getAvatarConfig(person);
  const avatarScale = getAvatarScale(avatarConfig.age);
  
  const sphereRadius = 6.0;
  const sphereColor = person.isAlive 
    ? '#86efac'
    : '#9ca3af';
  
  const sphereGeometry = new THREE.SphereGeometry(sphereRadius, 32, 32);
  const sphereMaterial = new THREE.MeshStandardMaterial({
    color: sphereColor,
    transparent: true,
    opacity: 0.1,
    metalness: 0.0,
    roughness: 0.8,
    side: THREE.DoubleSide,
  });
  
  const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
  group.add(sphere);
  
  const avatarGroup = new THREE.Group();
  
  const totalAvatarHeight = 10.0 * avatarScale;
  const scaleFactor = (sphereRadius * 2 * 0.9) / totalAvatarHeight;
  
  const headSize = 1.1 * avatarScale * scaleFactor;
  const bodyHeight = 2.5 * avatarScale * scaleFactor;
  const bodyWidth = 0.9 * avatarScale * scaleFactor;
  const limbWidth = 0.4 * avatarScale * scaleFactor;
  const limbLength = 1.75 * avatarScale * scaleFactor;
  
  const clothingColor = avatarConfig.gender === 'MALE' 
    ? '#4a5568' 
    : avatarConfig.gender === 'FEMALE' 
      ? '#ed64a6' 
      : '#9f7aea';
  
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(headSize, 16, 16),
    new THREE.MeshStandardMaterial({ color: avatarConfig.skinTone })
  );
  head.position.set(0, headSize, 0);
  avatarGroup.add(head);
  
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(headSize * 0.9, 16, 16),
    new THREE.MeshStandardMaterial({ color: avatarConfig.hairColor })
  );
  hair.position.set(0, headSize * 1.6, 0);
  avatarGroup.add(hair);
  
  const leftEye = new THREE.Mesh(
    new THREE.SphereGeometry(headSize * 0.15, 8, 8),
    new THREE.MeshStandardMaterial({ color: '#2d3748' })
  );
  leftEye.position.set(-headSize * 0.35, headSize, headSize * 0.5);
  avatarGroup.add(leftEye);
  
  const rightEye = new THREE.Mesh(
    new THREE.SphereGeometry(headSize * 0.15, 8, 8),
    new THREE.MeshStandardMaterial({ color: '#2d3748' })
  );
  rightEye.position.set(headSize * 0.35, headSize, headSize * 0.5);
  avatarGroup.add(rightEye);
  
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(bodyWidth, bodyHeight, bodyWidth * 0.7),
    new THREE.MeshStandardMaterial({ color: clothingColor })
  );
  body.position.set(0, -bodyHeight / 2, 0);
  avatarGroup.add(body);
  
  const leftArm = new THREE.Mesh(
    new THREE.CapsuleGeometry(limbWidth, limbLength, 8, 16),
    new THREE.MeshStandardMaterial({ color: avatarConfig.skinTone })
  );
  leftArm.position.set(-bodyWidth * 0.7, -bodyHeight * 0.3, 0);
  avatarGroup.add(leftArm);
  
  const rightArm = new THREE.Mesh(
    new THREE.CapsuleGeometry(limbWidth, limbLength, 8, 16),
    new THREE.MeshStandardMaterial({ color: avatarConfig.skinTone })
  );
  rightArm.position.set(bodyWidth * 0.7, -bodyHeight * 0.3, 0);
  avatarGroup.add(rightArm);
  
  const leftLeg = new THREE.Mesh(
    new THREE.CapsuleGeometry(limbWidth, limbLength, 8, 16),
    new THREE.MeshStandardMaterial({ color: '#4a5568' })
  );
  leftLeg.position.set(-bodyWidth * 0.3, -bodyHeight - limbLength * 0.5, 0);
  avatarGroup.add(leftLeg);
  
  const rightLeg = new THREE.Mesh(
    new THREE.CapsuleGeometry(limbWidth, limbLength, 8, 16),
    new THREE.MeshStandardMaterial({ color: '#4a5568' })
  );
  rightLeg.position.set(bodyWidth * 0.3, -bodyHeight - limbLength * 0.5, 0);
  avatarGroup.add(rightLeg);
  
  group.add(avatarGroup);
  
  const nameLabel = new SpriteText(`${person.firstName} ${person.lastName}`, 1.05);
  nameLabel.color = '#ffffff';
  nameLabel.backgroundColor = 'transparent';
  nameLabel.padding = 0;
  nameLabel.position.set(0, -sphereRadius - 0.5, 0);
  group.add(nameLabel);
  
  return group;
};

export const ForceGraphVisualization = ({ nodes, selectedPersonId: _selectedPersonId, onNodeClick }: ForceGraphVisualizationProps) => {
  const fgRef = useRef<any>(null);
  const { theme } = useTheme();
  
  const graphData = useMemo(() => {
    const graphNodes: GraphNode[] = nodes.map(node => ({
      id: node.person.id,
      name: `${node.person.firstName} ${node.person.lastName}`,
      person: node,
      group: node.person.gender,
    }));
    
    const graphLinks: GraphLink[] = [];
    const processedSpouses = new Set<string>();
    
    nodes.forEach(node => {
      node.children.forEach(child => {
        graphLinks.push({
          source: node.person.id,
          target: child.id,
          type: 'parent',
        });
      });
      
      node.spouses.forEach(spouse => {
        const linkKey = [node.person.id, spouse.id].sort().join('-');
        if (!processedSpouses.has(linkKey)) {
          graphLinks.push({
            source: node.person.id,
            target: spouse.id,
            type: 'spouse',
          });
          processedSpouses.add(linkKey);
        }
      });
    });
    
    return { nodes: graphNodes, links: graphLinks };
  }, [nodes]);
  
  useEffect(() => {
    if (fgRef.current) {
      const fg = fgRef.current;
      
      const chargeForce = fg.d3Force('charge');
      if (chargeForce) {
        chargeForce.strength(-300);
      }
      
      const linkForce = fg.d3Force('link');
      if (linkForce) {
        linkForce.distance((link: GraphLink) => link.type === 'spouse' ? 50 : 100);
      }
      
      fg.cameraPosition({ z: 300 });
    }
  }, []);
  
  const handleNodeClick = (node: any) => {
    if (node && node.id) {
      onNodeClick(node.id);
    }
  };
  
  const backgroundColor = theme === 'matrix' ? '#0a0a0a' : '#1a202c';
  
  return (
    <div className="w-full h-full">
      <ForceGraph3D
        ref={fgRef}
        graphData={graphData}
        backgroundColor={backgroundColor}
        nodeLabel="name"
        nodeThreeObject={(node: any) => createAvatarMesh(node)}
        nodeThreeObjectExtend={false}
        onNodeClick={handleNodeClick}
        linkColor={(link: any) => link.type === 'spouse' ? '#ec4899' : '#00e68a'}
        linkWidth={(link: any) => link.type === 'spouse' ? 2 : 2}
        linkOpacity={0.6}
        linkDirectionalParticles={(link: any) => link.type === 'parent' ? 2 : 0}
        linkDirectionalParticleWidth={2}
        linkDirectionalParticleSpeed={0.005}
        linkDirectionalParticleColor={() => '#00e68a'}
        enableNodeDrag={true}
        enableNavigationControls={true}
        showNavInfo={false}
        nodeRelSize={6}
      />
    </div>
  );
};
