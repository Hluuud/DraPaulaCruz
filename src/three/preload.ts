import { detect3D } from '../hooks/useCan3D'

/**
 * Adianta o que o 3D do topo vai precisar: o pacote da cena e o arquivo do dente baixam
 * ao mesmo tempo, já no início da página, sem esperar o React montar o palco.
 */
export function preload3D() {
  if (!detect3D()) return
  void import('./Scenes')
  void import('./toothGeometry').then((m) => m.loadToothGeometry().catch(() => {}))
}
