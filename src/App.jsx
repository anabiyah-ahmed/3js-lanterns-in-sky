import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { useRef, useState } from "react";

function Lantern({ position }) {
  const meshRef = useRef();
  const lightRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [released, setReleased] = useState(false);

  useFrame(() => {
    if (!meshRef.current) return;
    meshRef.current.position.y += Math.sin(Date.now() * 0.001) * 0.002;
    if (released) meshRef.current.position.y += 0.02;
    if (lightRef.current) lightRef.current.intensity = hovered ? 2 : 1;
  });

  return (
    <group
      ref={meshRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => setReleased(true)}
    >
       {/* Lantern Body */}
   <mesh>
     <cylinderGeometry args={[0.25, 0.25, 0.8, 32]} />
     <meshStandardMaterial color={hovered ? "#FFA500" : "#FFD700"} metalness={0.6} roughness={0.3} />
   </mesh>

   {/* Top Cap */}
   <mesh position={[0, 0.45, 0]}>
     <coneGeometry args={[0.3, 0.2, 32]} />
     <meshStandardMaterial color="#FFA500" />
   </mesh>

   {/* Bottom Cap */}
   <mesh position={[0, -0.45, 0]}>
     <sphereGeometry args={[0.15, 32, 32]} />
     <meshStandardMaterial color="#FFD700" />
   </mesh>

   {/* Light Glow */}
   <pointLight ref={lightRef} color="#FFA500" intensity={hovered ? 2 : 1} distance={5} />
     </group>
   );
    
}

function LanternScene() {
  const lanterns = Array.from({ length: 10 });
  return (
    <>
      {lanterns.map((_, i) => (
        <Lantern
          key={i}
          position={[
            (Math.random() - 0.5) * 6,
            Math.random() * 3,
            (Math.random() - 0.5) * 6,
          ]}
        />
      ))}
    </>
  );
}

export default function App() {
  return (
    <Canvas style={{ height: "100vh", width: "100vw" }} camera={{ position: [0, 2, 6] }}>
      <color attach="background" args={["#020617"]} />
      <ambientLight intensity={0.5} />
      <Stars radius={50} depth={50} count={1000} factor={4} />
      <LanternScene />
      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}

