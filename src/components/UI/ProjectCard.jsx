import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Github, ExternalLink, Folder, ArrowUpRight, X } from 'lucide-react';

export const DesktopProjectCard = ({
  project,
  isActive,
  onActivate,
  onDeactivate,
  onToggle,
}) => {
  const [imgError, setImgError] = useState(false);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle();
    }
  };

  const handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      onDeactivate();
    }
  };

  return (
    <article
      tabIndex={0}
      aria-expanded={isActive}
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onClick={onToggle}
      onFocus={onActivate}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      className={`group relative bg-[#f4efe6] rounded-none overflow-hidden shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] transition-[flex,transform] duration-700 ease-expo border-4 border-slate-900 flex flex-col cursor-pointer hover-target ${
        isActive ? 'md:flex-[3.5]' : 'md:flex-1'
      }`}
    >
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full bg-slate-900 overflow-hidden pointer-events-none">
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={project.title}
            width={900}
            height={600}
            loading="lazy"
            decoding="async"
            className={`w-full h-full object-cover transition-[transform,opacity,filter] duration-1000 ease-expo ${
              isActive ? 'scale-105 opacity-80 grayscale-0' : 'opacity-30 grayscale-[50%]'
            }`}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-900 transition-transform duration-1000 group-hover:scale-110">
            <Folder size={48} className="text-slate-500 opacity-20" aria-hidden="true" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 from-0% via-slate-900/80 via-40% to-transparent to-50% pointer-events-none"></div>
      </div>

      {/* Content Section */}
      <div className="relative z-20 flex flex-col justify-end h-full p-5 lg:p-8 overflow-hidden">
        {/* Title */}
        <div className="mb-2 md:mb-4">
          <h3
            className={`font-bold font-display text-white transition-all duration-700 ease-expo leading-tight ${
              isActive ? 'text-2xl lg:text-4xl xl:text-5xl' : 'text-lg lg:text-2xl xl:text-3xl text-slate-300'
            }`}
          >
            {project.title}
          </h3>
        </div>

        {/* Expanded Content */}
        <div
          aria-hidden={!isActive}
          className={`grid transition-all duration-700 ease-expo ${
            isActive ? 'grid-rows-[1fr] opacity-100 translate-y-0 mt-2' : 'grid-rows-[0fr] opacity-0 translate-y-4 mt-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="flex flex-col gap-4 lg:gap-6">
              <p className="text-[#f4efe6] text-sm lg:text-base leading-relaxed max-w-2xl font-sans">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs font-mono font-bold text-slate-900 bg-[#f4efe6] border border-slate-900 px-2.5 py-1 lg:px-3 lg:py-1.5 rounded-none uppercase"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 lg:gap-4 pt-1">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isActive ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                    className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-2 px-5 py-2.5 lg:px-6 lg:py-3 min-h-[44px] bg-[#4ade80] border-2 border-slate-900 text-slate-900 rounded-none font-bold text-xs lg:text-sm transition-all duration-300 hover:scale-105 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] uppercase"
                  >
                    <div className="absolute inset-0 bg-[#f4efe6] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-expo"></div>
                    <span className="relative z-10 flex items-center gap-1.5 group-hover/btn:text-slate-900">
                      Visit <ExternalLink size={16} aria-hidden="true" />
                    </span>
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isActive ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                    className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-2 px-5 py-2.5 lg:px-6 lg:py-3 min-h-[44px] bg-slate-900 border-2 border-slate-900 text-[#f4efe6] rounded-none font-bold text-xs lg:text-sm transition-all duration-300 hover:scale-105 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] uppercase"
                  >
                    <div className="absolute inset-0 bg-[#f4efe6] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-expo"></div>
                    <span className="relative z-10 flex items-center gap-1.5 group-hover/btn:text-slate-900">
                      Repo <Github size={16} aria-hidden="true" />
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export const MobileProjectCard = ({ project, onSelect }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      aria-label={`View details for ${project.title}`}
      className="group relative aspect-[4/5] w-full bg-slate-900 border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all duration-200 overflow-hidden flex flex-col justify-end text-left"
    >
      {/* Large, clear showcase image */}
      {project.image && !imgError ? (
        <img
          src={project.image}
          alt={project.title}
          width={900}
          height={600}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-90 group-active:scale-105 transition-transform duration-300"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900">
          <Folder size={44} className="text-slate-500 opacity-30" aria-hidden="true" />
        </div>
      )}

      {/* Subtle bottom scrim so photo stays dominant while title stays crisp */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/35 to-transparent pointer-events-none"></div>

      {/* Tap hint corner badge */}
      <span
        aria-hidden="true"
        className="absolute top-2.5 right-2.5 z-10 w-8 h-8 flex items-center justify-center bg-[#4ade80] text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
      >
        <ArrowUpRight size={16} strokeWidth={2.5} />
      </span>

      {/* Title overlay */}
      <div className="relative z-10 p-3 w-full">
        <h3 className="font-display font-black text-white text-sm sm:text-base leading-tight line-clamp-2 uppercase">
          {project.title}
        </h3>
        <span className="inline-block mt-1.5 font-mono text-[11px] font-bold text-[#4ade80] uppercase tracking-wide">
          Tap for details
        </span>
      </div>
    </button>
  );
};

export const ProjectDetailModal = ({ project, onClose }) => {
  const [imgError, setImgError] = useState(false);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    setImgError(false);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;

    document.body.style.overflow = 'hidden';
    window.__lenis?.stop?.();
    closeButtonRef.current?.focus?.();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      window.__lenis?.start?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[80] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md max-h-[88svh] overflow-y-auto bg-[#f4efe6] border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] flex flex-col"
      >
        {/* Close Button — 44×44px touch target */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-3 right-3 z-20 w-11 h-11 flex items-center justify-center bg-[#f97316] text-slate-900 border-4 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] active:translate-x-[1px] active:translate-y-[1px]"
        >
          <X size={20} strokeWidth={3} aria-hidden="true" />
        </button>

        {/* Project Preview Image */}
        <div className="relative aspect-[16/10] w-full bg-slate-900 border-b-4 border-slate-900 shrink-0 overflow-hidden">
          {project.image && !imgError ? (
            <img
              src={project.image}
              alt={project.title}
              width={900}
              height={600}
              decoding="async"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-slate-900">
              <Folder size={48} className="text-slate-500 opacity-30" aria-hidden="true" />
            </div>
          )}
        </div>

        {/* Project Details */}
        <div className="p-5 flex flex-col gap-4">
          <h3
            id="project-modal-title"
            className="font-display font-black text-2xl text-slate-900 uppercase leading-tight"
          >
            {project.title}
          </h3>

          <div className="h-[3px] w-full bg-slate-900"></div>

          <p className="text-slate-800 text-sm leading-relaxed font-sans font-medium">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t, i) => (
              <span
                key={i}
                className="px-2.5 py-1 bg-slate-900 text-[#f4efe6] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_0px_#4ade80]"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] bg-[#4ade80] border-4 border-slate-900 text-slate-900 font-mono font-black text-xs uppercase shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-x-[2px] active:translate-y-[2px]"
              >
                Visit <ExternalLink size={16} aria-hidden="true" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] bg-slate-900 border-4 border-slate-900 text-[#f4efe6] font-mono font-black text-xs uppercase shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-x-[2px] active:translate-y-[2px]"
              >
                Repo <Github size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
