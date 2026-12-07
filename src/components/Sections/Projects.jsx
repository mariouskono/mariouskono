import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects, personalInfo } from '../../data/content';
import { Github, ChevronDown, ChevronUp } from 'lucide-react';
import { DesktopProjectCard, MobileProjectCard, ProjectDetailModal } from '../UI/ProjectCard';

gsap.registerPlugin(ScrollTrigger);

const INITIAL_VISIBLE_COUNT = 6;

const Projects = () => {
  const containerRef = useRef(null);
  const githubUrl = personalInfo.socials.find((s) => s.name === 'GitHub')?.url;

  const [showAll, setShowAll] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = showAll ? projects : projects.slice(0, INITIAL_VISIBLE_COUNT);

  // Group active projects into rows of 3 for desktop flex accordion layout
  const chunkedProjects = [];
  for (let i = 0; i < visibleProjects.length; i += 3) {
    chunkedProjects.push(visibleProjects.slice(i, i + 3));
  }

  useGSAP(() => {
    gsap.from('.project-header', {
      scrollTrigger: { trigger: '.project-header', start: 'top 85%' },
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    });

    gsap.from('.project-wrapper', {
      scrollTrigger: { trigger: '.project-container', start: 'top 80%' },
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
    });
  }, { scope: containerRef });

  // Refresh ScrollTrigger accurately once expanded/collapsed DOM commits
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [showAll]);

  const handleToggleCard = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" ref={containerRef} className="relative z-10 py-16 md:py-32 bg-cream-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        {/* Section Header */}
        <div className="project-header flex items-center gap-3 md:gap-4 mb-10 md:mb-16">
          <span className="text-slate-900 font-mono text-base md:text-xl font-bold">03.</span>
          <h2 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-display font-black text-slate-900 tracking-tighter uppercase">
            Projects
          </h2>
          <div className="h-[4px] flex-grow bg-slate-900 ml-4 md:ml-12 max-w-[120px] md:max-w-[300px]"></div>
        </div>

        <div className="project-container flex flex-col gap-4">
          {/* DESKTOP & TABLET LAYOUT (md+ Chunked Flex Accordion — supports hover, tap & keyboard) */}
          <div className="hidden md:flex flex-col gap-4">
            {chunkedProjects.map((row, rowIndex) => (
              <div
                key={`desktop-row-${rowIndex}`}
                className="project-wrapper flex flex-row gap-4 h-[500px]"
              >
                {row.map((project) => (
                  <DesktopProjectCard
                    key={project.id}
                    project={project}
                    isActive={activeId === project.id}
                    onActivate={() => setActiveId(project.id)}
                    onDeactivate={() => setActiveId((prev) => (prev === project.id ? null : prev))}
                    onToggle={() => handleToggleCard(project.id)}
                  />
                ))}
                {row.length < 3 &&
                  Array.from({ length: 3 - row.length }).map((_, i) => (
                    <div
                      key={`spacer-${i}`}
                      className="flex-1 transition-[flex] duration-700 ease-expo"
                    ></div>
                  ))}
              </div>
            ))}
          </div>

          {/* MOBILE LAYOUT (< md) — 2-column image showcase grid, tap opens detail modal */}
          <div className="md:hidden">
            <div className="project-wrapper grid grid-cols-2 gap-3 sm:gap-4">
              {visibleProjects.map((project) => (
                <MobileProjectCard
                  key={`mobile-${project.id}`}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-10 md:mt-20 flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-6">
          {projects.length > INITIAL_VISIBLE_COUNT && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="group relative overflow-hidden inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 min-h-[48px] bg-[#e8e2d7] border-4 border-slate-900 text-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] rounded-none font-mono text-sm font-black uppercase transition-all duration-500 w-full sm:w-auto justify-center hover-target"
            >
              <div className="absolute inset-0 bg-slate-900 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-expo"></div>
              <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors duration-500">
                {showAll ? 'Show Less' : `Show More (${projects.length - INITIAL_VISIBLE_COUNT} more)`}
                {showAll ? <ChevronUp size={18} aria-hidden="true" /> : <ChevronDown size={18} aria-hidden="true" />}
              </span>
            </button>
          )}

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden inline-flex items-center gap-3 px-6 py-3 md:px-8 md:py-4 min-h-[48px] bg-slate-900 border-4 border-slate-900 text-[#f4efe6] shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] rounded-none font-mono text-sm font-black uppercase transition-all duration-500 w-full sm:w-auto justify-center hover-target"
          >
            <div className="absolute inset-0 bg-[#e8e2d7] translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-expo"></div>
            <span className="relative z-10 flex items-center gap-2 group-hover:text-slate-900 transition-colors duration-500">
              <Github size={18} aria-hidden="true" />
              GitHub Archive
            </span>
          </a>
        </div>
      </div>

      {/* Mobile Project Detail Window */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
