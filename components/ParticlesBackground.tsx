'use client';

// Simplified Particles Background - temporarily disabled to fix build
export default function ParticlesBackground({ 
  color = '#22c55e', 
  density = 50 
}: { color?: string; density?: number }) {
  return (
    <div className="absolute inset-0 w-full h-full z-[1] pointer-events-none">
      {/* Particles temporarily disabled - will be re-enabled after fixing API compatibility */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(Math.floor(density || 50 / 5))].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-pulse"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: color,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
