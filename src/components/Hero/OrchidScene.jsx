import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Petal({ index, total, hovered }) {
  const meshRef = useRef();
  const angle = (index / total) * Math.PI * 2;
  const radius = 0.9;

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.3, 0.5, 0.6, 0.9, 0, 1.4);
    shape.bezierCurveTo(-0.5, 1.0, -0.7, 0.5, -0.2, 0);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelSize: 0.02,
      bevelThickness: 0.02,
      bevelSegments: 4,
      curveSegments: 24,
    });
    geo.center();
    return geo;
  }, []);

  const openAngle = hovered ? Math.PI * 0.18 : 0;

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const wave = Math.sin(t * 0.6 + index * 0.8) * 0.03;
    meshRef.current.rotation.z = angle + wave;
    meshRef.current.rotation.x = openAngle + wave * 0.5;
    meshRef.current.position.x = Math.cos(angle) * (radius + wave * 0.2);
    meshRef.current.position.z = Math.sin(angle) * (radius + wave * 0.2);
    meshRef.current.position.y = Math.sin(t * 0.4 + index) * 0.04;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} castShadow>
      <meshPhysicalMaterial
        color={index % 2 === 0 ? '#E8A0B4' : '#C4A0D4'}
        metalness={0.0}
        roughness={0.1}
        transmission={0.3}
        thickness={0.5}
        clearcoat={1}
        clearcoatRoughness={0.05}
        iridescence={1}
        iridescenceIOR={1.4}
        iridescenceThicknessRange={[100, 400]}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function Center({ hovered }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y = Math.sin(t * 0.5) * 0.08;
    ref.current.rotation.y = t * 0.3;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.22, 32, 32]} />
      <meshPhysicalMaterial
        color="#F5F0F0"
        metalness={0.0}
        roughness={0.05}
        clearcoat={1}
        transmission={0.5}
        thickness={0.3}
        iridescence={0.8}
        iridescenceIOR={1.3}
      />
    </mesh>
  );
}

export default function OrchidScene({ hovered }) {
  const groupRef = useRef();
  const PETALS = 5;

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = t * 0.12;
    groupRef.current.position.y = Math.sin(t * 0.4) * 0.12;
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: PETALS }).map((_, i) => (
        <Petal key={i} index={i} total={PETALS} hovered={hovered} />
      ))}
      <Center hovered={hovered} />
    </group>
  );
}
