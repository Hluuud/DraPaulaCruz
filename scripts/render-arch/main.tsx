/**
 * Desenha as arcadas do scan (assets/scan/scene.gltf), uma por canvas, para virarem imagens. Ver render.mjs.
 *
 * Scan: "Oclusão normal", de Ricardo Armini Caldas, CC BY-NC-SA 4.0
 * https://sketchfab.com/3d-models/oclusao-normal-516ccbc7ea1840f7bc89dd63ec263654
 */
import { Canvas, useLoader } from '@react-three/fiber'
import { Suspense, useMemo } from 'react'
import { createRoot } from 'react-dom/client'
import { Box3, BufferAttribute, Color, DoubleSide, Mesh, MeshPhysicalMaterial, NeutralToneMapping, Plane, Vector3 } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { Studio } from '../../src/three/Studio'

/** Ângulo de vista (radianos): 0 é a orientação original do arquivo. */
const YAW = -Math.PI / 2 + 0.34
const PITCH = 0.08

/** Altura da mordida e até onde vai a gengiva acima e abaixo dela (unidades do scan). */
const BITE = 10
const CROWN = 7
const CUT = 15

const TOOTH = new Color('#f9f6f0')
const GUM = new Color('#d9b9ae')

/** Malhas do scan que formam cada arcada. */
const PARTS = { upper: ['Object_5', 'Object_6', 'Object_7'], lower: ['Object_2', 'Object_3', 'Object_4'] }

const material = new MeshPhysicalMaterial({
  vertexColors: true,
  roughness: 0.34,
  clearcoat: 0.5,
  clearcoatRoughness: 0.3,
  envMapIntensity: 0.9,
  side: DoubleSide,
})

function Arch({ part }: { part: keyof typeof PARTS }) {
  const { scene } = useLoader(GLTFLoader, '/assets/scan/scene.gltf')
  const { model, scale, offset } = useMemo(() => {
    const model = scene.clone(true)
    model.updateMatrixWorld(true)
    // Mesma caixa (boca inteira) para as duas: as imagens ficam alinhadas.
    const box = new Box3().setFromObject(model)
    const size = box.getSize(new Vector3())
    const scale = 3 / Math.max(size.x, size.z)
    const offset = box.getCenter(new Vector3()).multiplyScalar(-scale)
    model.traverse((o) => {
      if (!(o instanceof Mesh)) return
      // O scan vem com marcações didáticas coloridas: troca por cor de dente e de gengiva, pela altura.
      o.geometry = o.geometry.clone()
      const position = o.geometry.getAttribute('position')
      const color = new Float32Array(position.count * 3)
      const p = new Vector3()
      const c = new Color()
      for (let i = 0; i < position.count; i++) {
        p.fromBufferAttribute(position, i).applyMatrix4(o.matrixWorld)
        const t = Math.min(Math.max((Math.abs(p.y - BITE) - CROWN) / 3, 0), 1)
        c.copy(TOOTH).lerp(GUM, t * t * (3 - 2 * t)).toArray(color, i * 3)
      }
      o.geometry.setAttribute('color', new BufferAttribute(color, 3))
      const y = (value: number) => (value - box.getCenter(p).y) * scale
      o.material = material.clone()
      o.material.clippingPlanes = [new Plane(new Vector3(0, 1, 0), -y(BITE - CUT)), new Plane(new Vector3(0, -1, 0), y(BITE + CUT))]
      o.visible = PARTS[part].includes(o.name) || PARTS[part].includes(o.parent?.name ?? '')
    })
    return { model, scale, offset }
  }, [scene, part])

  return (
    <group rotation={[PITCH, YAW, 0]}>
      <primitive object={model} scale={scale} position={offset} />
    </group>
  )
}

createRoot(document.getElementById('root')!).render(
  (['upper', 'lower'] as const).map((part) => (
    <div key={part} style={{ width: 1200, height: 900 }}>
      <Canvas
        dpr={1}
        camera={{ position: [0, 0, 4.6], fov: 30 }}
        gl={{ localClippingEnabled: true, antialias: true, alpha: true, preserveDrawingBuffer: true, toneMapping: NeutralToneMapping }}
      >
        <Studio />
        <Suspense fallback={null}>
          <Arch part={part} />
        </Suspense>
      </Canvas>
    </div>
  )),
)
