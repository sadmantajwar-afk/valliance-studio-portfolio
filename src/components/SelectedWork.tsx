import React, { useState, lazy, Suspense } from 'react';
import { ArrowUpRight, Terminal, Eye, CheckCircle2 } from 'lucide-react';
import { Project, PROJECTS } from '../data/projects';
import { sound } from '../utils/audio';

const CaseStudyModal = lazy(() =>
  import('./CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);

interface SelectedWorkProps {
  onOpenContact: () => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onOpenContact }) => {
  const [filterMode, setFilterMode] = useState<'all' | 'real' | 'concept'>('all');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    filterMode === 'all'
      ? PROJECTS
      : filterMode === 'real'
      ? PROJECTS.filter((p) => !p.isStudioConcept)
      : PROJECTS.filter((p) => p.isStudioConcept);

  return (
    <section
      id="work"
      className="defer-render relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b transition-colors duration-200"
      style={{
        backgroundColor: 'var(--theme-bg)',
        color: 'var(--theme-text-primary)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto space-y-10">
        {/* Header & Honest Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="space-y-3 max-w-2xl">
            <div
              className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold"
              style={{ color: 'var(--theme-accent-text)' }}
            >
              <Terminal className="w-4 h-4" />
              <span>PORTFOLIO // REAL BUILT PROJECTS &amp; CONCEPT STUDIES</span>
            </div>
            <h2
              className="font-display font-extrabold text-[clamp(2rem,5.5vw,3.75rem)] tracking-tight uppercase leading-[0.95]"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              SHIPPED PLATFORMS.{' '}
              <span
                className="font-serif-italic font-normal text-[1.12em] px-1"
                style={{ color: 'var(--theme-accent-text)' }}
              >
                selected work.
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
              Real production builds (<strong style={{ color: 'var(--theme-text-primary)' }}>thefeaturedmag.com</strong> and <strong style={{ color: 'var(--theme-text-primary)' }}>getatrocity.com</strong>) alongside clearly labeled studio concept prototypes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {[
              { id: 'all', label: `All (${PROJECTS.length})` },
              { id: 'real', label: `Real Built Projects (${PROJECTS.filter((p) => !p.isStudioConcept).length})` },
              { id: 'concept', label: `Concept Projects (${PROJECTS.filter((p) => p.isStudioConcept).length})` },
            ].map((tab) => {
              const isActive = filterMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    sound.playClick(700);
                    setFilterMode(tab.id as typeof filterMode);
                  }}
                  className={`btn-tactile min-h-[42px] px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all border ${
                    isActive ? 'bg-[#E01A40] text-white border-[#E01A40] font-bold' : ''
                  }`}
                  style={{
                    backgroundColor: isActive ? '#E01A40' : 'var(--theme-surface-elevated)',
                    color: isActive ? '#FFFFFF' : 'var(--theme-text-secondary)',
                    borderColor: isActive ? '#E01A40' : 'var(--theme-border)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact 2-Column Case Study Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="interactive-card rounded-2xl border overflow-hidden flex flex-col justify-between transition-all hover:border-[#E01A40]/70 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(224,26,64,0.16)]"
              style={{
                backgroundColor: 'var(--theme-surface-card)',
                borderColor: !project.isStudioConcept ? 'rgba(224, 26, 64, 0.45)' : 'var(--theme-border-card)',
              }}
            >
              <div>
                {/* Screenshot */}
                <div
                  onClick={() => {
                    sound.playChime();
                    setActiveProject(project);
                  }}
                  className="relative aspect-[16/10] overflow-hidden border-b cursor-pointer group"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <img
                    src={project.image}
                    srcSet={
                      project.image400
                        ? `${project.image400} 400w, ${project.image800 || project.image} 800w, ${project.image} 1200w`
                        : undefined
                    }
                    sizes="(max-width: 768px) calc(100vw - 32px), 620px"
                    width={1200}
                    height={750}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    style={{ objectPosition: project.imagePosition || 'center' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider">
                    <span className="px-2.5 py-1 rounded-full bg-black/75 text-white border border-white/15">
                      {project.category}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full font-bold flex items-center gap-1.5 ${
                        project.isStudioConcept
                          ? 'bg-black/80 text-[#CFC8BA] border border-white/20'
                          : 'bg-[#E01A40] text-white'
                      }`}
                    >
                      {!project.isStudioConcept && <CheckCircle2 className="w-3 h-3" />}
                      <span>{project.isStudioConcept ? 'Concept Project' : 'Real Built Project'}</span>
                    </span>
                  </div>
                </div>

                {/* Mini Case Study Content */}
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--theme-text-muted)' }}>
                        {project.client}
                      </span>
                      <h3 className="font-display font-extrabold text-2xl uppercase tracking-tight mt-0.5" style={{ color: 'var(--theme-text-primary)' }}>
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs sm:text-sm">
                    <div className="p-3 rounded-xl border" style={{ backgroundColor: 'var(--theme-surface-elevated)', borderColor: 'var(--theme-border)' }}>
                      <span className="font-mono text-[11px] uppercase font-bold block" style={{ color: 'var(--theme-accent-text)' }}>
                        Problem
                      </span>
                      <p className="mt-0.5 leading-snug" style={{ color: 'var(--theme-text-secondary)' }}>
                        {project.challenge}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl border" style={{ backgroundColor: 'var(--theme-surface-elevated)', borderColor: 'var(--theme-border)' }}>
                      <span className="font-mono text-[11px] uppercase font-bold block" style={{ color: 'var(--theme-accent-text)' }}>
                        Solution
                      </span>
                      <p className="mt-0.5 leading-snug" style={{ color: 'var(--theme-text-secondary)' }}>
                        {project.solution}
                      </p>
                    </div>

                    {project.result && (
                      <div className="p-3 rounded-xl border" style={{ backgroundColor: 'var(--theme-surface-elevated)', borderColor: 'var(--theme-border)' }}>
                        <span className="font-mono text-[11px] uppercase font-bold block" style={{ color: 'var(--theme-accent-text)' }}>
                          Result
                        </span>
                        <p className="mt-0.5 leading-snug font-medium" style={{ color: 'var(--theme-text-primary)' }}>
                          {project.result}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="px-5 sm:px-6 pb-5 pt-3 border-t flex flex-wrap items-center justify-between gap-3" style={{ borderColor: 'var(--theme-border)' }}>
                <button
                  type="button"
                  onClick={() => {
                    sound.playChime();
                    setActiveProject(project);
                  }}
                  className="btn-tactile inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border text-xs font-mono uppercase tracking-wider font-bold hover:border-[#E01A40]"
                  style={{
                    backgroundColor: 'var(--theme-surface-elevated)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-primary)',
                  }}
                >
                  <Eye className="w-3.5 h-3.5" style={{ color: 'var(--theme-accent-text)' }} />
                  <span>View Work</span>
                </button>

                {project.livePreviewUrl && (
                  <a
                    href={project.livePreviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.playClick(800)}
                    className="btn-tactile inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#E01A40]/10"
                    style={{ color: 'var(--theme-accent-text)' }}
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {activeProject && (
        <Suspense fallback={null}>
          <CaseStudyModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
            onOpenContact={() => {
              setActiveProject(null);
              onOpenContact();
            }}
          />
        </Suspense>
      )}
    </section>
  );
};
