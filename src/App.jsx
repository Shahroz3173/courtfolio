import React from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll } from '@react-three/drei';
import { Experience } from './components/Experience';
import { Interface } from './components/Interface';
import { MotionConfig } from 'framer-motion';

function App() {
  return (
    <div className="w-screen h-screen font-sans">
      <MotionConfig transition={{ type: 'spring', mass: 5, stiffness: 50, damping: 50 }}>
        <Canvas shadows camera={{ position: [0, 2, 10], fov: 42 }}>
          <color attach="background" args={['#fdfbf7']} />
          <ambientLight intensity={1.5} />
          <ScrollControls pages={9} damping={0.1}>
            <Experience />
            <Scroll html style={{ width: '100%' }}>
              <Interface />
            </Scroll>
          </ScrollControls>
        </Canvas>
      </MotionConfig>
    </div>
  );
}

export default App;
