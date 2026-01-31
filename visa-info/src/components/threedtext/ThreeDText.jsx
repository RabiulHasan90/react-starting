"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Text3D, OrbitControls, Center } from "@react-three/drei";
import { Suspense, useRef, useMemo } from "react";
import * as THREE from "three";

// Rain Component
function Rain() {
  const rainRef = useRef();
  const rainCount = 1000;

  // Random positions generate
  const positions = useMemo(() => {
    const arr = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20;    // X
      arr[i * 3 + 1] = Math.random() * 20;        // Y
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20; // Z
    }
    return arr;
  }, []);

  // Falling animation
  useFrame(() => {
    if (rainRef.current) {
      const posArray = rainRef.current.geometry.attributes.position.array;
      for (let i = 0; i < rainCount; i++) {
        posArray[i * 3 + 1] -= 0.2; // Y নিচে নামবে
        if (posArray[i * 3 + 1] < -5) posArray[i * 3 + 1] = 20; // আবার উপরে পাঠানো
      }
      rainRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={rainRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color="skyblue" size={0.1} transparent opacity={0.9} />
    </points>
  );
}

// Main 3D Text Component
export default function ThreeDText() {
  return (
    <div className="h-[500px] w-full">
      <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} />

        <Suspense fallback={null}>
          {/* Text centered */}
          <Center>
            <Text3D
              font="/fonts/helvetiker_regular.typeface.json"
              size={1.8}
              height={0.7}
              curveSegments={15}
              bevelEnabled
              bevelThickness={0.08}
              bevelSize={0.05}
              bevelSegments={5}
            >
              Aixzo
              <meshStandardMaterial color="cyan" />
            </Text3D>
          </Center>

          {/* Rain Effect */}
          <Rain />
        </Suspense>

        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}


// "use client";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { Text3D, OrbitControls } from "@react-three/drei";
// import { Suspense, useRef } from "react";
// import * as THREE from "three";

// function Rain() {
//   const rainRef = useRef();

//   // 1000 টা random drop বানাই
//   const rainGeo = new THREE.BufferGeometry();
//   const rainCount = 1000;
//   const positions = new Float32Array(rainCount * 3);

//   for (let i = 0; i < rainCount * 3; i += 3) {
//     positions[i] = Math.random() * 20 - 10; // x
//     positions[i + 1] = Math.random() * 20; // y
//     positions[i + 2] = Math.random() * 20 - 10; // z
//   }

//   rainGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

//   const rainMaterial = new THREE.PointsMaterial({
//     color: "skyblue",
//     size: 0.1,
//     transparent: true,
//   });

//   // Animation (drops move down)
//   useFrame(() => {
//     const pos = rainRef.current.geometry.attributes.position.array;
//     for (let i = 1; i < pos.length; i += 3) {
//       pos[i] -= 0.2; // y down
//       if (pos[i] < -5) pos[i] = 10; // reset top এ ফেরত পাঠানো
//     }
//     rainRef.current.geometry.attributes.position.needsUpdate = true;
//   });

//   return <points ref={rainRef} args={[rainGeo, rainMaterial]} />;
// }

// export default function ThreeDText() {
//   return (
//     <div className="h-[350px] w-full">
//       <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
//         <ambientLight intensity={1} />
//         <directionalLight position={[5, 5, 5]} />
//         <Suspense fallback={null}>
//           {/* বৃষ্টি */}
//           <Rain />

//           {/* টেক্সট */}
//           <Text3D
//             font="/fonts/helvetiker_regular.typeface.json"
//             size={2}
//             height={0.8}
//             curveSegments={15}
//             bevelEnabled
//             bevelThickness={0.05}
//             bevelSize={0.03}
//             bevelSegments={5}
//           >
//             Aixzo
//             <meshStandardMaterial color="cyan" />
//           </Text3D>
//         </Suspense>
//         <OrbitControls enableZoom={false} />
//       </Canvas>
//     </div>
//   );
// }
