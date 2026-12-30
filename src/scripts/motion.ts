import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type { PaletteId } from '@/data/profile';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;
let activeCtx: gsap.Context | null = null;
let activeCleanups: Array<() => void> = [];
let toastTimer: number | undefined;

declare global {
  interface Window {
    showToast?: (message: string) => void;
    togglePortfolioTheme?: (originEvent?: MouseEvent) => void;
    setPortfolioPalette?: (palette: PaletteId) => void;
    openCommandPalette?: () => void;
    scrollToSection?: (selector: string) => void;
    setLenisPaused?: (paused: boolean) => void;
  }
}

export function showToast(message: string) {
  const el = document.getElementById('global-toast');
  if (!el) return;
  el.textContent = message;
  el.setAttribute('data-visible', 'true');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.setAttribute('data-visible', 'false');
  }, 2800);
}

export function togglePortfolioTheme(originEvent?: MouseEvent) {
  const root = document.documentElement;
  const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const next = current === 'dark' ? 'light' : 'dark';

  const applyTheme = () => {
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {
      /* ignore storage errors */
    }
    window.dispatchEvent(new CustomEvent('portfolio:theme-change', { detail: { theme: next } }));
  };

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const docWithVT = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> };
  };

  if (!prefersReduced && typeof docWithVT.startViewTransition === 'function') {
    const x = originEvent ? `${originEvent.clientX}px` : '92%';
    const y = originEvent ? `${originEvent.clientY}px` : '2rem';
    root.style.setProperty('--vt-x', x);
    root.style.setProperty('--vt-y', y);
    docWithVT.startViewTransition(applyTheme);
  } else {
    applyTheme();
  }
}

export function setPortfolioPalette(palette: PaletteId) {
  const root = document.documentElement;
  root.setAttribute('data-palette', palette);
  try {
    localStorage.setItem('portfolio-palette', palette);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent('portfolio:palette-change', { detail: { palette } }));
}

export function scrollToSection(selector: string) {
  const target = document.querySelector<HTMLElement>(selector);
  if (!target) return;
  if (activeLenis) {
    activeLenis.scrollTo(target, { offset: -84, duration: 1.05 });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function cleanupMotion() {
  activeCleanups.forEach((fn) => fn());
  activeCleanups = [];

  if (activeCtx) {
    activeCtx.revert();
    activeCtx = null;
  }

  ScrollTrigger.getAll().forEach((st) => st.kill());

  if (activeLenis) {
    activeLenis.destroy();
    activeLenis = null;
  }
}

function initLiveCostaRicaClock() {
  const clockEls = document.querySelectorAll<HTMLElement>('[data-cr-clock]');
  if (!clockEls.length) return;

  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Costa_Rica',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const update = () => {
    const formatted = formatter.format(new Date());
    clockEls.forEach((el) => {
      el.textContent = formatted;
    });
  };

  update();
  const intervalId = window.setInterval(update, 1000);
  activeCleanups.push(() => window.clearInterval(intervalId));
}

function initSurfaceCardGlow() {
  const cards = document.querySelectorAll<HTMLElement>('.surface-card');
  cards.forEach((card) => {
    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    };
    card.addEventListener('mousemove', onMove, { passive: true });
    activeCleanups.push(() => card.removeEventListener('mousemove', onMove));
  });
}

function initCopyEmailButtons() {
  const buttons = document.querySelectorAll<HTMLElement>('[data-copy-email]');
  buttons.forEach((btn) => {
    const onClick = async () => {
      const email = btn.getAttribute('data-copy-email') || '';
      const toastMsg = btn.getAttribute('data-toast-msg') || 'Copied!';
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast(toastMsg);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    };
    btn.addEventListener('click', onClick);
    activeCleanups.push(() => btn.removeEventListener('click', onClick));
  });
}

function initActiveSectionObserver() {
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('[data-nav-section]');
  if (!navLinks.length) return;

  const sectionIds = Array.from(navLinks)
    .map((link) => link.getAttribute('data-nav-section'))
    .filter((id): id is string => Boolean(id));

  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el));

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.id;
        navLinks.forEach((link) => {
          const isCurrent = link.getAttribute('data-nav-section') === activeId;
          link.setAttribute('data-active', isCurrent ? 'true' : 'false');
          if (isCurrent) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    },
    { rootMargin: '-32% 0px -55% 0px', threshold: 0.01 }
  );

  sections.forEach((s) => observer.observe(s));
  activeCleanups.push(() => observer.disconnect());
}

function initOptionalAmbientVideos() {
  // Gracefully show ambient videos only if user drops their Google Flow MP4/WebM into /public/videos/
  const videos = document.querySelectorAll<HTMLVideoElement>('video[data-optional-video]');
  videos.forEach((video) => {
    const onReady = () => {
      video.classList.remove('opacity-0');
      video.classList.add('opacity-100');
    };
    const onError = () => {
      video.remove();
    };
    video.addEventListener('canplay', onReady, { once: true });
    video.addEventListener('error', onError, { once: true });
    activeCleanups.push(() => {
      video.removeEventListener('canplay', onReady);
      video.removeEventListener('error', onError);
    });
  });
}

export function setLenisPaused(paused: boolean) {
  if (!activeLenis) return;
  if (paused) {
    activeLenis.stop();
  } else {
    activeLenis.start();
  }
}

export function initPortfolioMotion() {
  cleanupMotion();

  window.showToast = showToast;
  window.togglePortfolioTheme = togglePortfolioTheme;
  window.setPortfolioPalette = setPortfolioPalette;
  window.scrollToSection = scrollToSection;
  window.setLenisPaused = setLenisPaused;

  initLiveCostaRicaClock();
  initSurfaceCardGlow();
  initCopyEmailButtons();
  initActiveSectionObserver();
  initOptionalAmbientVideos();

  // Anchor clicks use smooth scroll helper
  const anchorLinks = document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
  anchorLinks.forEach((link) => {
    const onClick = (e: MouseEvent) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      e.preventDefault();
      scrollToSection(href);
    };
    link.addEventListener('click', onClick);
    activeCleanups.push(() => link.removeEventListener('click', onClick));
  });

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchPointer = window.matchMedia('(pointer: coarse)').matches;

  // Scroll Progress Rail works cleanly even with reduced motion (pure state indicator)
  const railFill = document.getElementById('scroll-rail-fill');
  if (railFill) {
    const updateRail = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      railFill.style.transform = `scaleX(${progress})`;
    };
    updateRail();
    window.addEventListener('scroll', updateRail, { passive: true });
    activeCleanups.push(() => window.removeEventListener('scroll', updateRail));
  }

  if (prefersReduced) {
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  // Smooth Inertia Scroll via Lenis synced to GSAP ticker
  activeLenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
  });

  activeLenis.on('scroll', ScrollTrigger.update);

  const rafTick = (time: number) => {
    activeLenis?.raf(time * 1000);
  };
  gsap.ticker.add(rafTick);
  gsap.ticker.lagSmoothing(0);
  activeCleanups.push(() => gsap.ticker.remove(rafTick));

  activeCtx = gsap.context(() => {
    // ------------------------------------------------------------------
    // 1. HERO 3-PLANE DEPTH SANDWICH PARALLAX
    // ------------------------------------------------------------------
    const heroSection = document.querySelector<HTMLElement>('[data-hero-section]');
    if (heroSection) {
      const bgLayer = heroSection.querySelector<HTMLElement>('[data-hero-layer="bg"]');
      const midLayer = heroSection.querySelector<HTMLElement>('[data-hero-layer="mid"]');
      const fgLayer = heroSection.querySelector<HTMLElement>('[data-hero-layer="fg"]');

      if (bgLayer) {
        gsap.to(bgLayer, {
          yPercent: 18,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (midLayer) {
        gsap.to(midLayer, {
          yPercent: 10,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (fgLayer) {
        gsap.to(fgLayer, {
          yPercent: -12,
          rotateY: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        // Subtle pointer optical depth on desktop
        if (!isTouchPointer) {
          const xTo = gsap.quickTo(fgLayer, 'x', { duration: 0.65, ease: 'power3.out' });
          const yTo = gsap.quickTo(fgLayer, 'y', { duration: 0.65, ease: 'power3.out' });
          const rotYTo = gsap.quickTo(fgLayer, 'rotationY', { duration: 0.75, ease: 'power3.out' });
          const rotXTo = gsap.quickTo(fgLayer, 'rotationX', { duration: 0.75, ease: 'power3.out' });

          const onHeroMove = (e: MouseEvent) => {
            const rect = heroSection.getBoundingClientRect();
            const normX = (e.clientX - rect.left) / rect.width - 0.5;
            const normY = (e.clientY - rect.top) / rect.height - 0.5;
            xTo(normX * 18);
            yTo(normY * 14);
            rotYTo(normX * 8);
            rotXTo(-normY * 6);
          };

          const onHeroLeave = () => {
            xTo(0);
            yTo(0);
            rotYTo(0);
            rotXTo(0);
          };

          heroSection.addEventListener('mousemove', onHeroMove, { passive: true });
          heroSection.addEventListener('mouseleave', onHeroLeave);
          activeCleanups.push(() => {
            heroSection.removeEventListener('mousemove', onHeroMove);
            heroSection.removeEventListener('mouseleave', onHeroLeave);
          });
        }
      }

      // Hero Entrance Choreography
      gsap.from('[data-hero-stagger]', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.085,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    // ------------------------------------------------------------------
    // 2. OPPOSING KINETIC HORIZONTAL PARALLAX BANDS
    // ------------------------------------------------------------------
    const kineticSection = document.querySelector<HTMLElement>('[data-kinetic-section]');
    if (kineticSection) {
      const leftTrack = kineticSection.querySelector<HTMLElement>('[data-kinetic-band="left"]');
      const rightTrack = kineticSection.querySelector<HTMLElement>('[data-kinetic-band="right"]');

      if (leftTrack) {
        gsap.fromTo(
          leftTrack,
          { xPercent: 2 },
          {
            xPercent: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: kineticSection,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }

      if (rightTrack) {
        gsap.fromTo(
          rightTrack,
          { xPercent: -14 },
          {
            xPercent: 2,
            ease: 'none',
            scrollTrigger: {
              trigger: kineticSection,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }
    }

    // ------------------------------------------------------------------
    // 3. OPTICAL APERTURE MASK PARALLAX ON PROJECT VISUALS
    // ------------------------------------------------------------------
    gsap.utils.toArray<HTMLElement>('[data-aperture-media]').forEach((media) => {
      gsap.fromTo(
        media,
        { yPercent: -9 },
        {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: {
            trigger: media.parentElement || media,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    // ------------------------------------------------------------------
    // 4. EXPLODED 3D ARCHITECTURE STACK PARALLAX
    // ------------------------------------------------------------------
    const archStage = document.querySelector<HTMLElement>('[data-arch-stage]');
    if (archStage) {
      const planes = gsap.utils.toArray<HTMLElement>('[data-arch-plane]');
      planes.forEach((plane, index) => {
        const depthOffset = (index - 1.5) * 26;
        gsap.fromTo(
          plane,
          {
            y: 34 + index * 14,
            rotateX: 9 - index * 1.5,
            scale: 0.96,
            opacity: 0.65,
          },
          {
            y: depthOffset * -0.45,
            rotateX: 0,
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: archStage,
              start: 'top 82%',
              end: 'bottom 45%',
              scrub: 0.75,
            },
          }
        );
      });
    }

    // ------------------------------------------------------------------
    // 5. TIMELINE DEPTH WATERMARKS & COSTA RICA MULTI-RIDGE PARALLAX
    // ------------------------------------------------------------------
    gsap.utils.toArray<HTMLElement>('[data-timeline-watermark]').forEach((mark) => {
      gsap.fromTo(
        mark,
        { y: -28 },
        {
          y: 38,
          ease: 'none',
          scrollTrigger: {
            trigger: mark.parentElement || mark,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    const crStage = document.querySelector<HTMLElement>('[data-cr-stage]');
    if (crStage) {
      gsap.utils.toArray<HTMLElement>('[data-cr-ridge]').forEach((ridge) => {
        const speed = Number(ridge.getAttribute('data-cr-ridge') || '1');
        gsap.fromTo(
          ridge,
          { y: -14 * speed },
          {
            y: 22 * speed,
            ease: 'none',
            scrollTrigger: {
              trigger: crStage,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }

    // ------------------------------------------------------------------
    // 6. PROGRESSIVE SCROLL REVEALS
    // ------------------------------------------------------------------
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      const delay = Number(el.getAttribute('data-reveal-delay') || '0');
      gsap.fromTo(
        el,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 87%',
            once: true,
          },
        }
      );
    });

    // ------------------------------------------------------------------
    // 7. MAGNETIC TACTILE CONTROLS (Desktop only)
    // ------------------------------------------------------------------
    if (!isTouchPointer) {
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
        const xTo = gsap.quickTo(btn, 'x', { duration: 0.45, ease: 'power3.out' });
        const yTo = gsap.quickTo(btn, 'y', { duration: 0.45, ease: 'power3.out' });

        const onMove = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
          xTo(dx);
          yTo(dy);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        btn.addEventListener('mousemove', onMove, { passive: true });
        btn.addEventListener('mouseleave', onLeave);
        activeCleanups.push(() => {
          btn.removeEventListener('mousemove', onMove);
          btn.removeEventListener('mouseleave', onLeave);
        });
      });
    }
  });
}

// Auto-bind to Astro View Transitions lifecycle
document.addEventListener('astro:page-load', initPortfolioMotion);
document.addEventListener('astro:before-swap', cleanupMotion);
