import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ArrowUpRight, CheckCircle2, Cpu, Sparkles, ShieldCheck } from 'lucide-react';
import { Project } from '../data/projects';
import { sound } from '../utils/audio';
import { useTheme } from '../utils/theme';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenContact: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose, onOpenContact }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || !project) return;

    const stopScrollEvents = (e: Event) => {
      e.stopPropagation();
    };

    container.addEventListener('wheel', stopScrollEvents, { passive: true, capture: true });
    container.addEventListener('touchmove', stopScrollEvents, { passive: true, capture: true });
    return () => {
      container.removeEventListener('wheel', stopScrollEvents, { capture: true });
      container.removeEventListener('touchmove', stopScrollEvents, { capture: true });
    };
  }, [project]);

  if (!project) return null;

  // portal: page wrappers use transforms/containment, which would trap a fixed overlay
  return createPortal(
    <div
      ref={scrollContainerRef}
      className="fixed inset-0 z-[60] overflow-y-auto overflow-x-hidden backdrop-blur-2xl modal-scroll-container overscroll-contain transition-colors"
      style={{
        backgroundColor: isDark ? 'rgba(0, 0, 0, 0.88)' : 'rgba(8, 9, 11, 0.65)',
        WebkitOverflowScrolling: 'touch',
        touchAction: 'pan-y',
      }}
      data-lenis-prevent
      data-lenis-prevent-wheel
      data-lenis-prevent-touch
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
    >
      {/* Centering wrapper allowing natural, unrestricted vertical scrolling on mobile & desktop */}
      <div
        className="min-h-screen w-full flex justify-center p-2.5 sm:p-6 lg:p-8 py-6 sm:py-16"
        onClick={() => {
          sound.playClick(400);
          onClose();
        }}
      >
        <div
          className="relative w-full max-w-5xl rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-8 lg:p-10 h-fit cursor-default animate-modal-enter border"
          style={{
            backgroundColor: 'var(--theme-surface-card)',
            color: 'var(--theme-text-primary)',
            borderColor: 'var(--theme-border-card)',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-6 border-b" style={{ borderColor: 'var(--theme-border)' }}>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs sm:text-sm px-2.5 py-1 rounded bg-[#E01A40] text-white font-bold">
                {project.isStudioConcept ? 'CONCEPT PROJECT' : 'REAL BUILT PROJECT'}
              </span>
              <span className="font-mono text-xs sm:text-sm uppercase tracking-wider" style={{ color: 'var(--theme-text-muted)' }}>
                {project.category} · {project.year}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {project.livePreviewUrl && (
                <a
                  href={project.livePreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick(600)}
                  className="btn-tactile hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-mono font-bold uppercase tracking-wider border transition-all group/toplink active:scale-[0.97]"
                  style={{
                    backgroundColor: 'var(--theme-surface-elevated)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-primary)',
                  }}
                >
                  <span>LAUNCH LIVE SITE</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F3264B] transition-transform group-hover/toplink:translate-x-0.5 group-hover/toplink:-translate-y-0.5" />
                </a>
              )}
              <button
                onClick={() => {
                  sound.playClick(400);
                  onClose();
                }}
                className="btn-tactile min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border transition-colors active:scale-[0.97]"
                style={{
                  backgroundColor: 'var(--theme-surface-elevated)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text-primary)',
                }}
                aria-label="Close work details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Hero Banner inside modal */}
          <div className="py-6 sm:py-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="font-display text-3xl sm:text-5xl lg:text-[4rem] font-extrabold tracking-tight uppercase break-words" style={{ color: 'var(--theme-text-primary)' }}>
                {project.title}
              </h2>
              {project.livePreviewUrl && (
                <a
                  href={project.livePreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick(600)}
                  className="sm:hidden inline-flex items-center gap-2 px-4 py-2 w-fit rounded-full border text-xs sm:text-sm font-mono font-bold uppercase tracking-wider"
                  style={{
                    backgroundColor: 'var(--theme-surface-elevated)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-primary)',
                  }}
                >
                  <span>LAUNCH LIVE SITE</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F3264B]" />
                </a>
              )}
            </div>
            <p className="font-space text-xl sm:text-[1.7rem] text-[#F3264B] font-medium leading-relaxed">
              {project.tagline}
            </p>
            <p className="text-base sm:text-lg leading-relaxed max-w-3xl font-light" style={{ color: 'var(--theme-text-secondary)' }}>
              {project.overview}
            </p>
          </div>

          {/* Featured Imagery Split */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-6">
            <div className="md:col-span-8 rounded-2xl overflow-hidden border aspect-[16/10]" style={{ borderColor: 'var(--theme-border)' }}>
              <img
                src={project.image}
                srcSet={
                  project.image400
                    ? `${project.image400} 400w, ${project.image800 || project.image640 || project.image} 800w, ${project.image} 1200w`
                    : project.image800
                    ? `${project.image800} 800w, ${project.image} 1200w`
                    : undefined
                }
                sizes="(max-width: 640px) calc(100vw - 32px), 800px"
                width={1200}
                height={750}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                style={{ objectPosition: project.imagePosition || 'center' }}
              />
            </div>
            <div className="md:col-span-4 rounded-2xl overflow-hidden border aspect-[16/10] md:aspect-auto" style={{ borderColor: 'var(--theme-border)' }}>
              <img
                src={project.secondaryImage}
                srcSet={
                  project.secondaryImage400
                    ? `${project.secondaryImage400} 400w, ${project.secondaryImage800 || project.secondaryImage640 || project.secondaryImage} 800w, ${project.secondaryImage} 1200w`
                    : project.secondaryImage800
                    ? `${project.secondaryImage800} 800w, ${project.secondaryImage} 1200w`
                    : undefined
                }
                sizes="(max-width: 640px) calc(100vw - 32px), 400px"
                width={1200}
                height={750}
                alt={`${project.title} Detail`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                style={{ objectPosition: project.secondaryImagePosition || 'center' }}
              />
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div
            className={`grid grid-cols-2 ${project.metrics.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'} gap-4 p-6 rounded-2xl border my-8`}
            style={{
              backgroundColor: 'var(--theme-surface-elevated)',
              borderColor: 'var(--theme-border)',
            }}
          >
            {project.metrics.map((metric, i) => (
              <div key={i} className="space-y-1">
                <span className="font-display text-2xl sm:text-[2rem] font-bold text-[#F3264B]">
                  {metric.value}
                </span>
                <p className="font-mono text-xs sm:text-sm uppercase tracking-wider" style={{ color: 'var(--theme-text-muted)' }}>
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          {/* Problem, Solution & Result */}
          <div
            className={`grid grid-cols-1 ${project.result ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-6 py-6 border-t`}
            style={{ borderColor: 'var(--theme-border)' }}
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider font-bold" style={{ color: 'var(--theme-accent-text)' }}>
                <Cpu className="w-4 h-4" />
                <span>PROBLEM</span>
              </div>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
                {project.challenge}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider font-bold" style={{ color: 'var(--theme-accent-text)' }}>
                <Sparkles className="w-4 h-4" />
                <span>SOLUTION</span>
              </div>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
                {project.solution}
              </p>
            </div>

            {project.result && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider font-bold" style={{ color: 'var(--theme-accent-text)' }}>
                  <ShieldCheck className="w-4 h-4" />
                  <span>RESULT</span>
                </div>
                <p className="text-sm sm:text-base leading-relaxed font-medium" style={{ color: 'var(--theme-text-primary)' }}>
                  {project.result}
                </p>
              </div>
            )}
          </div>

          {/* Key Engineering Features */}
          <div className="py-6 border-t space-y-4" style={{ borderColor: 'var(--theme-border)' }}>
            <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wider" style={{ color: 'var(--theme-text-primary)' }}>
              Core Capabilities &amp; Interactivity
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm" style={{ color: 'var(--theme-text-secondary)' }}>
                  <CheckCircle2 className="w-4 h-4 text-[#F3264B] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div className="py-6 border-t space-y-3" style={{ borderColor: 'var(--theme-border)' }}>
            <h4 className="font-mono text-xs sm:text-sm uppercase tracking-wider" style={{ color: 'var(--theme-text-muted)' }}>
              ENGINEERED WITH
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1 rounded-full border font-mono text-xs sm:text-sm"
                  style={{
                    backgroundColor: 'var(--theme-surface-elevated)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-primary)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Action Footer */}
          <div className="pt-6 border-t flex flex-wrap items-center justify-between gap-4" style={{ borderColor: 'var(--theme-border)' }}>
            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono" style={{ color: 'var(--theme-text-muted)' }}>
              <ShieldCheck className="w-4 h-4 text-[#F3264B]" />
              <span>
                {project.isStudioConcept
                  ? 'CONCEPT PROJECT // STUDIO EXPLORATION'
                  : 'REAL BUILT PROJECT // PRODUCTION SITE'}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              {project.livePreviewUrl && (
                <a
                  href={project.livePreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick(600)}
                  className="btn-tactile inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-mono font-bold uppercase tracking-wider border transition-all group/livebtn active:scale-[0.97] w-full sm:w-auto"
                  style={{
                    backgroundColor: 'var(--theme-surface-elevated)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-primary)',
                  }}
                >
                  <span>LAUNCH LIVE SITE</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F3264B] transition-transform group-hover/livebtn:translate-x-0.5 group-hover/livebtn:-translate-y-0.5" />
                </a>
              )}
              <button
                onClick={() => {
                  sound.playClick(400);
                  onClose();
                }}
                className="btn-tactile min-h-[44px] px-5 py-2.5 rounded-full border text-xs sm:text-sm font-mono uppercase tracking-wider flex items-center justify-center active:scale-[0.97] w-full sm:w-auto"
                style={{
                  backgroundColor: 'var(--theme-surface-elevated)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text-primary)',
                }}
              >
                CLOSE
              </button>
              <button
                onClick={() => {
                  sound.playChime();
                  onClose();
                  onOpenContact();
                }}
                className="btn-tactile inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 bg-[#E01A40] text-white font-mono font-bold text-xs sm:text-sm uppercase tracking-wider rounded-full hover:bg-[#FF2A44] shadow-[0_0_20px_rgba(224,26,64,0.3)] transition-all active:scale-[0.97] w-full sm:w-auto"
              >
                <span>BUILD SIMILAR EXPERIENCE</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  ,
    document.body
  );
};
