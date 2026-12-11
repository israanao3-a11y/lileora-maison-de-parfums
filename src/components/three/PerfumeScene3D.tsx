import React, { Component, Suspense, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { RotateCcw, Sparkles, Sun, Moon, Sunset } from 'lucide-react';
import { FragranceUniverse } from '../../data/fragrances';
import { FlaconMesh } from './FlaconMesh';

export type CameraPreset = 'front' | 'crown' | 'plinth' | 'profile';
export type LightingMood = 'studio' | 'dusk' | 'nocturnal';

const CAMERA_PRESETS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number]; label: string }> = {
  front: { pos: [0, 0.28, 5.15], target: [0, 0.12, 0], label: 'Silhouette' },
  profile: { pos: [3.65, 0.65, 3.65], target: [0, 0.15, 0], label: '3/4 Profile' },
  crown: { pos: [1.6, 1.85, 2.85], target: [0, 0.85, 0], label: 'Crown & Seal' },
  plinth: { pos: [-1.9, -0.7, 3.3], target: [0, -0.45, 0], label: 'Glass Plinth' },
};

interface CameraRigProps {
  preset: CameraPreset;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  triggerKey: number;
}

const CameraRig: React.FC<CameraRigProps> = ({ preset, controlsRef, triggerKey }) => {
  const { camera } = useThree();
  const isAnimating = useRef(false);
  const lastTrigger = useRef(triggerKey);

  if (lastTrigger.current !== triggerKey) {
    lastTrigger.current = triggerKey;
    isAnimating.current = true;
  }

  useFrame((_, delta) => {
    if (!isAnimating.current) return;
    const targetCfg = CAMERA_PRESETS[preset];
    const desiredPos = new THREE.Vector3(...targetCfg.pos);
    const desiredTarget = new THREE.Vector3(...targetCfg.target);

    camera.position.lerp(desiredPos, Math.min(1, delta * 4.5));
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget, Math.min(1, delta * 4.5));
      controlsRef.current.update();
    }

    if (camera.position.distanceTo(desiredPos) < 0.03) {
      isAnimating.current = false;
    }
  });

  return null;
};

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };
  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface PerfumeScene3DProps {
  fragrance: FragranceUniverse;
  heightClass?: string;
  enableZoom?: boolean;
  showStudioControls?: boolean;
  showHotspots?: boolean;
  ambientTone?: 'light' | 'dark';
}

export const PerfumeScene3D: React.FC<PerfumeScene3DProps> = ({
  fragrance,
  heightClass = 'h-[420px] sm:h-[520px] lg:h-[580px]',
  enableZoom = false,
  showStudioControls = true,
  showHotspots = false,
  ambientTone = 'dark',
}) => {
  const [preset, setPreset] = useState<CameraPreset>('front');
  const [triggerKey, setTriggerKey] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [lightingMood, setLightingMood] = useState<LightingMood>(
    ambientTone === 'light' ? 'studio' : 'dusk'
  );
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const selectPreset = (next: CameraPreset) => {
    setPreset(next);
    setTriggerKey((k) => k + 1);
  };

  const resetView = () => {
    setPreset('front');
    setTriggerKey((k) => k + 1);
    setActiveHotspotId(null);
  };

  const lightingConfig = {
    studio: { keyIntensity: 2.2, keyColor: '#FFF8EE', fillColor: '#D9D2E9', ambient: 0.45 },
    dusk: { keyIntensity: 2.6, keyColor: '#FFD8A8', fillColor: '#9084B8', ambient: 0.32 },
    nocturnal: { keyIntensity: 2.4, keyColor: '#DCE6FF', fillColor: '#C8A96E', ambient: 0.24 },
  }[lightingMood];

  const fallbackView = (
    <div
      className={`w-full ${heightClass} flex flex-col items-center justify-center p-8 border border-gold-champagne/30 bg-midnight-navy/30 text-center`}
    >
      <img
        src={fragrance.image}
        alt={fragrance.imageAlt}
        className="w-48 h-64 object-cover arch-frame mb-4 border border-gold-champagne/40"
      />
      <p className="font-display text-2xl text-ivory">{fragrance.name}</p>
      <p className="text-xs text-ivory/70 mt-1">{fragrance.bottleName}</p>
    </div>
  );

  const controlTextClass =
    ambientTone === 'light'
      ? 'text-indigo-royal border-indigo-royal/20 bg-ivory/85 hover:border-indigo-royal'
      : 'text-ivory/85 border-ivory/20 bg-midnight-navy/70 hover:border-gold-champagne';

  return (
    <div className="relative w-full">
      <div className={`relative w-full ${heightClass} cursor-grab active:cursor-grabbing`}>
        <WebGLErrorBoundary fallback={fallbackView}>
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [0, 0.28, 5.15], fov: 34 }}
            gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
          >
            <ambientLight intensity={lightingConfig.ambient} />
            <directionalLight
              position={[4, 6, 4]}
              intensity={lightingConfig.keyIntensity}
              color={lightingConfig.keyColor}
              castShadow
            />
            <directionalLight
              position={[-4, 2, -3]}
              intensity={1.1}
              color={lightingConfig.fillColor}
            />
            <spotLight
              position={[0, 5, -4]}
              angle={0.45}
              penumbra={0.8}
              intensity={1.8}
              color="#FFF4DC"
            />

            {/* Procedural Studio HDRI via Lightformers (zero external network assets needed) */}
            <Environment resolution={256}>
              <Lightformer
                form="rect"
                intensity={2.8}
                position={[3, 2, 4]}
                scale={[3, 6, 1]}
                color={lightingConfig.keyColor}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={1.6}
                position={[-4, 1, 2]}
                scale={[2, 5, 1]}
                color={lightingConfig.fillColor}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="ring"
                intensity={1.9}
                position={[0, 5, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={4}
                color="#FAF4E8"
              />
              <Lightformer
                form="rect"
                intensity={1.2}
                position={[0, -3, 3]}
                scale={[6, 2, 1]}
                color="#C8A96E"
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={2.1}
                position={[0, 1.2, -4.5]}
                scale={[5, 4, 1]}
                color="#E9E2F8"
                target={[0, 0, 0]}
              />
            </Environment>

            <Suspense fallback={null}>
              <FlaconMesh
                fragrance={fragrance}
                autoRotate={autoRotate}
                showHotspots={showHotspots}
                activeHotspotId={activeHotspotId}
                onSelectHotspot={setActiveHotspotId}
              />
            </Suspense>

            <ContactShadows
              position={[0, -1.05, 0]}
              opacity={0.42}
              scale={6}
              blur={2.4}
              far={3}
              color="#070912"
            />

            <OrbitControls
              ref={controlsRef}
              enablePan={false}
              enableZoom={enableZoom}
              minDistance={2.6}
              maxDistance={6.2}
              minPolarAngle={Math.PI * 0.25}
              maxPolarAngle={Math.PI * 0.62}
              enableDamping
              dampingFactor={0.06}
              onStart={() => setAutoRotate(false)}
            />

            <CameraRig preset={preset} controlsRef={controlsRef} triggerKey={triggerKey} />
          </Canvas>
        </WebGLErrorBoundary>

        {/* Subtle interaction whisper */}
        <div
          className={`pointer-events-none absolute top-3 left-3 px-3 py-1.5 text-[9.5px] uppercase tracking-[0.24em] backdrop-blur-sm border ${
            ambientTone === 'light'
              ? 'border-indigo-royal/15 bg-ivory/75 text-indigo-royal/75'
              : 'border-ivory/15 bg-midnight-navy/55 text-ivory/75'
          }`}
        >
          Interactive 3D Flacon · Drag to Orbit
        </div>
      </div>

      {/* Studio Inspection Controls */}
      {showStudioControls && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          {/* Camera Angle Presets */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Inspection angles">
            {(Object.keys(CAMERA_PRESETS) as CameraPreset[]).map((key) => {
              const active = preset === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => selectPreset(key)}
                  className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] border transition-colors ${
                    active
                      ? 'bg-gold-champagne text-midnight-navy border-gold-champagne font-medium'
                      : controlTextClass
                  }`}
                >
                  {CAMERA_PRESETS[key].label}
                </button>
              );
            })}
          </div>

          {/* Lighting Mood & Auto-Rotate */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLightingMood('studio')}
              className={`p-2 border transition-colors ${
                lightingMood === 'studio'
                  ? 'border-gold-champagne text-gold-champagne bg-gold-champagne/10'
                  : controlTextClass
              }`}
              title="Daylight Salon Lighting"
              aria-label="Daylight Salon Lighting"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setLightingMood('dusk')}
              className={`p-2 border transition-colors ${
                lightingMood === 'dusk'
                  ? 'border-gold-champagne text-gold-champagne bg-gold-champagne/10'
                  : controlTextClass
              }`}
              title="Riad Dusk Lighting"
              aria-label="Riad Dusk Lighting"
            >
              <Sunset className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setLightingMood('nocturnal')}
              className={`p-2 border transition-colors ${
                lightingMood === 'nocturnal'
                  ? 'border-gold-champagne text-gold-champagne bg-gold-champagne/10'
                  : controlTextClass
              }`}
              title="Nocturnal Indigo Lighting"
              aria-label="Nocturnal Indigo Lighting"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] border transition-colors ${
                autoRotate
                  ? 'border-gold-champagne text-gold-champagne bg-gold-champagne/10'
                  : controlTextClass
              }`}
              aria-pressed={autoRotate}
            >
              <Sparkles className="w-3 h-3" />
              <span>{autoRotate ? 'Rotating' : 'Paused'}</span>
            </button>

            <button
              type="button"
              onClick={resetView}
              className={`p-2 border transition-colors ${controlTextClass}`}
              title="Reset 3D View"
              aria-label="Reset 3D View"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
