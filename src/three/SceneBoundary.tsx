import { Component, type ReactNode } from 'react'

/** Se o 3D falhar por qualquer motivo, o site segue com a ilustração estática. */
export class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.warn('[3D] cena desativada:', error)
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}
