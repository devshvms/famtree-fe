import { useEffect, useRef, useMemo } from 'react';
import ForceGraph3D from 'react-force-graph-3d';
import * as THREE from 'three';
import SpriteText from 'three-spritetext';
import type { FamilyTreeNode } from '@core/types/familyTree.types';
import { getDetailedAvatarSpec } from '@core/utils/avatarUtils';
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
  const avatarSpec = getDetailedAvatarSpec(person);
  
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
  const { dims, colors } = avatarSpec;
  
  const totalAvatarHeight = dims.height;
  const scaleFactor = (sphereRadius * 2 * 0.70) / totalAvatarHeight;
  
  const avatarHeightScaled = totalAvatarHeight * scaleFactor;
  const verticalOffset = -avatarHeightScaled / 2;
  
  const mk = (color: string, roughness = 0.85) =>
    new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness: 0.0,
    });

  const mats = {
    skin: mk(colors.skin, 0.8),
    hair: mk(colors.hair, 0.9),
    shirt: mk(colors.shirt, 0.85),
    pants: mk(colors.pants, 0.9),
    shoes: mk(colors.shoes, 0.95),
    eye: mk(colors.eye, 0.2),
    mouth: mk(colors.mouth, 0.35),
  };

  const hipY = dims.legH * scaleFactor;
  const upperOrigin: [number, number, number] = [0, hipY, 0];

  const torsoCenterY = (dims.torsoH / 2) * scaleFactor;
  const neckCenterY = (dims.torsoH + dims.neckH / 2) * scaleFactor;
  const headCenterY = (dims.torsoH + dims.neckH + dims.headR) * scaleFactor;

  const faceZ = dims.headR * 0.78 * scaleFactor;

  const shoulderY = dims.torsoH * 0.82 * scaleFactor;
  const shoulderX = (dims.torsoW / 2 + dims.armR * 0.7) * scaleFactor;

  const legX = dims.hipW * 0.22 * scaleFactor;

  const leftLeg = new THREE.Mesh(
    new THREE.CylinderGeometry(
      dims.legR * scaleFactor,
      dims.legR * scaleFactor,
      dims.legH * scaleFactor,
      16
    ),
    mats.pants
  );
  leftLeg.castShadow = true;
  leftLeg.position.set(-legX, dims.legH * scaleFactor / 2 + verticalOffset, 0);
  avatarGroup.add(leftLeg);

  const rightLeg = new THREE.Mesh(
    new THREE.CylinderGeometry(
      dims.legR * scaleFactor,
      dims.legR * scaleFactor,
      dims.legH * scaleFactor,
      16
    ),
    mats.pants
  );
  rightLeg.castShadow = true;
  rightLeg.position.set(legX, dims.legH * scaleFactor / 2 + verticalOffset, 0);
  avatarGroup.add(rightLeg);

  const leftShoe = new THREE.Mesh(
    new THREE.BoxGeometry(
      dims.footW * scaleFactor,
      dims.footH * scaleFactor,
      dims.footL * scaleFactor
    ),
    mats.shoes
  );
  leftShoe.castShadow = true;
  leftShoe.position.set(-legX, dims.footH * scaleFactor / 2 + verticalOffset, dims.footL * 0.2 * scaleFactor);
  avatarGroup.add(leftShoe);

  const rightShoe = new THREE.Mesh(
    new THREE.BoxGeometry(
      dims.footW * scaleFactor,
      dims.footH * scaleFactor,
      dims.footL * scaleFactor
    ),
    mats.shoes
  );
  rightShoe.castShadow = true;
  rightShoe.position.set(legX, dims.footH * scaleFactor / 2 + verticalOffset, dims.footL * 0.2 * scaleFactor);
  avatarGroup.add(rightShoe);

  const upperBody = new THREE.Group();
  upperBody.position.set(upperOrigin[0], upperOrigin[1] + verticalOffset, upperOrigin[2]);
  upperBody.rotation.set(dims.hunch, 0, 0);

  const torso = new THREE.Mesh(
    new THREE.BoxGeometry(
      dims.torsoW * scaleFactor,
      dims.torsoH * scaleFactor,
      dims.torsoD * scaleFactor
    ),
    mats.shirt
  );
  torso.castShadow = true;
  torso.position.set(0, torsoCenterY, 0);
  upperBody.add(torso);

  if (dims.belly > 0.001) {
    const belly = new THREE.Mesh(
      new THREE.SphereGeometry(dims.belly * scaleFactor, 18, 18),
      mats.shirt
    );
    belly.castShadow = true;
    belly.position.set(0, dims.torsoH * 0.45 * scaleFactor, dims.torsoD * 0.55 * scaleFactor);
    upperBody.add(belly);
  }

  if (avatarSpec.gender === "FEMALE" && avatarSpec.ageGroup !== "infant" && avatarSpec.ageGroup !== "preteen") {
    const chestSize = dims.torsoD * 0.35 * scaleFactor;
    const leftBreast = new THREE.Mesh(
      new THREE.SphereGeometry(chestSize, 16, 16),
      mats.shirt
    );
    leftBreast.castShadow = true;
    leftBreast.position.set(
      -dims.torsoW * 0.18 * scaleFactor,
      dims.torsoH * 0.72 * scaleFactor,
      dims.torsoD * 0.55 * scaleFactor
    );
    leftBreast.scale.set(0.85, 1.0, 0.9);
    upperBody.add(leftBreast);

    const rightBreast = new THREE.Mesh(
      new THREE.SphereGeometry(chestSize, 16, 16),
      mats.shirt
    );
    rightBreast.castShadow = true;
    rightBreast.position.set(
      dims.torsoW * 0.18 * scaleFactor,
      dims.torsoH * 0.72 * scaleFactor,
      dims.torsoD * 0.55 * scaleFactor
    );
    rightBreast.scale.set(0.85, 1.0, 0.9);
    upperBody.add(rightBreast);
  }

  const leftArmGroup = new THREE.Group();
  leftArmGroup.position.set(-shoulderX, shoulderY, 0);
  leftArmGroup.rotation.set(0, 0, Math.PI / 14);
  const leftArmCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(
      dims.armR * scaleFactor,
      dims.armR * scaleFactor,
      dims.armL * scaleFactor,
      14
    ),
    mats.shirt
  );
  leftArmCyl.castShadow = true;
  leftArmCyl.position.set(0, -dims.armL * scaleFactor / 2, 0);
  leftArmGroup.add(leftArmCyl);
  const leftHand = new THREE.Mesh(
    new THREE.SphereGeometry(dims.handR * scaleFactor, 16, 16),
    mats.skin
  );
  leftHand.castShadow = true;
  leftHand.position.set(0, -dims.armL * scaleFactor, 0);
  leftArmGroup.add(leftHand);
  upperBody.add(leftArmGroup);

  const rightArmGroup = new THREE.Group();
  rightArmGroup.position.set(shoulderX, shoulderY, 0);
  rightArmGroup.rotation.set(0, 0, -Math.PI / 14);
  const rightArmCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(
      dims.armR * scaleFactor,
      dims.armR * scaleFactor,
      dims.armL * scaleFactor,
      14
    ),
    mats.shirt
  );
  rightArmCyl.castShadow = true;
  rightArmCyl.position.set(0, -dims.armL * scaleFactor / 2, 0);
  rightArmGroup.add(rightArmCyl);
  const rightHand = new THREE.Mesh(
    new THREE.SphereGeometry(dims.handR * scaleFactor, 16, 16),
    mats.skin
  );
  rightHand.castShadow = true;
  rightHand.position.set(0, -dims.armL * scaleFactor, 0);
  rightArmGroup.add(rightHand);
  upperBody.add(rightArmGroup);

  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(
      dims.headR * 0.22 * scaleFactor,
      dims.headR * 0.24 * scaleFactor,
      dims.neckH * scaleFactor,
      14
    ),
    mats.skin
  );
  neck.castShadow = true;
  neck.position.set(0, neckCenterY, 0);
  upperBody.add(neck);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(dims.headR * scaleFactor, 32, 32),
    mats.skin
  );
  head.castShadow = true;
  head.position.set(0, headCenterY, 0);
  upperBody.add(head);

  const leftEar = new THREE.Mesh(
    new THREE.SphereGeometry(dims.headR * 0.15 * scaleFactor, 14, 14),
    mats.skin
  );
  leftEar.castShadow = true;
  leftEar.position.set(-dims.headR * 0.92 * scaleFactor, headCenterY, 0);
  upperBody.add(leftEar);

  const rightEar = new THREE.Mesh(
    new THREE.SphereGeometry(dims.headR * 0.15 * scaleFactor, 14, 14),
    mats.skin
  );
  rightEar.castShadow = true;
  rightEar.position.set(dims.headR * 0.92 * scaleFactor, headCenterY, 0);
  upperBody.add(rightEar);

  const eyeWhiteL = new THREE.Mesh(
    new THREE.SphereGeometry(dims.headR * 0.12 * scaleFactor, 16, 16),
    new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.6, metalness: 0.0 })
  );
  eyeWhiteL.castShadow = true;
  eyeWhiteL.position.set(
    -dims.headR * 0.32 * scaleFactor,
    headCenterY + dims.headR * 0.12 * scaleFactor,
    faceZ + dims.headR * 0.02 * scaleFactor
  );
  eyeWhiteL.scale.set(0.9, 1.0, 0.5);
  upperBody.add(eyeWhiteL);

  const leftEye = new THREE.Mesh(
    new THREE.SphereGeometry(dims.headR * 0.06 * scaleFactor, 16, 16),
    mats.eye
  );
  leftEye.castShadow = true;
  leftEye.position.set(
    -dims.headR * 0.32 * scaleFactor,
    headCenterY + dims.headR * 0.12 * scaleFactor,
    faceZ + dims.headR * 0.08 * scaleFactor
  );
  upperBody.add(leftEye);

  const leftBrow = new THREE.Mesh(
    new THREE.BoxGeometry(
      dims.headR * 0.18 * scaleFactor,
      dims.headR * 0.04 * scaleFactor,
      dims.headR * 0.04 * scaleFactor
    ),
    mats.hair
  );
  leftBrow.castShadow = true;
  leftBrow.position.set(
    -dims.headR * 0.32 * scaleFactor,
    headCenterY + dims.headR * 0.22 * scaleFactor,
    faceZ + dims.headR * 0.05 * scaleFactor
  );
  leftBrow.rotation.set(0, 0, -0.1);
  upperBody.add(leftBrow);

  const eyeWhiteR = new THREE.Mesh(
    new THREE.SphereGeometry(dims.headR * 0.12 * scaleFactor, 16, 16),
    new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.6, metalness: 0.0 })
  );
  eyeWhiteR.castShadow = true;
  eyeWhiteR.position.set(
    dims.headR * 0.32 * scaleFactor,
    headCenterY + dims.headR * 0.12 * scaleFactor,
    faceZ + dims.headR * 0.02 * scaleFactor
  );
  eyeWhiteR.scale.set(0.9, 1.0, 0.5);
  upperBody.add(eyeWhiteR);

  const rightEye = new THREE.Mesh(
    new THREE.SphereGeometry(dims.headR * 0.06 * scaleFactor, 16, 16),
    mats.eye
  );
  rightEye.castShadow = true;
  rightEye.position.set(
    dims.headR * 0.32 * scaleFactor,
    headCenterY + dims.headR * 0.12 * scaleFactor,
    faceZ + dims.headR * 0.08 * scaleFactor
  );
  upperBody.add(rightEye);

  const rightBrow = new THREE.Mesh(
    new THREE.BoxGeometry(
      dims.headR * 0.18 * scaleFactor,
      dims.headR * 0.04 * scaleFactor,
      dims.headR * 0.04 * scaleFactor
    ),
    mats.hair
  );
  rightBrow.castShadow = true;
  rightBrow.position.set(
    dims.headR * 0.32 * scaleFactor,
    headCenterY + dims.headR * 0.22 * scaleFactor,
    faceZ + dims.headR * 0.05 * scaleFactor
  );
  rightBrow.rotation.set(0, 0, 0.1);
  upperBody.add(rightBrow);

  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(
      dims.headR * 0.06 * scaleFactor,
      dims.headR * 0.15 * scaleFactor,
      8
    ),
    mats.skin
  );
  nose.castShadow = true;
  nose.position.set(
    0,
    headCenterY - dims.headR * 0.05 * scaleFactor,
    faceZ + dims.headR * 0.08 * scaleFactor
  );
  nose.rotation.set(Math.PI / 2, 0, 0);
  upperBody.add(nose);

  const mouth = new THREE.Mesh(
    new THREE.TorusGeometry(
      dims.headR * 0.18 * scaleFactor,
      dims.headR * 0.045 * scaleFactor,
      12,
      32,
      Math.PI
    ),
    mats.mouth
  );
  mouth.position.set(0, headCenterY - dims.headR * 0.28 * scaleFactor, faceZ);
  mouth.rotation.set(Math.PI / 2, 0, Math.PI);
  upperBody.add(mouth);

  if (dims.hairStyle !== "none") {
    if (dims.hairStyle !== "tiny") {
      const hairCap = new THREE.Mesh(
        new THREE.SphereGeometry(dims.headR * scaleFactor, 28, 28),
        mats.hair
      );
      hairCap.castShadow = true;
      hairCap.position.set(0, headCenterY + dims.headR * 0.25 * scaleFactor, 0);
      hairCap.scale.set(1.04, 0.72, 1.04);
      upperBody.add(hairCap);
    }

    if (dims.hairStyle === "tiny") {
      const hairTuft = new THREE.Mesh(
        new THREE.SphereGeometry(dims.headR * scaleFactor, 18, 18),
        mats.hair
      );
      hairTuft.castShadow = true;
      hairTuft.position.set(0, headCenterY + dims.headR * 0.55 * scaleFactor, 0);
      hairTuft.scale.set(0.6, 0.35, 0.6);
      upperBody.add(hairTuft);
    }

    if (dims.hairStyle === "long") {
      const hairBack = new THREE.Mesh(
        new THREE.BoxGeometry(
          dims.headR * 1.55 * scaleFactor,
          dims.headR * 1.55 * scaleFactor,
          dims.headR * 1.2 * scaleFactor
        ),
        mats.hair
      );
      hairBack.castShadow = true;
      hairBack.position.set(
        0,
        headCenterY - dims.headR * 0.1 * scaleFactor,
        -dims.headR * 0.62 * scaleFactor
      );
      upperBody.add(hairBack);
    }
  }

  avatarGroup.add(upperBody);
  
  avatarGroup.rotation.set(0, 0, 0);
  avatarGroup.quaternion.set(0, 0, 0, 1);
  
  group.add(avatarGroup);
  
  const nameLabel = new SpriteText(`${person.firstName} ${person.lastName}`, 1.05);
  nameLabel.color = '#ffffff';
  nameLabel.backgroundColor = 'transparent';
  nameLabel.padding = 0;
  nameLabel.position.set(0, -sphereRadius - 0.5, 0);
  group.add(nameLabel);
  
  group.userData = { avatarGroup, nameLabel };
  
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
        chargeForce.strength(-200);
      }
      
      const linkForce = fg.d3Force('link');
      if (linkForce) {
        linkForce
          .distance((link: GraphLink) => link.type === 'spouse' ? 20 : 100)
          .strength(0.3);
      }
      
      const centerForce = fg.d3Force('center');
      if (centerForce) {
        centerForce.x(0).y(0);
        if (typeof centerForce.z === 'function') {
          centerForce.z(0);
        }
        if (typeof centerForce.strength === 'function') {
          centerForce.strength(0.1);
        }
      }
      
      if (typeof fg.d3VelocityDecay === 'function') {
        fg.d3VelocityDecay(0.4);
      }
      
      if (typeof fg.d3AlphaDecay === 'function') {
        fg.d3AlphaDecay(0.02);
      }
      
      if (typeof fg.d3AlphaMin === 'function') {
        fg.d3AlphaMin(0.001);
      }
      
      setTimeout(() => {
        if (fgRef.current) {
          fgRef.current.cameraPosition(
            { x: 0, y: 0, z: 300 },
            { x: 0, y: 0, z: 0 },
            1500
          );
        }
      }, 500);
    }
  }, [graphData]);
  
  useEffect(() => {
    if (!fgRef.current) return;

    const animate = () => {
      if (!fgRef.current) return;
      
      const scene = fgRef.current.scene();
      const camera = fgRef.current.camera();
      if (!scene || !camera) return;

      scene.traverse((obj: any) => {
        if (obj.userData?.avatarGroup) {
          const avatarGroup = obj.userData.avatarGroup;
          const nameLabel = obj.userData.nameLabel;
          
          avatarGroup.lookAt(camera.position);
          avatarGroup.rotation.x = 0;
          avatarGroup.rotation.z = 0;
          
          if (nameLabel) {
            nameLabel.lookAt(camera.position);
          }
        }
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  const handleNodeClick = (node: any) => {
    if (node && node.id) {
      onNodeClick(node.id);
    }
  };
  
  const isDarkTheme = theme === 'midnight' || theme === 'velvet';
  const backgroundColor = isDarkTheme ? '#0f172a' : '#f8fafc';
  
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
        linkWidth={(link: any) => link.type === 'spouse' ? 0.4 : 2}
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
