import React, { useEffect, useState } from 'react';

export default function AmbientBackground() {
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-slate-950">
      {/* 1. Matriz de puntos sutil en toda la pantalla */}
      <div className="absolute inset-0 bg-dot-matrix opacity-70" />

      {/* 2. Foco de luz cian que sigue el cursor */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(34, 211, 238, 0.08), transparent 45%)`,
        }}
      />

      {/* 3. Orbes de luz ambiental flotando lentamente */}
      <div className="animate-float-slow absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-cyan-500/12 blur-[120px]" />
      <div className="animate-float-reverse absolute top-1/3 -right-32 w-[520px] h-[520px] rounded-full bg-blue-600/12 blur-[130px]" />
      <div className="animate-float-slow absolute -bottom-32 left-1/3 w-[450px] h-[450px] rounded-full bg-indigo-500/10 blur-[120px]" />

      {/* 4. Viñeta suave en los bordes para centrar la atención en el contenido */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.65)_100%)]" />
    </div>
  );
}