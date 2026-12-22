import { buildTooth } from './buildTooth'

self.onmessage = (e: MessageEvent<{ resolution: number }>) => {
  const buffers = buildTooth(e.data.resolution)
  ;(self as unknown as Worker).postMessage(buffers, [buffers.positions.buffer, buffers.normals.buffer, buffers.indices.buffer])
}
