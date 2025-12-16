"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Text, Float, RoundedBox } from "@react-three/drei"
import * as THREE from "three"

interface InteractiveCubeProps {
  isDragging: boolean
  setIsDragging: (value: boolean) => void
}

// Face content component
function CubeFace({ 
  position, 
  rotation, 
  text, 
  color = "#3b82f6" 
}: { 
  position: [number, number, number]
  rotation: [number, number, number]
  text: string
  color?: string
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Face background */}
      <mesh>
        <planeGeometry args={[1.48, 1.48]} />
        <meshBasicMaterial 
          color="#0a0a1a" 
          transparent 
          opacity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Border glow */}
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[1.52, 1.52]} />
        <meshBasicMaterial 
          color={color}
          transparent 
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Grid lines */}
      <lineSegments position={[0, 0, 0.001]}>
        <edgesGeometry args={[new THREE.PlaneGeometry(1.48, 1.48)]} />
        <lineBasicMaterial color={color} transparent opacity={0.5} />
      </lineSegments>
      {/* Text/Icon */}
      <Text
        position={[0, 0, 0.01]}
        fontSize={0.35}
        color={color}
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter.woff"
      >
        {text}
      </Text>
    </group>
  )
}

function InteractiveCube({ isDragging, setIsDragging }: InteractiveCubeProps) {
  const groupRef = useRef<THREE.Group>(null)
  const rotationRef = useRef({ x: -0.3, y: 0, targetX: -0.3, targetY: 0 })

  useFrame((state) => {
    if (groupRef.current) {
      if (!isDragging) {
        // Auto-rotate when not dragging - slow and elegant like Resend
        rotationRef.current.targetY += 0.003
      }
      
      // Smooth interpolation
      rotationRef.current.x += (rotationRef.current.targetX - rotationRef.current.x) * 0.08
      rotationRef.current.y += (rotationRef.current.targetY - rotationRef.current.y) * 0.08
      
      groupRef.current.rotation.x = rotationRef.current.x
      groupRef.current.rotation.y = rotationRef.current.y
    }
  })

  const handlePointerDown = (e: any) => {
    e.stopPropagation()
    setIsDragging(true)
  }

  const handlePointerUp = () => {
    setIsDragging(false)
  }

  const handlePointerMove = (e: any) => {
    if (isDragging) {
      rotationRef.current.targetY += e.movementX * 0.008
      rotationRef.current.targetX += e.movementY * 0.008
      // Clamp X rotation
      rotationRef.current.targetX = Math.max(-1, Math.min(0.5, rotationRef.current.targetX))
    }
  }

  const cubeSize = 1.5
  const halfSize = cubeSize / 2

  // Face configurations - themes/icons
  const faces = [
    { position: [0, 0, halfSize] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], text: "</>" },    // Front
    { position: [0, 0, -halfSize] as [number, number, number], rotation: [0, Math.PI, 0] as [number, number, number], text: "AI" },  // Back
    { position: [halfSize, 0, 0] as [number, number, number], rotation: [0, Math.PI / 2, 0] as [number, number, number], text: "⚡" }, // Right
    { position: [-halfSize, 0, 0] as [number, number, number], rotation: [0, -Math.PI / 2, 0] as [number, number, number], text: "🔗" }, // Left
    { position: [0, halfSize, 0] as [number, number, number], rotation: [-Math.PI / 2, 0, 0] as [number, number, number], text: "📊" }, // Top
    { position: [0, -halfSize, 0] as [number, number, number], rotation: [Math.PI / 2, 0, 0] as [number, number, number], text: "🚀" }, // Bottom
  ]

  return (
    <Float
      speed={1.5}
      rotationIntensity={0}
      floatIntensity={0.3}
      floatingRange={[-0.05, 0.05]}
    >
      <group
        ref={groupRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onPointerMove={handlePointerMove}
      >
        {/* Wireframe cube edges - Resend style */}
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize)]} />
          <lineBasicMaterial color="#3b82f6" transparent opacity={0.8} linewidth={2} />
        </lineSegments>

        {/* Cube faces with content */}
        {faces.map((face, index) => (
          <CubeFace
            key={index}
            position={face.position}
            rotation={face.rotation}
            text={face.text}
          />
        ))}

        {/* Corner points - like Resend */}
        {[
          [-1, -1, -1], [-1, -1, 1], [-1, 1, -1], [-1, 1, 1],
          [1, -1, -1], [1, -1, 1], [1, 1, -1], [1, 1, 1]
        ].map((pos, i) => (
          <mesh key={i} position={[pos[0] * halfSize, pos[1] * halfSize, pos[2] * halfSize]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshBasicMaterial color="#3b82f6" />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

// Floating particles
function Particles() {
  const particlesRef = useRef<THREE.Points>(null)
  
  const positions = new Float32Array(30 * 3)
  for (let i = 0; i < 30; i++) {
    const radius = 2 + Math.random() * 2
    const theta = Math.random() * Math.PI * 2
    const phi = Math.random() * Math.PI
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = radius * Math.cos(phi)
  }

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02
      particlesRef.current.rotation.x = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={30}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#3b82f6"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  )
}

interface CubeSceneProps {
  isDragging: boolean
  setIsDragging: (value: boolean) => void
}

export function CubeScene({ isDragging, setIsDragging }: CubeSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent", cursor: isDragging ? "grabbing" : "grab" }}
    >
      <ambientLight intensity={0.5} />
      <InteractiveCube isDragging={isDragging} setIsDragging={setIsDragging} />
      <Particles />
    </Canvas>
  )
}

export default CubeScene
