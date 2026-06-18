import { MeshGradient } from '@paper-design/shaders-react';

/**
 * Swirling animated mesh-gradient background (blue/indigo) for the landing
 * screen. Background only — no titles. Sits fixed behind the menu content.
 */
export function BackgroundShader() {
  return (
    <div className="shader-bg" style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
      <MeshGradient
        style={{ height: '100vh', width: '100vw' }}
        distortion={0.8}
        swirl={0.1}
        offsetX={0}
        offsetY={0}
        scale={1}
        rotation={0}
        speed={1}
        colors={['hsl(216, 90%, 27%)', 'hsl(243, 68%, 36%)', 'hsl(205, 91%, 64%)', 'hsl(211, 61%, 57%)']}
      />
      {/* Subtle darkening so white text stays readable over the bright swirl. */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient( at 50% 45%, transparent 0%, rgba(5,7,13,0.45) 100%)' }} />
    </div>
  );
}
