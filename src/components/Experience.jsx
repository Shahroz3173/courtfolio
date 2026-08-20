import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll, Sky, Float, Stars, Torus, Cone, Cylinder, Box, Sphere, Cloud } from '@react-three/drei';
import * as THREE from 'three';

// Sketch material reusable component
const sketchyMaterial = new THREE.MeshToonMaterial({ 
  color: '#ffffff',
  transparent: true,
  opacity: 0.9,
});

const edgeMaterial = new THREE.LineBasicMaterial({ color: '#2a2a2a', linewidth: 2 });

const SketchyMesh = ({ geometry, position, rotation, scale }) => {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={geometry} material={sketchyMaterial} receiveShadow castShadow />
      <lineSegments geometry={new THREE.EdgesGeometry(geometry)} material={edgeMaterial} />
    </group>
  );
}

export const Experience = () => {
  const scroll = useScroll();
  const groupRef = useRef();

  useFrame((state, delta) => {
    // scroll.offset goes from 0 to 1 based on how far we scrolled.
    // We animate the main group position based on offset to simulate walking through the world
    const offset = scroll.offset;
    
    // Smooth camera path or group translation
    // We move the world back so the camera "moves through it"
    groupRef.current.position.y = offset * 40; // Total world height covered
    groupRef.current.position.z = offset * 25; // Move deep into the world
    
    // Slowly rotate entire world slightly for parallax effect
    groupRef.current.rotation.y = Math.sin(offset * Math.PI) * -0.2;
  });

  return (
    <>
      <color attach="background" args={['#fdfbf7']} />
      
      {/* Lights */}
      <ambientLight intensity={1.5} />
      <directionalLight position={[10, 10, 10]} intensity={1.5} castShadow />

      <group ref={groupRef}>
        
        {/* Floating Paper Particles mapped across the world */}
        {Array.from({ length: 40 }).map((_, i) => (
          <Float key={'paper'+i} speed={1 + Math.random() * 2} rotationIntensity={2} floatIntensity={2} position={[
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * -50 - 5,
            (Math.random() - 0.5) * 20 - 10
          ]}>
            <mesh rotation={[Math.random(), Math.random(), Math.random()]} scale={0.5}>
              <planeGeometry args={[1, 1.4]} />
              <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
              <lineSegments geometry={new THREE.EdgesGeometry(new THREE.PlaneGeometry(1, 1.4))} material={edgeMaterial} />
            </mesh>
          </Float>
        ))}

        {/* --- SCENE 1: Hero Area --- */}
        <Float speed={2} floatIntensity={1} rotationIntensity={0.5}>
          <SketchyMesh 
            geometry={new THREE.IcosahedronGeometry(2, 0)} 
            position={[5, 0, -5]} 
            rotation={[0, 0.5, 0]} 
          />
        </Float>
        <Float speed={1.5} floatIntensity={1} rotationIntensity={0.5}>
          <SketchyMesh 
            geometry={new THREE.TorusGeometry(1.5, 0.4, 8, 24)} 
            position={[-5, 2, -10]} 
            rotation={[1, 0, 0]} 
          />
        </Float>

        {/* --- SCENE 2: About Me Island (-6 units Y) --- */}
        <group position={[-5, -8, -5]}>
          <Float speed={2} floatIntensity={0.5} rotationIntensity={0.1}>
            <SketchyMesh geometry={new THREE.CylinderGeometry(4, 3, 1, 8)} position={[0, -1, 0]} />
            <Cloud position={[0, -2, 0]} speed={0.2} opacity={0.5} color="#d1ccc0" />
            <SketchyMesh geometry={new THREE.ConeGeometry(1, 2, 4)} position={[-1, 0.5, 1]} />
          </Float>
        </group>

        {/* --- SCENE 3: Skills City (-16 units Y) --- */}
        <group position={[4, -18, -12]}>
          <Float speed={1} floatIntensity={0.2}>
            {/* Buildings */}
            <SketchyMesh geometry={new THREE.BoxGeometry(2, 5, 2)} position={[-2, 2.5, 0]} />
            <SketchyMesh geometry={new THREE.BoxGeometry(1.5, 3, 1.5)} position={[0, 1.5, 2]} />
            <SketchyMesh geometry={new THREE.BoxGeometry(2.5, 4, 1.5)} position={[2, 2, -1]} />
            <SketchyMesh geometry={new THREE.BoxGeometry(1, 6, 1)} position={[1, 3, 1]} />
            <Cloud position={[0, -1, -3]} speed={0.2} opacity={0.4} />
          </Float>
        </group>

        {/* --- SCENE 4: Projects (-26 units Y) --- */}
        <group position={[-3, -26, -15]}>
          <Float speed={1.5} floatIntensity={0.5}>
             {/* Floating cubes as projects */}
             {[1, 2, 3, 4, 5, 6].map((i) => (
                <SketchyMesh 
                  key={'proj'+i}
                  geometry={new THREE.BoxGeometry(1.5, 1.5, 0.1)} 
                  position={[
                    Math.sin(i) * 6,
                    Math.cos(i) * 2,
                    Math.sin(i * 2) * 2
                  ]} 
                  rotation={[0, Math.sin(i), Math.cos(i)]} 
                />
             ))}
          </Float>
        </group>

        {/* --- SCENE 5: Timeline Tracks (-36 units Y) --- */}
        <group position={[2, -36, -18]}>
          {Array.from({ length: 8 }).map((_, i) => (
            <SketchyMesh 
              key={'track'+i}
              geometry={new THREE.BoxGeometry(8, 0.2, 0.5)} 
              position={[0, -i * 1.5, -i * 1]}
              rotation={[Math.PI / 8, 0, 0]}
            />
          ))}
        </group>

        {/* --- SCENE 6: Achievements (-46 units Y) --- */}
        <group position={[-4, -46, -22]}>
          <Float speed={3} floatIntensity={2} rotationIntensity={1}>
            <SketchyMesh geometry={new THREE.OctahedronGeometry(2)} position={[0,0,0]} />
            <SketchyMesh geometry={new THREE.TorusKnotGeometry(1, 0.3, 32, 8)} position={[3, 2, -2]} />
          </Float>
        </group>

        {/* --- SCENE 7: Contact Box (-56 units Y) --- */}
        <group position={[0, -56, -25]}>
           <SketchyMesh geometry={new THREE.BoxGeometry(6, 4, 2)} position={[0, 0, 0]} rotation={[0.2, 0.1, 0]} />
           {/* Open Lid */}
           <SketchyMesh geometry={new THREE.BoxGeometry(6, 0.2, 2)} position={[0, 2.5, -1]} rotation={[-1, 0.1, 0]} />
        </group>

      </group>
    </>
  );
};
