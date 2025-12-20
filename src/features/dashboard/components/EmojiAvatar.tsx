import { useMemo } from "react";
import * as THREE from "three";
import type { AvatarSpec } from "@core/config/avatarPresets";

interface EmojiAvatarProps {
  spec: AvatarSpec;
}

export function EmojiAvatar({ spec }: EmojiAvatarProps) {
  const { dims, colors } = spec;

  const mats = useMemo(() => {
    const mk = (color: string, roughness = 0.85) =>
      new THREE.MeshStandardMaterial({
        color,
        roughness,
        metalness: 0.0,
      });

    return {
      skin: mk(colors.skin, 0.8),
      hair: mk(colors.hair, 0.9),
      shirt: mk(colors.shirt, 0.85),
      pants: mk(colors.pants, 0.9),
      shoes: mk(colors.shoes, 0.95),
      eye: mk(colors.eye, 0.2),
      mouth: mk(colors.mouth, 0.35),
    };
  }, [colors]);

  const hipY = dims.legH;
  const upperOrigin: [number, number, number] = [0, hipY, 0];

  const torsoCenterY = dims.torsoH / 2;
  const neckCenterY = dims.torsoH + dims.neckH / 2;
  const headCenterY = dims.torsoH + dims.neckH + dims.headR;

  const faceZ = dims.headR * 0.78;

  const shoulderY = dims.torsoH * 0.82;
  const shoulderX = dims.torsoW / 2 + dims.armR * 0.7;

  const legX = dims.hipW * 0.22;

  return (
    <group>
      <mesh
        castShadow
        material={mats.pants}
        position={[-legX, dims.legH / 2, 0]}
      >
        <cylinderGeometry args={[dims.legR, dims.legR, dims.legH, 16]} />
      </mesh>
      <mesh
        castShadow
        material={mats.pants}
        position={[+legX, dims.legH / 2, 0]}
      >
        <cylinderGeometry args={[dims.legR, dims.legR, dims.legH, 16]} />
      </mesh>

      <mesh
        castShadow
        material={mats.shoes}
        position={[-legX, dims.footH / 2, dims.footL * 0.2]}
      >
        <boxGeometry args={[dims.footW, dims.footH, dims.footL]} />
      </mesh>
      <mesh
        castShadow
        material={mats.shoes}
        position={[+legX, dims.footH / 2, dims.footL * 0.2]}
      >
        <boxGeometry args={[dims.footW, dims.footH, dims.footL]} />
      </mesh>

      <group position={upperOrigin} rotation={[dims.hunch, 0, 0]}>
        <mesh
          castShadow
          material={mats.shirt}
          position={[0, torsoCenterY, 0]}
        >
          <boxGeometry args={[dims.torsoW, dims.torsoH, dims.torsoD]} />
        </mesh>

        {dims.belly > 0.001 && (
          <mesh
            castShadow
            material={mats.shirt}
            position={[0, dims.torsoH * 0.45, dims.torsoD * 0.55]}
          >
            <sphereGeometry args={[dims.belly, 18, 18]} />
          </mesh>
        )}

        <group position={[-shoulderX, shoulderY, 0]} rotation={[0, 0, Math.PI / 14]}>
          <mesh castShadow material={mats.shirt} position={[0, -dims.armL / 2, 0]}>
            <cylinderGeometry args={[dims.armR, dims.armR, dims.armL, 14]} />
          </mesh>
          <mesh castShadow material={mats.skin} position={[0, -dims.armL, 0]}>
            <sphereGeometry args={[dims.handR, 16, 16]} />
          </mesh>
        </group>

        <group position={[+shoulderX, shoulderY, 0]} rotation={[0, 0, -Math.PI / 14]}>
          <mesh castShadow material={mats.shirt} position={[0, -dims.armL / 2, 0]}>
            <cylinderGeometry args={[dims.armR, dims.armR, dims.armL, 14]} />
          </mesh>
          <mesh castShadow material={mats.skin} position={[0, -dims.armL, 0]}>
            <sphereGeometry args={[dims.handR, 16, 16]} />
          </mesh>
        </group>

        <mesh castShadow material={mats.skin} position={[0, neckCenterY, 0]}>
          <cylinderGeometry
            args={[dims.headR * 0.22, dims.headR * 0.24, dims.neckH, 14]}
          />
        </mesh>

        <mesh castShadow material={mats.skin} position={[0, headCenterY, 0]}>
          <sphereGeometry args={[dims.headR, 32, 32]} />
        </mesh>

        <mesh castShadow material={mats.skin} position={[-dims.headR * 0.92, headCenterY, 0]}>
          <sphereGeometry args={[dims.headR * 0.15, 14, 14]} />
        </mesh>
        <mesh castShadow material={mats.skin} position={[+dims.headR * 0.92, headCenterY, 0]}>
          <sphereGeometry args={[dims.headR * 0.15, 14, 14]} />
        </mesh>

        <mesh
          castShadow
          material={mats.eye}
          position={[-dims.headR * 0.32, headCenterY + dims.headR * 0.12, faceZ]}
        >
          <sphereGeometry args={[dims.headR * 0.08, 16, 16]} />
        </mesh>
        <mesh
          castShadow
          material={mats.eye}
          position={[+dims.headR * 0.32, headCenterY + dims.headR * 0.12, faceZ]}
        >
          <sphereGeometry args={[dims.headR * 0.08, 16, 16]} />
        </mesh>

        <mesh
          material={mats.mouth}
          position={[0, headCenterY - dims.headR * 0.28, faceZ]}
          rotation={[Math.PI / 2, 0, Math.PI]}
        >
          <torusGeometry args={[dims.headR * 0.18, dims.headR * 0.045, 12, 32, Math.PI]} />
        </mesh>

        {dims.hairStyle !== "none" && (
          <group>
            {dims.hairStyle !== "tiny" && (
              <mesh
                castShadow
                material={mats.hair}
                position={[0, headCenterY + dims.headR * 0.25, 0]}
                scale={[1.04, 0.72, 1.04]}
              >
                <sphereGeometry args={[dims.headR, 28, 28]} />
              </mesh>
            )}

            {dims.hairStyle === "tiny" && (
              <mesh
                castShadow
                material={mats.hair}
                position={[0, headCenterY + dims.headR * 0.55, 0]}
                scale={[0.6, 0.35, 0.6]}
              >
                <sphereGeometry args={[dims.headR, 18, 18]} />
              </mesh>
            )}

            {dims.hairStyle === "long" && (
              <mesh
                castShadow
                material={mats.hair}
                position={[0, headCenterY - dims.headR * 0.1, -dims.headR * 0.62]}
              >
                <boxGeometry args={[dims.headR * 1.55, dims.headR * 1.55, dims.headR * 1.2]} />
              </mesh>
            )}
          </group>
        )}
      </group>
    </group>
  );
}
