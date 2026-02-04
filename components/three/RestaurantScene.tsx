"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, Float, OrbitControls } from "@react-three/drei"
import { useMemo, useRef } from "react"
import * as THREE from "three"

type IngredientProps = {
  color: string
  radius: number
  y: number
  phase: number
}

function Ingredient({ color, radius, y, phase }: IngredientProps) {
  const ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime() + phase
    if (!ref.current) return

    ref.current.position.x = Math.cos(t * 0.7) * radius
    ref.current.position.z = Math.sin(t * 0.7) * radius
    ref.current.position.y = y + Math.sin(t * 1.2) * 0.15
    ref.current.rotation.x = t * 0.7
    ref.current.rotation.y = t * 0.9
  })

  return (
    <mesh ref={ref} castShadow>
      <sphereGeometry args={[0.13, 32, 32]} />
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.05} />
    </mesh>
  )
}

function Plate() {
  return (
    <group>
      {/* plate base */}
      <mesh receiveShadow position={[0, -0.55, 0]}>
        <cylinderGeometry args={[1.15, 1.3, 0.12, 64]} />
        <meshStandardMaterial color="#fff7ed" roughness={0.65} />
      </mesh>

      {/* plate rim */}
      <mesh receiveShadow position={[0, -0.49, 0]}>
        <torusGeometry args={[0.95, 0.08, 16, 64]} />
        <meshStandardMaterial color="#fed7aa" roughness={0.55} />
      </mesh>
    </group>
  )
}

function SceneContent() {
  const ingredients = useMemo(
    () => [
      { color: "#fb7185", radius: 0.55, y: 0.2, phase: 0.0 },
      { color: "#22c55e", radius: 0.65, y: 0.3, phase: 1.2 },
      { color: "#f59e0b", radius: 0.6, y: 0.15, phase: 2.1 },
      { color: "#60a5fa", radius: 0.7, y: 0.25, phase: 3.1 },
      { color: "#a78bfa", radius: 0.5, y: 0.22, phase: 4.2 },
    ],
    []
  )

  return (
    <group>
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[3.5, 4.5, 3]}
        intensity={1.15}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <spotLight position={[-3, 5, -2]} intensity={0.8} angle={0.35} penumbra={0.6} />

      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.25}>
        <Plate />

        {/* center "dish" */}
        <mesh castShadow position={[0, -0.15, 0]}>
          <sphereGeometry args={[0.55, 48, 48]} />
          <meshStandardMaterial
            color="#c2410c"
            roughness={0.6}
            metalness={0.05}
            emissive="#7c2d12"
            emissiveIntensity={0.12}
          />
        </mesh>

        {/* floating ingredients */}
        {ingredients.map((i) => (
          <Ingredient
            key={`${i.color}-${i.phase}`}
            color={i.color}
            radius={i.radius}
            y={i.y}
            phase={i.phase}
          />
        ))}

        {/* subtle steam */}
        <mesh position={[0, 0.55, 0]}>
          <coneGeometry args={[0.42, 1.2, 32, 1, true]} />
          <meshStandardMaterial
            color="#ffffff"
            transparent
            opacity={0.08}
            side={THREE.DoubleSide}
          />
        </mesh>
      </Float>

      <Environment preset="sunset" />
    </group>
  )
}

export function RestaurantScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 1.25, 3.2], fov: 48 }}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["transparent"]} />
      <SceneContent />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.05}
        autoRotate
        autoRotateSpeed={0.8}
      />
    </Canvas>
  )
}
