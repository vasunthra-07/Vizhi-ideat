import { Suspense, lazy } from 'react';

const HeroOrbitalCanvas = lazy(() =>
  import('./HeroOrbitalCanvas').then((mod) => ({ default: mod.HeroOrbitalCanvas })),
);

interface TelemetryAnchor {
  id: string;
  label: string;
  metric: string;
  href: string;
  positionClass: string;
  accent: 'amber' | 'violet';
}

const TELEMETRY_ANCHORS: TelemetryAnchor[] = [
  {
    id: 'vault',
    label: 'Knowledge Vault',
    metric: '949 Procedures · TwinBench',
    href: '#layers',
    positionClass: 'top-[22%] left-[2%] sm:left-[4%]',
    accent: 'amber',
  },
  {
    id: 'graph',
    label: 'Dependency Graph',
    metric: '6 Edge Types · Cycle Checked',
    href: '#dependency-graph',
    positionClass: 'bottom-[26%] left-[0%] sm:left-[2%]',
    accent: 'violet',
  },
  {
    id: 'authz',
    label: 'Successor Authz',
    metric: '7-Gate Fail-Closed',
    href: '#authorization',
    positionClass: 'top-[28%] right-[2%] sm:right-[4%]',
    accent: 'amber',
  },
];

/**
 * Hero centerpiece combining a genuine Three.js / React Three Fiber orbital
 * lighting stage with an honest reference-image fallback for the faceless
 * metallic human bust while GLB/GLTF models are absent from `assets/models/`.
 */
export function HeroCenterpiece() {
  // Inspected workspace `assets/models/` — currently empty (no .glb/.gltf supplied).
  const hasGltfHumanModel = false;

  return (
    <div className="relative mx-auto flex h-[430px] sm:h-[540px] lg:h-[640px] w-full max-w-[660px] items-center justify-center select-none">
      {/* Subtle dual-tone backdrop aura matching reference lighting */}
      <div
        className="pointer-events-none absolute inset-4 rounded-full opacity-90 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 48% 42%, rgba(255,145,56,0.28) 0%, rgba(120,100,232,0.18) 46%, rgba(24,23,27,0) 74%)',
        }}
        aria-hidden="true"
      />

      {/* Genuine Three.js / React Three Fiber 3D orbital stage */}
      <Suspense fallback={null}>
        <HeroOrbitalCanvas />
      </Suspense>

      {/* Reference-image metallic human fallback (never claimed as interactive 3D mesh) */}
      {!hasGltfHumanModel && (
        <div
          className="relative z-0 h-full w-full max-w-[540px] overflow-hidden"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 39% 56% at 50% 47%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.72) 60%, rgba(0,0,0,0) 80%)',
            maskImage:
              'radial-gradient(ellipse 39% 56% at 50% 47%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.72) 60%, rgba(0,0,0,0) 80%)',
          }}
        >
          <img
            src="/assets/vizhi-human-fallback.png"
            alt="Faceless metallic human digital twin silhouette illuminated with amber and violet rim lighting (temporary reference fallback pending 3D GLB asset)"
            className="h-full w-full object-cover object-[50%_46%] scale-[1.58] sm:scale-[1.48] brightness-105 contrast-105"
            loading="eager"
          />
        </div>
      )}

      {/* Minimal telemetry anchors around the silhouette (never overlapping the face) */}
      <div className="hidden md:block">
        {TELEMETRY_ANCHORS.map((anchor) => (
          <a
            key={anchor.id}
            href={anchor.href}
            className={`group absolute z-20 ${anchor.positionClass} rounded-md border bg-[#18171B]/82 px-3 py-2 backdrop-blur-sm transition-colors duration-200 ${
              anchor.accent === 'amber'
                ? 'border-[#FF9138]/35 hover:border-[#FF9138]'
                : 'border-[#7864E8]/40 hover:border-[#7864E8]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  anchor.accent === 'amber' ? 'bg-[#FF9138]' : 'bg-[#7864E8]'
                }`}
              />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4F1EB] group-hover:text-[#FF9138]">
                {anchor.label}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-[10px] text-[#A6A3AB]">{anchor.metric}</p>
          </a>
        ))}
      </div>

      {/* Honest technical disclosure for missing GLB/GLTF asset */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#F4F1EB]/12 bg-[#18171B]/85 px-3 py-1">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#A6A3AB]">
          REFERENCE VISUAL FALLBACK · GLB PENDING IN <span className="text-[#FF9138]">assets/models/</span> · R3F STAGE ACTIVE
        </span>
      </div>
    </div>
  );
}
