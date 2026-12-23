import { Environment, Lightformer } from '@react-three/drei'

/* ---------- Estúdio de luz ---------- */

export function Studio() {
  return (
    <>
      <hemisphereLight args={['#ffffff', '#efe6da', 1.05]} />
      <directionalLight position={[3, 5, 4]} intensity={1.3} color="#fffaf2" />
      <directionalLight position={[0, -1, 5]} intensity={0.45} color="#fff6ea" />
      <directionalLight position={[-4, 1.5, -2]} intensity={0.45} color="#efe3d3" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 4, 2]} rotation-x={Math.PI / 2} scale={[8, 4, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.4} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} color="#f3e7d8" />
        <Lightformer form="rect" intensity={1.8} position={[5, 0.5, 0]} rotation-y={-Math.PI / 2} scale={[3, 6, 1]} color="#ffffff" />
        <Lightformer form="circle" intensity={1.2} position={[0, -3, 3]} scale={4} color="#f1e7da" />
        <Lightformer form="ring" intensity={1.2} position={[2, 2, 4]} scale={2} color="#ffffff" />
      </Environment>
    </>
  )
}
