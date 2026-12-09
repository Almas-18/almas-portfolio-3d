import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { pointer } from '../hooks/usePointer'

const damp = THREE.MathUtils.damp
const clamp = THREE.MathUtils.clamp

/** Cursor position relative to the character's own canvas, in [-1, 1]. */
function useLook(wrapperRef) {
  const look = useRef({ x: 0, y: 0 })
  const rect = useRef(null)
  return (t, dt) => {
    const el = wrapperRef.current
    if (el) rect.current = el.getBoundingClientRect()
    const r = rect.current
    let tx = 0
    let ty = 0
    if (performance.now() - pointer.last > 3500) {
      // No pointer (touch / idle): drift gently so she never freezes.
      tx = Math.sin(t * 0.45) * 0.4
      ty = Math.sin(t * 0.3) * 0.12
    } else if (r) {
      tx = clamp((pointer.x - (r.left + r.width / 2)) / (window.innerWidth * 0.5), -1, 1)
      ty = clamp((pointer.y - (r.top + r.height * 0.3)) / (window.innerHeight * 0.5), -1, 1)
    }
    look.current.x = damp(look.current.x, tx, 4, dt)
    look.current.y = damp(look.current.y, ty, 4, dt)
    return look.current
  }
}

function Character({ wrapperRef }) {
  const root = useRef()
  const torso = useRef()
  const head = useRef()
  const hair = useRef()
  const lockL = useRef()
  const lockR = useRef()
  const irisL = useRef()
  const irisR = useRef()
  const eyeL = useRef()
  const eyeR = useRef()
  const armL = useRef()
  const armR = useRef()
  const blink = useRef({ next: 2.2, t: -1 })
  const prevX = useRef(0)
  const getLook = useLook(wrapperRef)

  const m = useMemo(
    () => ({
      skin: new THREE.MeshStandardMaterial({ color: '#f3c7aa', roughness: 0.55 }),
      hair: new THREE.MeshStandardMaterial({ color: '#4a2c1e', roughness: 0.75, metalness: 0 }),
      blazer: new THREE.MeshStandardMaterial({ color: '#8b909d', roughness: 0.7 }),
      blazerDark: new THREE.MeshStandardMaterial({ color: '#6e7380', roughness: 0.7 }),
      shirt: new THREE.MeshStandardMaterial({ color: '#f6f6fb', roughness: 0.8 }),
      pants: new THREE.MeshStandardMaterial({ color: '#1a1a28', roughness: 0.8 }),
      shoe: new THREE.MeshStandardMaterial({ color: '#0d0d16', roughness: 0.5 }),
      eyeWhite: new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.2 }),
      iris: new THREE.MeshStandardMaterial({ color: '#5b3a8c', roughness: 0.2, emissive: '#2a1560', emissiveIntensity: 0.5 }),
      irisRing: new THREE.MeshStandardMaterial({ color: '#7a4a2a', roughness: 0.3 }),
      pupil: new THREE.MeshBasicMaterial({ color: '#0a0610' }),
      shine: new THREE.MeshBasicMaterial({ color: '#ffffff' }),
      lash: new THREE.MeshStandardMaterial({ color: '#1a0f0a' }),
      blush: new THREE.MeshBasicMaterial({ color: '#ff8fa3', transparent: true, opacity: 0.35 }),
      mouth: new THREE.MeshStandardMaterial({ color: '#b5505e', roughness: 0.5 }),
    }),
    []
  )

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const L = getLook(t, dt)

    // body follows the cursor a little, head follows more, eyes lead.
    root.current.rotation.y = L.x * 0.28
    root.current.position.x = L.x * 0.07
    torso.current.rotation.z = -L.x * 0.025
    head.current.rotation.y = L.x * 0.62 + Math.sin(t * 0.6) * 0.03
    head.current.rotation.x = L.y * 0.3 + Math.sin(t * 0.8) * 0.014
    head.current.rotation.z = -L.x * 0.07 + Math.sin(t * 0.5) * 0.02

    for (const iris of [irisL.current, irisR.current]) {
      iris.position.x = L.x * 0.05
      iris.position.y = -L.y * 0.045
    }

    // breathing
    const br = Math.sin(t * 1.7)
    torso.current.scale.set(1 + br * 0.008, 1 + br * 0.014, 1 + br * 0.008)
    head.current.position.y = 2.2 + br * 0.012
    armL.current.rotation.z = 0.1 + br * 0.012
    armR.current.rotation.z = -0.1 - br * 0.012

    // blinking: quick, irregular
    const b = blink.current
    if (b.t < 0 && t > b.next) b.t = 0
    let lid = 1
    if (b.t >= 0) {
      b.t += dt
      const p = b.t / 0.16
      lid = p < 1 ? 1 - Math.sin(p * Math.PI) * 0.95 : 1
      if (p >= 1) {
        b.t = -1
        b.next = t + 2.4 + Math.random() * 3.2
      }
    }
    eyeL.current.scale.y = lid
    eyeR.current.scale.y = lid

    // hair: lags behind head movement for a soft sway
    const vel = (L.x - prevX.current) / Math.max(dt, 0.001)
    prevX.current = L.x
    hair.current.rotation.z = damp(hair.current.rotation.z, clamp(-vel * 0.05, -0.18, 0.18), 6, dt)
    hair.current.rotation.x = 0.04 + Math.sin(t * 1.1) * 0.015
    lockL.current.rotation.z = 0.06 + Math.sin(t * 1.3) * 0.025
    lockR.current.rotation.z = -0.06 - Math.sin(t * 1.3 + 1) * 0.025
  })

  const Eye = ({ side, eyeRef, irisRef }) => (
    <group position={[0.23 * side, 0.5, 0.5]} rotation={[0, 0.2 * side, 0]}>
      <group ref={eyeRef}>
        <mesh scale={[1, 1.18, 0.5]} material={m.eyeWhite}>
          <sphereGeometry args={[0.17, 32, 32]} />
        </mesh>
        <group ref={irisRef} position={[0, 0, 0.06]}>
          <mesh scale={[1, 1.15, 0.4]} material={m.irisRing}>
            <sphereGeometry args={[0.125, 32, 32]} />
          </mesh>
          <mesh position={[0, 0, 0.012]} scale={[1, 1.15, 0.4]} material={m.iris}>
            <sphereGeometry args={[0.105, 32, 32]} />
          </mesh>
          <mesh position={[0, 0, 0.04]} scale={[1, 1.1, 0.3]} material={m.pupil}>
            <sphereGeometry args={[0.055, 24, 24]} />
          </mesh>
          <mesh position={[-0.04 * side, 0.05, 0.06]} material={m.shine}>
            <sphereGeometry args={[0.022, 12, 12]} />
          </mesh>
          <mesh position={[0.03 * side, -0.05, 0.055]} material={m.shine}>
            <sphereGeometry args={[0.011, 12, 12]} />
          </mesh>
        </group>
        <mesh position={[0, 0.02, 0.02]} rotation={[0, 0, 0]} material={m.lash}>
          <torusGeometry args={[0.185, 0.013, 8, 32, Math.PI]} />
        </mesh>
      </group>
      <mesh position={[0, 0.27, 0.0]} rotation={[0, 0, side * -0.12]} scale={[1, 0.6, 1]} material={m.lash}>
        <capsuleGeometry args={[0.012, 0.15, 4, 8]} />
      </mesh>
    </group>
  )

  return (
    <group ref={root}>
      {/* legs + shoes */}
      {[-1, 1].map((s) => (
        <group key={s} position={[0.2 * s, 0, 0]}>
          <mesh position={[0, 0.55, 0]} material={m.pants}>
            <cylinderGeometry args={[0.15, 0.13, 1.1, 24]} />
          </mesh>
          <mesh position={[0, 0.08, 0.06]} scale={[1, 0.6, 1.5]} material={m.shoe}>
            <sphereGeometry args={[0.16, 24, 24]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 1.12, 0]} material={m.pants}>
        <cylinderGeometry args={[0.34, 0.33, 0.3, 32]} />
      </mesh>

      {/* torso: blazer + shirt */}
      <group ref={torso} position={[0, 0, 0]}>
        <mesh position={[0, 1.68, 0]} material={m.blazer}>
          <cylinderGeometry args={[0.36, 0.4, 0.95, 40]} />
        </mesh>
        <mesh position={[0, 1.76, 0.33]} material={m.shirt}>
          <boxGeometry args={[0.26, 0.62, 0.06]} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.13 * s, 1.8, 0.37]} rotation={[0, 0, -0.32 * s]} material={m.blazerDark}>
            <boxGeometry args={[0.1, 0.62, 0.05]} />
          </mesh>
        ))}
        {[-1, 1].map((s) => (
          <mesh key={`b${s}`} position={[0.04 * s, 1.5, 0.4]} material={m.shirt}>
            <sphereGeometry args={[0.018, 8, 8]} />
          </mesh>
        ))}
        {/* shoulders */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.4 * s, 2.06, 0]} material={m.blazer}>
            <sphereGeometry args={[0.14, 24, 24]} />
          </mesh>
        ))}
      </group>

      {/* arms */}
      {[
        [-1, armL],
        [1, armR],
      ].map(([s, ref]) => (
        <group key={s} ref={ref} position={[0.46 * s, 2.02, 0]}>
          <mesh position={[0, -0.4, 0]} material={m.blazer}>
            <capsuleGeometry args={[0.1, 0.62, 8, 16]} />
          </mesh>
          <mesh position={[0, -0.78, 0]} material={m.shirt}>
            <cylinderGeometry args={[0.095, 0.095, 0.06, 16]} />
          </mesh>
          <mesh position={[0, -0.9, 0]} material={m.skin}>
            <sphereGeometry args={[0.095, 20, 20]} />
          </mesh>
        </group>
      ))}

      {/* neck */}
      <mesh position={[0, 2.2, 0]} material={m.skin}>
        <cylinderGeometry args={[0.09, 0.1, 0.22, 16]} />
      </mesh>

      {/* head (pivot at neck) */}
      <group ref={head} position={[0, 2.2, 0]}>
        <mesh position={[0, 0.58, 0]} scale={[1.05, 0.97, 0.98]} material={m.skin}>
          <sphereGeometry args={[0.62, 48, 48]} />
        </mesh>

        {Eye({ side: -1, eyeRef: eyeL, irisRef: irisL })}
        {Eye({ side: 1, eyeRef: eyeR, irisRef: irisR })}

        {/* brows */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.23 * s, 0.82, 0.5]} rotation={[0, 0.2 * s, s * -0.1]} material={m.hair}>
            <capsuleGeometry args={[0.014, 0.14, 4, 8]} />
          </mesh>
        ))}
        {/* nose, mouth, cheeks */}
        <mesh position={[0, 0.38, 0.6]} scale={[1, 0.8, 0.8]} material={m.skin}>
          <sphereGeometry args={[0.035, 12, 12]} />
        </mesh>
        <mesh position={[0, 0.27, 0.575]} rotation={[0, 0, Math.PI]} material={m.mouth}>
          <torusGeometry args={[0.075, 0.011, 8, 24, Math.PI]} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.36 * s, 0.34, 0.47]} rotation={[0, 0.7 * s, 0]} scale={[1, 0.65, 0.2]} material={m.blush}>
            <sphereGeometry args={[0.1, 16, 16]} />
          </mesh>
        ))}
        {/* ears */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.64 * s, 0.5, 0]} scale={[0.5, 1, 0.8]} material={m.skin}>
            <sphereGeometry args={[0.08, 12, 12]} />
          </mesh>
        ))}

        {/* hair */}
        <group ref={hair}>
          <mesh position={[0, 0.64, -0.08]} rotation={[-0.55, 0, 0]} scale={[1.06, 1.02, 1.04]} material={m.hair}>
            <sphereGeometry args={[0.66, 48, 48, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
          </mesh>
          {/* long hair at the back */}
          <mesh position={[0, -0.1, -0.42]} scale={[1.15, 2.0, 0.5]} material={m.hair}>
            <sphereGeometry args={[0.5, 32, 32]} />
          </mesh>
          {/* bangs */}
          {[-0.36, -0.18, 0, 0.18, 0.36].map((x, i) => (
            <mesh key={i} position={[x, 1.03 - Math.abs(x) * 0.22, 0.42 - Math.abs(x) * 0.4]} rotation={[0.55, 0, -x * 1.2]} scale={[1, 1.35, 0.45]} material={m.hair}>
              <sphereGeometry args={[0.11, 16, 16]} />
            </mesh>
          ))}
          {/* side locks over the shoulders */}
          <group ref={lockL} position={[-0.6, 0.55, -0.02]}>
            <mesh position={[0, -0.5, 0]} material={m.hair}>
              <capsuleGeometry args={[0.07, 0.85, 8, 16]} />
            </mesh>
          </group>
          <group ref={lockR} position={[0.6, 0.55, -0.02]}>
            <mesh position={[0, -0.5, 0]} material={m.hair}>
              <capsuleGeometry args={[0.07, 0.85, 8, 16]} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  )
}

/** Optional: drive a rigged .glb (bones named Head / Neck / Spine) with the same cursor logic. */
function GLBCharacter({ url, wrapperRef }) {
  const { scene } = useGLTF(url)
  const getLook = useLook(wrapperRef)
  const bones = useMemo(() => {
    const find = (re) => {
      let found = null
      scene.traverse((o) => {
        if (!found && o.isBone && re.test(o.name)) found = o
      })
      return found
    }
    return { head: find(/head/i), neck: find(/neck/i), spine: find(/spine/i) }
  }, [scene])

  useFrame((s, dt) => {
    const L = getLook(s.clock.elapsedTime, dt)
    if (bones.head) {
      bones.head.rotation.y = L.x * 0.6
      bones.head.rotation.x = L.y * 0.3
    }
    if (bones.neck) bones.neck.rotation.y = L.x * 0.2
    if (bones.spine) bones.spine.rotation.y = L.x * 0.15
    scene.rotation.y = L.x * 0.2
  })
  return <primitive object={scene} />
}

export default function Character3D({ modelUrl }) {
  const wrapperRef = useRef(null)
  return (
    <div ref={wrapperRef} className="h-full w-full" aria-label="Interactive 3D character that follows your cursor" role="img">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 1.75, 6.6], fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ camera }) => camera.lookAt(0, 1.55, 0)}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[2.5, 4, 4]} intensity={1.7} color="#fff3ea" />
        <pointLight position={[-3.5, 2.5, -1.5]} intensity={38} color="#8b5cf6" distance={12} />
        <pointLight position={[3.5, 1.5, -2]} intensity={34} color="#38bdf8" distance={12} />
        <pointLight position={[0, 0.2, 3]} intensity={5} color="#a78bfa" distance={8} />
        <Suspense fallback={null}>
          {modelUrl ? <GLBCharacter url={modelUrl} wrapperRef={wrapperRef} /> : <Character wrapperRef={wrapperRef} />}
          <ContactShadows position={[0, 0.001, 0]} opacity={0.55} scale={5} blur={2.6} far={2} frames={1} color="#6d28d9" />
        </Suspense>
      </Canvas>
    </div>
  )
}
