import { lazy, Suspense, useEffect, useRef, type ComponentType, type ReactNode } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, domMax, m } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RecentWork } from './components/RecentWork';
import { ServiceFlows } from './components/ServiceFlows';
import { Footer } from './components/Footer';
import { CookieConsent } from './components/CookieConsent';
import { StickyMobileCta } from './components/StickyMobileCta';
import { Reveal } from './components/ui/motion';
import { initMetaPixel, trackMetaEvent } from './utils/metaPixel';
import { initCloudflareAnalytics } from './utils/cloudflareAnalytics';
import { captureUtmParams } from './utils/utm';
import { installTextReveal } from './utils/textReveal';
import { ALL_SERVICES } from './utils/geoPricing';
import { ALL_ROUTES, installLinkInterception, navigate, usePath } from './utils/router';
import './utils/inquiryPreset'; // must register its listener before any page fires a preset

type ContactProps = { onOpenContact: (...args: never[]) => void };

// Non-home pages load on demand so the landing bundle stays small.
const lazySection = <P,>(load: () => Promise<Record<string, unknown>>, name: string) =>
  lazy(() => load().then((mod) => ({ default: mod[name] as ComponentType<P> })));

const ServicesIndex = lazySection<object>(() => import('./components/ServicePage'), 'ServicesIndex');
const ServicePage = lazySection<{ serviceId: string; onOpenContact: () => void }>(
  () => import('./components/ServicePage'),
  'ServicePage'
);
const AiAgentsSection = lazySection<ContactProps>(() => import('./components/AiAgentsSection'), 'AiAgentsSection');
const ProcessSection = lazySection<ContactProps>(() => import('./components/ProcessSection'), 'ProcessSection');
const SelectedWork = lazySection<ContactProps>(() => import('./components/SelectedWork'), 'SelectedWork');
const TestimonialsSection = lazySection<object>(() => import('./components/TestimonialsSection'), 'TestimonialsSection');
const PricingSection = lazySection<ContactProps>(() => import('./components/PricingSection'), 'PricingSection');
const FaqSection = lazySection<object>(() => import('./components/FaqSection'), 'FaqSection');
const AboutSection = lazySection<ContactProps>(() => import('./components/AboutSection'), 'AboutSection');
const ContactSection = lazySection<object>(() => import('./components/ContactSection'), 'ContactSection');

export function App() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Capture Instagram / ad UTM attribution before any routing or redirects
    captureUtmParams();
    const removeLinkInterception = installLinkInterception();
    const removeTextReveal = installTextReveal(mainRef.current);

    // Initialize analytics telemetry safely on mount
    initMetaPixel();
    initCloudflareAnalytics();

    const isMobilePhone =
      typeof window !== 'undefined' &&
      window.innerWidth < 768 &&
      (/Android|iPhone|iPod/i.test(navigator.userAgent) ||
        window.matchMedia('(hover: none) and (pointer: coarse)').matches);

    if (isMobilePhone) {
      (window as unknown as { __lenis: unknown }).__lenis = null;
      return () => {
        removeLinkInterception();
        removeTextReveal();
      };
    }

    let lenisInstance: { destroy: () => void } | null = null;

    Promise.all([
      import('lenis'),
      import('lenis/dist/lenis.css'),
    ]).then(([{ default: Lenis }]) => {
      const lenis = new Lenis({
        autoRaf: true,
        smoothWheel: false,
        syncTouch: false,
        autoResize: true,
        anchors: {
          offset: -60,
        },
        prevent: (node: unknown) => {
          return Boolean(
            node instanceof HTMLElement &&
              (node.closest('.modal-scroll-container') ||
                node.closest('[data-lenis-prevent]'))
          );
        },
      });

      lenisInstance = lenis;
      (window as unknown as { __lenis: unknown }).__lenis = lenis;
    });

    return () => {
      removeLinkInterception();
      removeTextReveal();
      if (lenisInstance) lenisInstance.destroy();
      (window as unknown as { __lenis: unknown }).__lenis = null;
    };
  }, []);

  const path = usePath();

  useEffect(() => {
    const meta = ALL_ROUTES[path] || ALL_ROUTES['/'];
    document.title = meta.title;
  }, [path]);

  const scrollToContact = () => {
    trackMetaEvent('Contact', { content_name: 'Book Call or Contact CTA' });
    if (path === '/contact') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/contact');
    }
  };

  const matchedService = ALL_SERVICES.find((svc) => path === `/services/${svc.slug}`);

  const renderPage = (): ReactNode => {
    if (matchedService) {
      return <ServicePage serviceId={matchedService.id} onOpenContact={scrollToContact} />;
    }

    switch (path) {
      case '/':
        return (
          <>
            <Hero onOpenContact={scrollToContact} />
            <RecentWork />
            <ServiceFlows />
          </>
        );
      case '/services':
        return (
          <>
            <ServicesIndex />
            <AiAgentsSection onOpenContact={scrollToContact} />
            <ProcessSection onOpenContact={scrollToContact} />
          </>
        );
      case '/work':
        return (
          <>
            <SelectedWork onOpenContact={scrollToContact} />
            <TestimonialsSection />
          </>
        );
      case '/pricing':
        return (
          <>
            <PricingSection onOpenContact={scrollToContact} />
            <FaqSection />
          </>
        );
      case '/about':
        return <AboutSection onOpenContact={scrollToContact} />;
      case '/contact':
        return <ContactSection />;
      default:
        return null;
    }
  };

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <div
          className="relative min-h-screen overflow-x-hidden selection:bg-[#E01A40] selection:text-[#FFFFFF] transition-colors duration-200"
          style={{
            backgroundColor: 'var(--theme-bg)',
            color: 'var(--theme-text-primary)',
          }}
        >
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>

          <Navbar onOpenContact={scrollToContact} />

          <main ref={mainRef} id="main-content">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={path}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                // quick exit, unhurried entrance: mode="wait" holds an empty screen for the exit's
                // whole duration, which read as a black frame cut between routes
                exit={{ opacity: 0, y: -12, transition: { duration: 0.16, ease: 'easeIn' } }}
                transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                className={path === '/' ? undefined : 'pt-20 sm:pt-24'}
              >
                <Suspense fallback={<div className="min-h-[70svh]" />}>
                  {path === '/' ? renderPage() : <Reveal>{renderPage()}</Reveal>}
                </Suspense>
              </m.div>
            </AnimatePresence>

            <Footer onOpenContact={scrollToContact} />
          </main>

          <StickyMobileCta
            onBookCall={scrollToContact}
            onOpenContact={scrollToContact}
          />

          <CookieConsent />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
