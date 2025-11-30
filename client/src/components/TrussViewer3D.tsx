import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Grid, Environment, PerspectiveCamera, Text } from "@react-three/drei";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
  Camera,
  Grid3X3,
  Box,
  Layers,
  RotateCcw,
  Maximize2,
  Minimize2,
  Move3D,
  Ruler,
} from "lucide-react";
import * as THREE from "three";

interface TrussViewerProps {
  onScreenshot?: () => void;
}

function DimensionsDisplay() {
  const panelWidth = 1.2;
  const height = 1.5;
  const depth = 1.0;
  const bottomJointCount = 9;
  const topJointCount = 7;
  const bottomTotalLength = (bottomJointCount - 1) * panelWidth;
  const topTotalLength = (topJointCount - 1) * panelWidth;

  return (
    <>
      <Text position={[0, height + 0.3, 0]} fontSize={0.15} color="#94a3b8" anchorX="center">
        H: {height.toFixed(2)} m
      </Text>
      <Text position={[bottomTotalLength / 2 + 0.5, -0.3, 0]} fontSize={0.15} color="#94a3b8" anchorX="center">
        L: {bottomTotalLength.toFixed(2)} m
      </Text>
      <Text position={[0, 0.75, depth / 2 + 0.4]} fontSize={0.15} color="#94a3b8" anchorX="center">
        D: {depth.toFixed(2)} m
      </Text>
      <Text position={[-bottomTotalLength / 2 - 0.8, -0.5, 0]} fontSize={0.12} color="#64748b" anchorX="center">
        Panel: {panelWidth.toFixed(2)} m
      </Text>
    </>
  );
}

function TrussBridge({ wireframe, showDimensions }: { wireframe: boolean; showDimensions: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  
  const beamMaterial = new THREE.MeshStandardMaterial({
    color: wireframe ? "#64748b" : "#e2e8f0",
    wireframe: wireframe,
    roughness: 0.3,
    metalness: 0.7,
  });

  const bracingMaterial = new THREE.MeshStandardMaterial({
    color: wireframe ? "#3b82f6" : "#6366f1",
    wireframe: wireframe,
    roughness: 0.4,
    metalness: 0.6,
  });

  const createBeam = (
    start: [number, number, number],
    end: [number, number, number],
    thickness: number = 0.08,
    material: THREE.MeshStandardMaterial
  ) => {
    const direction = new THREE.Vector3(
      end[0] - start[0],
      end[1] - start[1],
      end[2] - start[2]
    );
    const length = direction.length();
    direction.normalize();

    const midpoint = new THREE.Vector3(
      (start[0] + end[0]) / 2,
      (start[1] + end[1]) / 2,
      (start[2] + end[2]) / 2
    );

    const quaternion = new THREE.Quaternion();
    quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);

    return (
      <mesh
        position={[midpoint.x, midpoint.y, midpoint.z]}
        quaternion={quaternion}
        material={material}
      >
        <boxGeometry args={[thickness, length, thickness]} />
      </mesh>
    );
  };

  const createJoint = (position: [number, number, number], size: number = 0.12) => {
    return (
      <mesh position={position}>
        <sphereGeometry args={[size, 16, 16]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.3} metalness={0.8} />
      </mesh>
    );
  };

  const topJointCount = 7;
  const bottomJointCount = 9;
  const panelWidth = 1.2;
  const height = 1.5;
  const depth = 1.0;
  
  const bottomTotalLength = (bottomJointCount - 1) * panelWidth;
  const topTotalLength = (topJointCount - 1) * panelWidth;

  const topChordLeft: [number, number, number][] = [];
  const topChordRight: [number, number, number][] = [];
  const bottomChordLeft: [number, number, number][] = [];
  const bottomChordRight: [number, number, number][] = [];

  for (let i = 0; i < topJointCount; i++) {
    const x = i * panelWidth - topTotalLength / 2;
    topChordLeft.push([x, height, -depth / 2]);
    topChordRight.push([x, height, depth / 2]);
  }

  for (let i = 0; i < bottomJointCount; i++) {
    const x = i * panelWidth - bottomTotalLength / 2;
    bottomChordLeft.push([x, 0, -depth / 2]);
    bottomChordRight.push([x, 0, depth / 2]);
  }

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {topChordLeft.slice(0, -1).map((start, i) => (
        <group key={`top-left-${i}`}>
          {createBeam(start, topChordLeft[i + 1], 0.1, beamMaterial)}
        </group>
      ))}
      {topChordRight.slice(0, -1).map((start, i) => (
        <group key={`top-right-${i}`}>
          {createBeam(start, topChordRight[i + 1], 0.1, beamMaterial)}
        </group>
      ))}
      {bottomChordLeft.slice(0, -1).map((start, i) => (
        <group key={`bottom-left-${i}`}>
          {createBeam(start, bottomChordLeft[i + 1], 0.1, beamMaterial)}
        </group>
      ))}
      {bottomChordRight.slice(0, -1).map((start, i) => (
        <group key={`bottom-right-${i}`}>
          {createBeam(start, bottomChordRight[i + 1], 0.1, beamMaterial)}
        </group>
      ))}

      {topChordLeft.map((tl, i) => (
        <group key={`vertical-left-${i}`}>
          {createBeam(tl, bottomChordLeft[i + 1], 0.08, beamMaterial)}
        </group>
      ))}
      {topChordRight.map((tr, i) => (
        <group key={`vertical-right-${i}`}>
          {createBeam(tr, bottomChordRight[i + 1], 0.08, beamMaterial)}
        </group>
      ))}

      {createBeam(bottomChordLeft[0], topChordLeft[0], 0.08, beamMaterial)}
      {createBeam(bottomChordRight[0], topChordRight[0], 0.08, beamMaterial)}
      {createBeam(bottomChordLeft[bottomJointCount - 1], topChordLeft[topJointCount - 1], 0.08, beamMaterial)}
      {createBeam(bottomChordRight[bottomJointCount - 1], topChordRight[topJointCount - 1], 0.08, beamMaterial)}

      {topChordLeft.map((tl, i) => (
        <group key={`cross-top-${i}`}>
          {createBeam(tl, topChordRight[i], 0.06, beamMaterial)}
        </group>
      ))}
      {bottomChordLeft.map((bl, i) => (
        <group key={`cross-bottom-${i}`}>
          {createBeam(bl, bottomChordRight[i], 0.06, beamMaterial)}
        </group>
      ))}

      {topChordLeft.slice(0, -1).map((_, i) => (
        <group key={`x-brace-left-${i}`}>
          {createBeam(topChordLeft[i], bottomChordLeft[i + 2], 0.05, bracingMaterial)}
          {createBeam(bottomChordLeft[i + 1], topChordLeft[i + 1], 0.05, bracingMaterial)}
        </group>
      ))}
      {topChordRight.slice(0, -1).map((_, i) => (
        <group key={`x-brace-right-${i}`}>
          {createBeam(topChordRight[i], bottomChordRight[i + 2], 0.05, bracingMaterial)}
          {createBeam(bottomChordRight[i + 1], topChordRight[i + 1], 0.05, bracingMaterial)}
        </group>
      ))}

      {topChordLeft.map((tl, i) => (
        <group key={`joint-top-left-${i}`}>{createJoint(tl, 0.1)}</group>
      ))}
      {topChordRight.map((tr, i) => (
        <group key={`joint-top-right-${i}`}>{createJoint(tr, 0.1)}</group>
      ))}
      {bottomChordLeft.map((bl, i) => (
        <group key={`joint-bottom-left-${i}`}>{createJoint(bl, 0.1)}</group>
      ))}
      {bottomChordRight.map((br, i) => (
        <group key={`joint-bottom-right-${i}`}>{createJoint(br, 0.1)}</group>
      ))}
    </group>
  );
}

function CameraController({ resetTrigger }: { resetTrigger: number }) {
  const { camera } = useThree();
  
  useFrame(() => {
    if (resetTrigger > 0) {
      camera.position.set(8, 5, 8);
      camera.lookAt(0, 0.75, 0);
    }
  });
  
  return null;
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#3b82f6" wireframe />
    </mesh>
  );
}

export function TrussViewer3D({ onScreenshot }: TrussViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [wireframe, setWireframe] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [resetCamera, setResetCamera] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScreenshot = () => {
    if (canvasRef.current) {
      const link = document.createElement("a");
      link.download = "truss-bridge-3d.png";
      link.href = canvasRef.current.toDataURL("image/png");
      link.click();
      onScreenshot?.();
    }
  };

  const handleResetCamera = () => {
    setResetCamera((prev) => prev + 1);
  };

  const handleFullscreen = () => {
    if (!document.fullscreenElement && containerRef.current) {
      containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full bg-gradient-to-b from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 rounded-md overflow-hidden"
      data-testid="container-3d-viewer"
    >
      <Canvas
        ref={canvasRef}
        gl={{ preserveDrawingBuffer: true, antialias: true }}
        shadows
        dpr={[1, 2]}
      >
        <Suspense fallback={<LoadingFallback />}>
          <PerspectiveCamera makeDefault position={[8, 5, 8]} fov={45} />
          <CameraController resetTrigger={resetCamera} />

          <ambientLight intensity={0.4} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[-5, 5, -5]} intensity={0.3} />
          <pointLight position={[0, 5, 0]} intensity={0.3} />

          <TrussBridge wireframe={wireframe} />

          {showGrid && (
            <Grid
              args={[20, 20]}
              cellSize={0.5}
              cellThickness={0.5}
              cellColor="#475569"
              sectionSize={2}
              sectionThickness={1}
              sectionColor="#64748b"
              fadeDistance={30}
              fadeStrength={1}
              followCamera={false}
              position={[0, 0, 0]}
            />
          )}

          <OrbitControls
            enableDamping
            dampingFactor={0.05}
            minDistance={3}
            maxDistance={25}
            maxPolarAngle={Math.PI / 2}
            target={[0, 0.75, 0]}
          />
          <Environment preset="city" />
        </Suspense>
      </Canvas>

      <div className="absolute bottom-4 left-4 flex flex-col gap-2 z-10">
        <div className="bg-background/80 backdrop-blur-sm rounded-md p-2 border border-border/50 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5 mb-1">
            <Move3D className="h-3 w-3" />
            <span className="font-medium">Controls</span>
          </div>
          <div className="space-y-0.5 text-[10px]">
            <div>Rotate: Left-click + drag</div>
            <div>Pan: Right-click + drag</div>
            <div>Zoom: Scroll wheel</div>
          </div>
        </div>
      </div>

      <div className="absolute top-4 right-4 flex gap-2 z-10">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant={wireframe ? "default" : "secondary"}
              onClick={() => setWireframe(!wireframe)}
              data-testid="button-toggle-wireframe"
            >
              <Layers className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Toggle wireframe view</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant={showGrid ? "default" : "secondary"}
              onClick={() => setShowGrid(!showGrid)}
              data-testid="button-toggle-grid"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Toggle grid</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="secondary"
              onClick={handleResetCamera}
              data-testid="button-reset-camera"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Reset camera</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="secondary"
              onClick={handleScreenshot}
              data-testid="button-screenshot"
            >
              <Camera className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Save screenshot</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="secondary"
              onClick={handleFullscreen}
              data-testid="button-fullscreen"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            {isFullscreen ? "Exit fullscreen" : "Fullscreen"}
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="absolute bottom-4 right-4 z-10">
        <div className="bg-background/80 backdrop-blur-sm rounded-md px-2 py-1 border border-border/50 font-mono text-[10px] text-muted-foreground">
          X-Braced Truss | Top: 7 Joints | Bottom: 9 Joints
        </div>
      </div>
    </div>
  );
}
