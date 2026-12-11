import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html, useGLTF } from '@react-three/drei';
import { FragranceUniverse } from '../../data/fragrances';

interface FlaconMeshProps {
  fragrance: FragranceUniverse;
  autoRotate?: boolean;
  showHotspots?: boolean;
  activeHotspotId?: string | null;
  onSelectHotspot?: (id: string | null) => void;
}

/**
 * Optional external .glb loader for studio-exported 3D models.
 * Used automatically whenever `fragrance.glbModelUrl` is populated.
 */
const ExternalGlbFlacon: React.FC<{ url: string }> = ({ url }) => {
  const { scene } = useGLTF(url);
  const cloned = useMemo(() => scene.clone(), [scene]);
  return <primitive object={cloned} scale={1.1} position={[0, -0.35, 0]} />;
};

/**
 * Creates a rounded rectangle THREE.Shape centered at (0, 0).
 */
function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

/**
 * Creates a Moroccan pointed arch THREE.Shape for "The Royal Arch" and recessed reliefs.
 */
function createMoroccanArchShape(width: number, height: number): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const baseY = -height / 2;
  const springY = height * 0.1;
  const topY = height / 2;

  shape.moveTo(-hw, baseY);
  shape.lineTo(hw, baseY);
  shape.lineTo(hw, springY);
  shape.bezierCurveTo(hw, topY * 0.65, hw * 0.45, topY * 0.88, 0, topY);
  shape.bezierCurveTo(-hw * 0.45, topY * 0.88, -hw, topY * 0.65, -hw, springY);
  shape.closePath();
  return shape;
}

export const FlaconMesh: React.FC<FlaconMeshProps> = ({
  fragrance,
  autoRotate = true,
  showHotspots = false,
  activeHotspotId = null,
  onSelectHotspot,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.22;
    }
  });

  // Procedural sculpted geometries per fragrance architecture
  const geometries = useMemo(() => {
    if (fragrance.bottleShape === 'garden') {
      // Soft curved architectural sanctuary bottle
      const outerShape = createRoundedRectShape(1.12, 1.56, 0.34);
      const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
        depth: 0.46,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.07,
        bevelSegments: 10,
        curveSegments: 32,
      });
      outerGeo.center();

      const innerShape = createRoundedRectShape(0.84, 1.06, 0.22);
      const innerGeo = new THREE.ExtrudeGeometry(innerShape, {
        depth: 0.3,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.04,
        bevelSegments: 6,
        curveSegments: 24,
      });
      innerGeo.center();

      // Subtle recessed Moroccan arch plaque on front
      const archShape = createMoroccanArchShape(0.56, 0.86);
      const archGeo = new THREE.ExtrudeGeometry(archShape, {
        depth: 0.03,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.012,
        bevelSegments: 4,
      });
      archGeo.center();

      // Sculptural champagne-gold tapered architectural cap
      const capPoints = [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.24, 0.0),
        new THREE.Vector2(0.26, 0.08),
        new THREE.Vector2(0.22, 0.14),
        new THREE.Vector2(0.29, 0.44),
        new THREE.Vector2(0.26, 0.5),
        new THREE.Vector2(0.0, 0.52),
      ];
      const capGeo = new THREE.LatheGeometry(capPoints, 32);

      return { outerGeo, innerGeo, archGeo, capGeo };
    }

    if (fragrance.bottleShape === 'desert') {
      // Flowing wind-carved sand dune silhouette via custom Lathe + organic asymmetry
      const profilePoints: THREE.Vector2[] = [];
      const steps = 36;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = -0.82 + t * 1.62;
        // Flowing S-wave radius evoking undulating dunes
        const baseR = 0.54 - t * 0.16 + Math.sin(t * Math.PI * 1.65) * 0.09;
        profilePoints.push(new THREE.Vector2(Math.max(0.14, baseR), y));
      }
      profilePoints.unshift(new THREE.Vector2(0, -0.82));
      profilePoints.push(new THREE.Vector2(0.16, 0.84));
      profilePoints.push(new THREE.Vector2(0, 0.84));

      const outerGeo = new THREE.LatheGeometry(profilePoints, 48);
      // Scale Z slightly flatter for an elegant editorial oval dune profile
      outerGeo.scale(1.08, 1, 0.62);

      const innerPoints: THREE.Vector2[] = [];
      for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        const y = -0.52 + t * 1.08;
        const r = 0.4 - t * 0.13 + Math.sin(t * Math.PI * 1.5) * 0.06;
        innerPoints.push(new THREE.Vector2(Math.max(0.1, r), y));
      }
      innerPoints.unshift(new THREE.Vector2(0, -0.52));
      innerPoints.push(new THREE.Vector2(0, 0.56));
      const innerGeo = new THREE.LatheGeometry(innerPoints, 36);
      innerGeo.scale(1.04, 1, 0.56);

      // Swept antique-gold horizon crest cap
      const capShape = createRoundedRectShape(0.56, 0.42, 0.16);
      const capGeo = new THREE.ExtrudeGeometry(capShape, {
        depth: 0.34,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.04,
        bevelSegments: 8,
      });
      capGeo.center();

      return { outerGeo, innerGeo, archGeo: null, capGeo };
    }

    // 'royal-arch' — MIDNIGHT IN FEZ: Architectural Royal Arch monolith & The Golden Seal
    const outerShape = createRoundedRectShape(1.08, 1.64, 0.1);
    const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
      depth: 0.48,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 3,
    });
    outerGeo.center();

    const innerShape = createRoundedRectShape(0.82, 1.18, 0.06);
    const innerGeo = new THREE.ExtrudeGeometry(innerShape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    innerGeo.center();

    // Raised Moroccan pointed arch relief
    const archShape = createMoroccanArchShape(0.68, 1.15);
    const archGeo = new THREE.ExtrudeGeometry(archShape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
    });
    archGeo.center();

    // THE GOLDEN SEAL: Octagonal geometric cap
    const capGeo = new THREE.CylinderGeometry(0.28, 0.24, 0.46, 8);
    return { outerGeo, innerGeo, archGeo, capGeo };
  }, [fragrance.bottleShape]);

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(fragrance.glassTintHex),
        transmission: 0.88,
        opacity: 1,
        transparent: true,
        roughness: 0.06,
        metalness: 0.02,
        ior: 1.52,
        thickness: 0.95,
        attenuationColor: new THREE.Color(fragrance.glassTintHex),
        attenuationDistance: 1.4,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        reflectivity: 0.95,
      }),
    [fragrance.glassTintHex]
  );

  const liquidMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(fragrance.liquidTintHex),
        transmission: 0.55,
        opacity: 0.92,
        transparent: true,
        roughness: 0.08,
        ior: 1.36,
        thickness: 0.6,
        attenuationColor: new THREE.Color(fragrance.liquidTintHex),
        attenuationDistance: 0.85,
      }),
    [fragrance.liquidTintHex]
  );

  const capMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(fragrance.capHex),
        metalness: 0.94,
        roughness: fragrance.bottleShape === 'garden' ? 0.16 : 0.25,
      }),
    [fragrance.capHex, fragrance.bottleShape]
  );

  const glassTrimMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#E3D3B3'),
        metalness: 0.88,
        roughness: 0.2,
      }),
    []
  );

  if (fragrance.glbModelUrl) {
    return (
      <group ref={groupRef}>
        <ExternalGlbFlacon url={fragrance.glbModelUrl} />
      </group>
    );
  }

  return (
    <group ref={groupRef} position={[0, -0.22, 0]} scale={0.92}>
      {/* Outer Crystal Body */}
      <mesh geometry={geometries.outerGeo} material={glassMaterial} castShadow receiveShadow />

      {/* Inner Perfume Elixir Volume (raised slightly above thick glass plinth) */}
      <mesh
        geometry={geometries.innerGeo}
        material={liquidMaterial}
        position={[0, 0.08, 0]}
      />

      {/* Fine Internal Atomizer Dip Tube */}
      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 1.25, 12]} />
        <meshStandardMaterial color="#E6D8BE" metalness={0.85} roughness={0.2} transparent opacity={0.65} />
      </mesh>

      {/* Architectural Arch Relief for Lost Garden & Midnight in Fez */}
      {geometries.archGeo && (
        <mesh
          geometry={geometries.archGeo}
          material={glassMaterial}
          position={[0, -0.02, 0.28]}
        />
      )}

      {/* Minimalist Engraved Brass Front Medallion / Cartouche */}
      <group position={[0, 0.02, fragrance.bottleShape === 'desert' ? 0.34 : 0.32]}>
        <mesh material={capMaterial}>
          <boxGeometry args={[0.42, 0.24, 0.012]} />
        </mesh>
        <mesh position={[0, 0, 0.008]} material={glassTrimMaterial}>
          <ringGeometry args={[0.04, 0.052, 24]} />
        </mesh>
      </group>

      {/* Stepped Metallic Collar */}
      <mesh position={[0, 0.92, 0]} material={capMaterial}>
        <cylinderGeometry args={[0.17, 0.21, 0.16, 32]} />
      </mesh>
      <mesh position={[0, 1.01, 0]} material={glassTrimMaterial}>
        <cylinderGeometry args={[0.15, 0.15, 0.04, 32]} />
      </mesh>

      {/* Sculptural Cap */}
      {fragrance.bottleShape === 'garden' && (
        <mesh geometry={geometries.capGeo} material={capMaterial} position={[0, 1.02, 0]} castShadow />
      )}

      {fragrance.bottleShape === 'desert' && (
        <group position={[0, 1.25, 0]} rotation={[0, 0, -0.06]}>
          <mesh geometry={geometries.capGeo} material={capMaterial} castShadow />
        </group>
      )}

      {fragrance.bottleShape === 'royal-arch' && (
        <group position={[0, 1.26, 0]}>
          <mesh geometry={geometries.capGeo} material={capMaterial} castShadow />
          {/* Engraved Golden Seal Crown Ring */}
          <mesh position={[0, 0.235, 0]} rotation={[-Math.PI / 2, 0, 0]} material={glassTrimMaterial}>
            <ringGeometry args={[0.11, 0.15, 8]} />
          </mesh>
        </group>
      )}

      {/* Interactive Architectural Hotspots (Product Detail Page) */}
      {showHotspots &&
        fragrance.hotspots.map((spot) => {
          const isActive = activeHotspotId === spot.id;
          return (
            <Html
              key={spot.id}
              position={spot.position}
              center
              distanceFactor={6}
              zIndexRange={[10, 0]}
            >
              <div className="relative flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => onSelectHotspot?.(isActive ? null : spot.id)}
                  className={`w-6 h-6 rounded-full border transition-all duration-300 flex items-center justify-center shadow-lg ${
                    isActive
                      ? 'bg-gold-champagne border-ivory text-midnight-navy scale-110'
                      : 'bg-midnight-navy/80 border-gold-champagne/80 text-gold-pale hover:scale-110'
                  }`}
                  aria-label={spot.label}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                </button>
                {isActive && (
                  <div className="mt-2 w-52 p-3 bg-midnight-navy/95 backdrop-blur-md border border-gold-champagne/40 text-left shadow-xl pointer-events-auto">
                    <p className="text-[9.5px] uppercase tracking-[0.22em] text-gold-champagne">
                      {spot.label}
                    </p>
                    <p className="mt-1 text-[11px] text-ivory/85 leading-relaxed">{spot.detail}</p>
                  </div>
                )}
              </div>
            </Html>
          );
        })}
    </group>
  );
};
