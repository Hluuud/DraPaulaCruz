import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei'
import { Color, MathUtils, MeshPhysicalMaterial, NeutralToneMapping, type BufferGeometry, type Group } from 'three'
import { useArchGeometry } from './archGeometry'
import { useToothGeometry } from './toothGeometry'

export type SceneProps = {
  /** Pausa a renderização quando a cena está fora da tela. */
  active: boolean
  reduced: boolean
  mobile: boolean
  onReady?: () => void
}

/* ---------- Materiais ---------- */

function useMaterials() {
  return useMemo(
    () => ({
      // Porcelana polida: branco limpo, verniz alto e reflexos longos nas bordas.
      ceramic: new MeshPhysicalMaterial({
        color: new Color('#fcfbf8'),
        roughness: 0.17,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.07,
        sheen: 0.25,
        sheenRoughness: 0.4,
        sheenColor: new Color('#f3e8da'),
        specularIntensity: 1,
        ior: 1.5,
        envMapIntensity: 1.2,
      }),
      // Arcada: as cores por vértice (dente / gengiva) vêm da geometria.
      arch: new MeshPhysicalMaterial({
        vertexColors: true,
        roughness: 0.34,
        clearcoat: 0.5,
        clearcoatRoughness: 0.3,
        sheen: 0.3,
        sheenColor: new Color('#f3e8da'),
        envMapIntensity: 1.05,
      }),
      satin: new MeshPhysicalMaterial({
        color: new Color('#d8c9b8'),
        roughness: 0.42,
        metalness: 0.05,
        clearcoat: 0.7,
        clearcoatRoughness: 0.3,
      }),
      pearl: new MeshPhysicalMaterial({
        color: new Color('#fbfaf7'),
        roughness: 0.15,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        iridescence: 0.35,
        iridescenceIOR: 1.3,
      }),
      taupe: new MeshPhysicalMaterial({
        color: new Color('#b5a797'),
        roughness: 0.5,
        clearcoat: 0.4,
      }),
    }),
    [],
  )
}

/* ---------- Estúdio de luz ---------- */

function Studio() {
  return (
    <>
      <hemisphereLight args={['#ffffff', '#efe6da', 1.05]} />
      <directionalLight position={[3, 5, 4]} intensity={1.3} color="#fffaf2" />
      <directionalLight position={[0, -1, 5]} intensity={0.45} color="#fff6ea" />
      <directionalLight position={[-4, 1.5, -2]} intensity={0.45} color="#efe3d3" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 4, 2]} rotation-x={Math.PI / 2} scale={[8, 4, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.4} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} color="#f3e7d8" />
        <Lightformer form="rect" intensity={1.8} position={[5, 0.5, 0]} rotation-y={-Math.PI / 2} scale={[3, 6, 1]} color="#ffffff" />
        <Lightformer form="circle" intensity={1.2} position={[0, -3, 3]} scale={4} color="#f1e7da" />
        <Lightformer form="ring" intensity={1.2} position={[2, 2, 4]} scale={2} color="#ffffff" />
      </Environment>
    </>
  )
}

function CanvasShell({ active, reduced, mobile, camera, children }: SceneProps & { camera: [number, number, number]; children: ReactNode }) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.5] : [1, 1.8]}
      camera={{ position: camera, fov: 30, near: 0.1, far: 50 }}
      frameloop={!active ? 'never' : reduced ? 'demand' : 'always'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMapping: NeutralToneMapping }}
      aria-hidden="true"
    >
      <Studio />
      {children}
    </Canvas>
  )
}

/* ---------- Comportamentos ---------- */

const scrollProgress = () => (typeof window === 'undefined' ? 0 : window.scrollY / Math.max(window.innerHeight, 1))

/** Entrada suave + leve resposta ao cursor e ao scroll. */
function ToothRig({ reduced, mobile, children }: { reduced: boolean; mobile: boolean; children: ReactNode }) {
  const outer = useRef<Group>(null)
  const inner = useRef<Group>(null)
  const born = useRef<number | null>(null)
  const { invalidate } = useThree()

  useFrame((state, dt) => {
    const g = outer.current
    const i = inner.current
    if (!g || !i) return
    const t = state.clock.elapsedTime
    if (born.current === null) born.current = t

    // Entrada: sobe e cresce com desaceleração longa.
    const e = reduced ? 1 : MathUtils.clamp((t - born.current - 0.25) / 1.8, 0, 1)
    const ease = 1 - Math.pow(1 - e, 4)
    g.scale.setScalar(MathUtils.lerp(0.82, 1, ease))
    const p = Math.min(scrollProgress(), 1.4)
    g.position.y = MathUtils.lerp(-0.5, 0, ease) + p * (mobile ? 0.25 : 0.55)

    if (reduced) {
      i.rotation.set(0.12, -0.55, -0.12)
      return
    }

    // Rotação lenta e contínua, inclinação pelo cursor e pelo scroll.
    i.rotation.y = -0.55 + Math.sin(t * 0.18) * 0.5 + p * 1.1
    const px = mobile ? 0 : state.pointer.x
    const py = mobile ? 0 : state.pointer.y
    g.rotation.x = MathUtils.damp(g.rotation.x, 0.1 - py * 0.12 + p * 0.25, 3, dt)
    g.rotation.z = MathUtils.damp(g.rotation.z, -0.14 - px * 0.1, 3, dt)
    g.position.x = MathUtils.damp(g.position.x, px * 0.08, 3, dt)
    invalidate()
  })

  return (
    <group ref={outer} scale={0.82}>
      <group ref={inner}>{children}</group>
    </group>
  )
}

function Tooth({ geometry, material, scale = 1 }: { geometry: BufferGeometry; material: MeshPhysicalMaterial; scale?: number }) {
  return <mesh geometry={geometry} material={material} scale={scale} />
}

/** Geometria do dente (gerada num Web Worker) + aviso de pronto para o palco trocar a ilustração pelo 3D. */
function useReadyTooth(mobile: boolean, onReady?: () => void) {
  const geometry = useToothGeometry(mobile ? 92 : 132)
  useEffect(() => {
    if (geometry) onReady?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geometry])
  return geometry
}

/* ---------- Cena do topo ---------- */

export function HeroScene(props: SceneProps) {
  const { reduced, mobile, onReady } = props
  const m = useMaterials()
  const speed = reduced ? 0 : 1
  const geometry = useReadyTooth(mobile, onReady)

  return (
    <CanvasShell {...props} camera={[0, 0.05, mobile ? 6.2 : 6]}>
      {geometry && (
        <ToothRig reduced={reduced} mobile={mobile}>
          <Float speed={speed * 1.1} rotationIntensity={0.18} floatIntensity={0.35} floatingRange={[-0.05, 0.05]}>
            <Tooth geometry={geometry} material={m.ceramic} scale={1.0} />
          </Float>
        </ToothRig>
      )}

      {/* Elementos orgânicos flutuantes, poucos e lentos. */}
      <Float speed={speed * 0.9} rotationIntensity={0.6} floatIntensity={0.8}>
        <mesh position={[0.85, 0.95, -0.6]} rotation={[1.1, 0.3, 0.4]} material={m.satin}>
          <torusGeometry args={[0.28, 0.06, 32, 96]} />
        </mesh>
      </Float>
      <Float speed={speed * 0.7} rotationIntensity={0.3} floatIntensity={0.9}>
        <mesh position={[-0.8, -0.8, 0.2]} material={m.pearl}>
          <sphereGeometry args={[0.13, 48, 48]} />
        </mesh>
      </Float>
      {!mobile && (
        <>
          <Float speed={speed * 0.6} rotationIntensity={0.5} floatIntensity={0.6}>
            <mesh position={[0.95, -0.2, -1.4]} scale={[1, 0.62, 0.85]} rotation={[0.3, 0.5, 0.2]} material={m.taupe}>
              <sphereGeometry args={[0.2, 48, 48]} />
            </mesh>
          </Float>
          <Float speed={speed * 0.8} rotationIntensity={0.2} floatIntensity={1}>
            <mesh position={[0.88, -0.9, 0.5]} material={m.pearl}>
              <sphereGeometry args={[0.07, 32, 32]} />
            </mesh>
          </Float>
        </>
      )}

      <ContactShadows position={[0, -1.45, 0]} opacity={0.3} scale={5} blur={2.6} far={2.6} resolution={mobile ? 256 : 512} color="#6f655c" frames={reduced ? 1 : Infinity} />
    </CanvasShell>
  )
}

/* ---------- Cena do convite: dente atravessando um anel ---------- */

/** Arcada em porcelana: gira devagar de um lado a outro e acompanha o cursor de leve. */
function ArchRig({ geometry, material, reduced, mobile }: { geometry: BufferGeometry; material: MeshPhysicalMaterial; reduced: boolean; mobile: boolean }) {
  const ref = useRef<Group>(null)
  const { invalidate } = useThree()
  useFrame((state, dt) => {
    const g = ref.current
    if (!g) return
    const t = state.clock.elapsedTime
    const px = mobile || reduced ? 0 : state.pointer.x
    const py = mobile || reduced ? 0 : state.pointer.y
    const sway = reduced ? 0 : Math.sin(t * 0.22) * 0.32
    g.rotation.y = MathUtils.damp(g.rotation.y, -0.38 + sway + px * 0.18, 3, dt)
    g.rotation.x = MathUtils.damp(g.rotation.x, 0.5 - py * 0.08, 3, dt)
    if (!reduced) invalidate()
  })
  return (
    <group ref={ref} position={[0, -0.62, 0]} scale={mobile ? 0.95 : 1.22}>
      <mesh geometry={geometry} material={material} />
    </group>
  )
}

export function InviteScene(props: SceneProps) {
  const { reduced, mobile, onReady } = props
  const m = useMaterials()
  const speed = reduced ? 0 : 1
  const geometry = useArchGeometry()
  useEffect(() => {
    if (geometry) onReady?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geometry])

  return (
    <CanvasShell {...props} camera={[0, 0.4, 6.4]}>
      <Float speed={speed * 0.7} rotationIntensity={0.05} floatIntensity={0.25} floatingRange={[-0.04, 0.04]}>
        {geometry && <ArchRig geometry={geometry} material={m.arch} reduced={reduced} mobile={mobile} />}
      </Float>
      <Float speed={speed * 0.6} rotationIntensity={0.3} floatIntensity={0.9}>
        <mesh position={[1.55, 1.0, -0.4]} material={m.pearl}>
          <sphereGeometry args={[0.1, 48, 48]} />
        </mesh>
      </Float>
      <ContactShadows position={[0, -1.1, 0]} opacity={0.28} scale={6} blur={2.8} far={2.4} resolution={256} color="#6f655c" frames={reduced ? 1 : Infinity} />
    </CanvasShell>
  )
}
