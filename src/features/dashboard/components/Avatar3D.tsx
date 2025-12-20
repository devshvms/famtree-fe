import { useRef } from 'react';
import * as THREE from 'three';
import type { AvatarConfig } from '@core/utils/avatarUtils';

interface Avatar3DProps {
  config: AvatarConfig;
  scale?: number;
}

export const Avatar3D = ({ config, scale = 1 }: Avatar3DProps) => {
  const groupRef = useRef<THREE.Group>(null);
  
  const headSize = 0.15 * scale;
  const bodyHeight = 0.35 * scale;
  const bodyWidth = 0.12 * scale;
  const limbWidth = 0.05 * scale;
  const limbLength = 0.25 * scale;
  
  const clothingColor = config.gender === 'MALE' 
    ? '#4a5568' 
    : config.gender === 'FEMALE' 
      ? '#ed64a6' 
      : '#9f7aea';
  
  const getHairStyle = () => {
    if (config.age < 5) {
      return <mesh position={[0, headSize * 0.6, 0]}>
        <sphereGeometry args={[headSize * 0.9, 16, 16]} />
        <meshStandardMaterial color={config.hairColor} />
      </mesh>;
    }
    
    if (config.gender === 'FEMALE') {
      return (
        <>
          <mesh position={[0, headSize * 0.6, 0]}>
            <sphereGeometry args={[headSize * 0.95, 16, 16]} />
            <meshStandardMaterial color={config.hairColor} />
          </mesh>
          <mesh position={[0, headSize * 0.2, headSize * 0.3]}>
            <sphereGeometry args={[headSize * 0.7, 16, 16]} />
            <meshStandardMaterial color={config.hairColor} />
          </mesh>
        </>
      );
    }
    
    return <mesh position={[0, headSize * 0.6, 0]}>
      <sphereGeometry args={[headSize * 0.85, 16, 16]} />
      <meshStandardMaterial color={config.hairColor} />
    </mesh>;
  };
  
  return (
    <group ref={groupRef} position={[0, 0.1, 0]}>
      <mesh position={[0, headSize, 0]}>
        <sphereGeometry args={[headSize, 16, 16]} />
        <meshStandardMaterial color={config.skinTone} />
      </mesh>
      
      {getHairStyle()}
      
      <mesh position={[-headSize * 0.35, headSize, headSize * 0.5]}>
        <sphereGeometry args={[headSize * 0.15, 8, 8]} />
        <meshStandardMaterial color="#2d3748" />
      </mesh>
      <mesh position={[headSize * 0.35, headSize, headSize * 0.5]}>
        <sphereGeometry args={[headSize * 0.15, 8, 8]} />
        <meshStandardMaterial color="#2d3748" />
      </mesh>
      
      <mesh position={[0, -bodyHeight / 2, 0]}>
        <boxGeometry args={[bodyWidth, bodyHeight, bodyWidth * 0.7]} />
        <meshStandardMaterial color={clothingColor} />
      </mesh>
      
      <mesh position={[-bodyWidth * 0.7, -bodyHeight * 0.3, 0]}>
        <capsuleGeometry args={[limbWidth, limbLength, 8, 16]} />
        <meshStandardMaterial color={config.skinTone} />
      </mesh>
      <mesh position={[bodyWidth * 0.7, -bodyHeight * 0.3, 0]}>
        <capsuleGeometry args={[limbWidth, limbLength, 8, 16]} />
        <meshStandardMaterial color={config.skinTone} />
      </mesh>
      
      <mesh position={[-bodyWidth * 0.3, -bodyHeight - limbLength * 0.5, 0]}>
        <capsuleGeometry args={[limbWidth, limbLength, 8, 16]} />
        <meshStandardMaterial color="#4a5568" />
      </mesh>
      <mesh position={[bodyWidth * 0.3, -bodyHeight - limbLength * 0.5, 0]}>
        <capsuleGeometry args={[limbWidth, limbLength, 8, 16]} />
        <meshStandardMaterial color="#4a5568" />
      </mesh>
    </group>
  );
};
