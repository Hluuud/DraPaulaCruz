/** Ilustração estática do dente: aparece enquanto o 3D carrega e substitui o WebGL quando ele não está disponível. */
export function ToothFallback({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 250" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="tf-body" cx="38%" cy="28%" r="80%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#f3eee6" />
          <stop offset="1" stopColor="#d8c9b8" />
        </radialGradient>
        <radialGradient id="tf-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#8b8177" stopOpacity="0.35" />
          <stop offset="1" stopColor="#8b8177" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="236" rx="62" ry="9" fill="url(#tf-shadow)" />
      <path
        fill="url(#tf-body)"
        d="M40,70 C38,40 58,22 78,28 C88,31 92,38 100,38 C108,38 112,31 122,28 C142,22 162,40 160,70 C158,95 150,108 146,120 C142,140 140,165 134,195 C130,215 116,220 112,200 C108,180 106,160 100,150 C94,160 92,180 88,200 C84,220 70,215 66,195 C60,165 58,140 54,120 C50,108 42,95 40,70 Z"
      />
      <ellipse cx="74" cy="52" rx="16" ry="9" fill="#ffffff" opacity="0.8" transform="rotate(-18 74 52)" />
    </svg>
  )
}
