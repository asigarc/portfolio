import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { projectsData } from '../data/projects';
import Reveal from '../components/Reveal';

export default function Projects({ lang }) {
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const [isPaused, setIsPaused] = useState(false);
  const [manualLock, setManualLock] = useState(false);

  const duplicatedProjects = [...projectsData, ...projectsData];

  // Bucle de movimiento continuo fluido
  useEffect(() => {
    let animationFrameId;
    const speed = 0.25; // Velocidad pausada para leer cómodamente la descripción completa

    const animate = () => {
      if (!isPaused && !manualLock && trackRef.current) {
        const halfWidth = trackRef.current.scrollWidth / 2;
        offsetRef.current -= speed;

        if (Math.abs(offsetRef.current) >= halfWidth) {
          offsetRef.current = 0;
        }

        trackRef.current.style.transition = 'none';
        trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, manualLock]);

  // Movimiento manual con las flechas (< y >)
  const handleStep = (direction) => {
    if (!trackRef.current) return;
    setManualLock(true);

    const halfWidth = trackRef.current.scrollWidth / 2;
    const firstCard = trackRef.current.querySelector('article');
    const stepSize = firstCard ? firstCard.offsetWidth + 24 : 314;
    let nextOffset = offsetRef.current + direction * stepSize;

    // Ajuste cíclico infinito para que nunca se quede sin tarjetas
    if (nextOffset > 0) {
      nextOffset -= halfWidth;
    } else if (Math.abs(nextOffset) >= halfWidth) {
      nextOffset += halfWidth;
    }

    offsetRef.current = nextOffset;
    trackRef.current.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
    trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  };

  const handleResume = () => {
    setManualLock(false);
    setIsPaused(false);
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <Reveal>
        <div className="max-w-6xl mx-auto px-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <SectionTitle
              title={lang === 'es' ? 'Proyectos Destacados' : 'Featured Projects'}
            />
            <p className="text-slate-400 -mt-6 text-sm">
              {lang === 'es'
                ? 'Pasa el cursor sobre cualquier tarjeta para pausar o usa las flechas para desplazarte.'
                : 'Hover over any card to pause or use the arrows to browse.'}
            </p>
          </div>

          {/* Controles manuales del carrusel */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleStep(1)}
              aria-label="Anterior"
              className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => handleStep(-1)}
              aria-label="Siguiente"
              className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
            {(isPaused || manualLock) && (
              <button
                onClick={handleResume}
                className="ml-1 px-3 py-2 text-xs font-mono rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all cursor-pointer"
              >
                {lang === 'es' ? 'Reanudar' : 'Resume'}
              </button>
            )}
          </div>
        </div>
      </Reveal>

      {/* Carrusel infinito horizontal */}
      <Reveal delay={150}>
        <div
          className="marquee-mask w-full overflow-hidden py-4"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
        >
          <div
            ref={trackRef}
            className="flex w-max gap-6 px-6 will-change-transform"
          >
            {duplicatedProjects.map((project, index) => (
              <article
                key={`${project.id}-${index}`}
                className="w-[290px] sm:w-[380px] shrink-0 bg-slate-900/80 border border-slate-800/90 hover:border-cyan-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-cyan-500/10 group"
              >
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors leading-snug">
                    {project.title[lang]}
                  </h3>

                  <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                    {project.desc[lang]}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-800/90 text-cyan-300 border border-slate-700/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex items-center gap-4 text-sm font-medium">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                      >
                        <span>GitHub</span>
                        <ExternalLink size={14} />
                      </a>
                    )}
                    {project.gitlab && (
                      <a
                        href={project.gitlab}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-slate-300 hover:text-orange-400 transition-colors"
                      >
                        <span>GitLab</span>
                        <ExternalLink size={14} />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-slate-300 hover:text-emerald-400 transition-colors ml-auto"
                      >
                        <span>Demo</span>
                        <ExternalLink size={14} />
                      </a>
                    )}
                    {!project.github && !project.gitlab && !project.demo && (
                      <span className="text-xs font-mono text-slate-500">
                        {lang === 'es' ? 'Repositorio privado (I+D)' : 'Private repository (R&D)'}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}