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

function initOptionalAmbientVideos(prefersReduced: boolean) {
  // Gracefully show ambient videos only if user drops their Google Flow MP4/WebM into /public/videos/
  const videos = document.querySelectorAll<HTMLVideoElement>('video[data-optional-video]');
  videos.forEach((video) => {
    let loaded = false;
    const onReady = () => {
      loaded = true;
      video.classList.remove('opacity-0');
      video.classList.add('opacity-100');
      if (prefersReduced) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };
    const onError = () => {
      video.remove();
    };
    if (video.readyState >= 2) {
      onReady();
    } else {
      video.addEventListener('canplay', onReady, { once: true });
      video.addEventListener('error', onError, { once: true });
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (!loaded || prefersReduced) return;
        if (entries[0]?.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(video);

    activeCleanups.push(() => {
      io.disconnect();
      video.removeEventListener('canplay', onReady);
      video.removeEventListener('error', onError);
      video.pause();
    });
  });
}

function initCinematicApertureMedia(prefersReduced: boolean) {
  const win = document.querySelector<HTMLElement>('[data-cinematic-window]');
  if (!win) return;

  const canvas = win.querySelector<HTMLCanvasElement>('[data-aperture-canvas]');
  const video = win.querySelector<HTMLVideoElement>('[data-aperture-video]');
  const toggleBtn = win.querySelector<HTMLButtonElement>('[data-aperture-toggle]');
  const statusBadge = win.querySelector<HTMLElement>('[data-aperture-status-badge]');
  const statusText = win.querySelector<HTMLElement>('[data-aperture-status-text]');
  const dropHint = win.querySelector<HTMLElement>('[data-aperture-drop-hint]');

  let userPaused = prefersReduced;
  let inViewport = false;
  let hasRealVideo = false;
  let rafId = 0;
  let time = 0;

  const readPaletteColors = () => {
    const styles = getComputedStyle(document.documentElement);
    return {
      gold: styles.getPropertyValue('--accent-primary').trim() || '#ecc882',
      secondary: styles.getPropertyValue('--accent-secondary').trim() || '#b6a6e8',
      surface: styles.getPropertyValue('--accent-surface').trim() || '#7c1d2e',
    };
  };

  let paletteColors = readPaletteColors();
  const onPaletteChange = () => {
    paletteColors = readPaletteColors();
    if (!hasRealVideo) drawCanvasFrame(0);
  };
  window.addEventListener('portfolio:palette-change', onPaletteChange);
  window.addEventListener('portfolio:theme-change', onPaletteChange);
  activeCleanups.push(() => {
    window.removeEventListener('portfolio:palette-change', onPaletteChange);
    window.removeEventListener('portfolio:theme-change', onPaletteChange);
  });

  // Procedural 60fps Volumetric Depth Preview (replaces seamlessly when MP4 exists)
  const ctx = canvas?.getContext('2d');
  const motes = Array.from({ length: 34 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 41) % 100) / 100,
    r: 1.1 + (i % 4) * 0.75,
    speed: 0.008 + (i % 5) * 0.004,
    phase: i * 0.9,
    alt: i % 3 === 0,
  }));

  const resizeCanvas = () => {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  };

  const drawCanvasFrame = (dt: number) => {
    if (!canvas || !ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    time += dt;

    // Deep midnight base
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#050912');
    bgGrad.addColorStop(0.5, '#0b1222');
    bgGrad.addColorStop(1, '#060a14');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Volumetric drifting atmospheric orbs
    const orbs = [
      {
        cx: w * (0.28 + Math.sin(time * 0.32) * 0.08),
        cy: h * (0.42 + Math.cos(time * 0.26) * 0.09),
        r: Math.max(w, h) * 0.36,
        color: paletteColors.surface,
        alpha: 0.32,
      },
      {
        cx: w * (0.72 + Math.cos(time * 0.28) * 0.09),
        cy: h * (0.56 + Math.sin(time * 0.34) * 0.08),
        r: Math.max(w, h) * 0.32,
        color: paletteColors.secondary,
        alpha: 0.16,
      },
      {
        cx: w * (0.52 + Math.sin(time * 0.21 + 1.4) * 0.11),
        cy: h * (0.34 + Math.cos(time * 0.25) * 0.07),
        r: Math.max(w, h) * 0.28,
        color: paletteColors.gold,
        alpha: 0.14,
      },
    ];

    for (const orb of orbs) {
      ctx.save();
      ctx.globalAlpha = orb.alpha;
      const rg = ctx.createRadialGradient(orb.cx, orb.cy, 0, orb.cx, orb.cy, orb.r);
      rg.addColorStop(0, orb.color);
      rg.addColorStop(1, 'transparent');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // Layered precision optical wave ribbons (3 depth strata)
    for (let layer = 0; layer < 3; layer++) {
      ctx.save();
      ctx.beginPath();
      const baseY = h * (0.34 + layer * 0.17);
      const amp = h * (0.045 + layer * 0.015);
      const freq = 0.0024 + layer * 0.0007;
      const speed = (layer % 2 === 0 ? 1 : -0.8) * (0.45 + layer * 0.18);

      for (let x = 0; x <= w; x += 20) {
        const y =
          baseY +
          Math.sin(x * freq + time * speed + layer * 1.4) * amp +
          Math.cos(x * freq * 0.55 - time * speed * 0.7) * (amp * 0.5);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = layer === 1 ? paletteColors.secondary : paletteColors.gold;
      ctx.globalAlpha = layer === 1 ? 0.34 : 0.28;
      ctx.lineWidth = layer === 0 ? 1.8 : 1.3;
      ctx.stroke();
      ctx.restore();
    }

    // Subtle floating optical dust motes
    for (const m of motes) {
      const mx = ((m.x + time * m.speed * 0.35) % 1) * w;
      const my = (m.y + Math.sin(time * 0.5 + m.phase) * 0.03) * h;
      ctx.save();
      ctx.beginPath();
      ctx.arc(mx, my, m.r, 0, Math.PI * 2);
      ctx.fillStyle = m.alt ? paletteColors.secondary : paletteColors.gold;
      ctx.globalAlpha = 0.25 + (Math.sin(time * 0.9 + m.phase) + 1) * 0.2;
      ctx.fill();
      ctx.restore();
    }
  };

  let lastTs = 0;
  const loop = (ts: number) => {
    if (userPaused || !inViewport || hasRealVideo) {
      rafId = 0;
      return;
    }
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;
    drawCanvasFrame(dt);
    rafId = window.requestAnimationFrame(loop);
  };

  const syncPlayback = () => {
    const shouldPlay = inViewport && !userPaused;
    if (hasRealVideo && video) {
      if (shouldPlay) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      return;
    }

    if (shouldPlay) {
      if (!rafId) {
        lastTs = 0;
        rafId = window.requestAnimationFrame(loop);
      }
    } else if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  resizeCanvas();
  drawCanvasFrame(0);
  const onResize = () => {
    resizeCanvas();
    if (!hasRealVideo) drawCanvasFrame(0);
  };
  window.addEventListener('resize', onResize, { passive: true });
  activeCleanups.push(() => {
    window.removeEventListener('resize', onResize);
    if (rafId) window.cancelAnimationFrame(rafId);
  });

  // Auto-detect real Google Flow MP4 (showcase-reel.mp4 -> hero-ambient.mp4 -> Canvas preview)
  if (video) {
    let triedFallback = false;
    const onVideoReady = () => {
      hasRealVideo = true;
      win.setAttribute('data-mode', 'video');
      video.classList.remove('opacity-0');
      video.classList.add('opacity-100');
      if (canvas) canvas.style.display = 'none';
      if (statusBadge && statusText) {
        statusText.textContent = statusBadge.getAttribute('data-label-video') || 'LIVE VIDEO';
      }
      if (dropHint) dropHint.style.display = 'none';
      syncPlayback();
    };
    const onVideoMissing = () => {
      const fallbackSrc = video.getAttribute('data-fallback-src');
      if (!triedFallback && fallbackSrc) {
        triedFallback = true;
        video.src = fallbackSrc;
        video.load();
        return;
      }
      video.remove();
    };
    video.addEventListener('canplay', onVideoReady, { once: true });
    video.addEventListener('error', onVideoMissing);
    activeCleanups.push(() => {
      video.removeEventListener('canplay', onVideoReady);
      video.removeEventListener('error', onVideoMissing);
      video.pause();
    });
  }

  // Pause when out of viewport to save CPU/battery
  const io = new IntersectionObserver(
    (entries) => {
      inViewport = Boolean(entries[0]?.isIntersecting);
      syncPlayback();
    },
    { threshold: 0.08 }
  );
  io.observe(win);
  activeCleanups.push(() => io.disconnect());

  // Accessible WCAG 2.2.2 Pause/Resume Button
  if (toggleBtn) {
    const pauseIcon = toggleBtn.querySelector<SVGElement>('[data-aperture-icon-pause]');
    const playIcon = toggleBtn.querySelector<SVGElement>('[data-aperture-icon-play]');
    const labelEl = toggleBtn.querySelector<HTMLElement>('[data-aperture-toggle-label]');

    const updateToggleUI = () => {
      win.setAttribute('data-paused', userPaused ? 'true' : 'false');
      toggleBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
      if (pauseIcon && playIcon) {
        pauseIcon.classList.toggle('hidden', userPaused);
        playIcon.classList.toggle('hidden', !userPaused);
      }
      if (labelEl) {
        labelEl.textContent = userPaused
          ? toggleBtn.getAttribute('data-label-resume') || 'Resume'
          : toggleBtn.getAttribute('data-label-pause') || 'Pause';
      }
    };

    updateToggleUI();
    const onToggle = () => {
      userPaused = !userPaused;
      updateToggleUI();
      syncPlayback();
    };
    toggleBtn.addEventListener('click', onToggle);
    activeCleanups.push(() => toggleBtn.removeEventListener('click', onToggle));
  }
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

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchPointer = window.matchMedia('(pointer: coarse)').matches;

  initOptionalAmbientVideos(prefersReduced);
  initCinematicApertureMedia(prefersReduced);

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
    // 2B. CINEMATIC EXPANDING VIDEO APERTURE PARALLAX
    // ------------------------------------------------------------------
    const cinematicStage = document.querySelector<HTMLElement>('[data-cinematic-stage]');
    if (cinematicStage) {
      const apertureWin = cinematicStage.querySelector<HTMLElement>('[data-cinematic-window]');
      const apertureMedia = cinematicStage.querySelector<HTMLElement>('[data-cinematic-media]');
      const centerLayer = cinematicStage.querySelector<HTMLElement>('[data-cinematic-layer="center"]');
      const pill1 = cinematicStage.querySelector<HTMLElement>('[data-cinematic-layer="pill-1"]');
      const pill2 = cinematicStage.querySelector<HTMLElement>('[data-cinematic-layer="pill-2"]');
      const pill3 = cinematicStage.querySelector<HTMLElement>('[data-cinematic-layer="pill-3"]');

      if (apertureWin) {
        gsap.fromTo(
          apertureWin,
          {
            scale: 0.88,
            clipPath: 'inset(7% 8% 7% 8% round 32px)',
          },
          {
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            ease: 'none',
            scrollTrigger: {
              trigger: cinematicStage,
              start: 'top 88%',
              end: 'center center',
              scrub: 0.65,
            },
          }
        );
      }

      if (apertureMedia) {
        gsap.fromTo(
          apertureMedia,
          { yPercent: -10, scale: 1.12 },
          {
            yPercent: 10,
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: cinematicStage,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (centerLayer) {
        gsap.fromTo(
          centerLayer,
          { y: 28 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: cinematicStage,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      const pills = [
        { el: pill1, fromY: 22, toY: -12 },
        { el: pill2, fromY: 36, toY: -20 },
        { el: pill3, fromY: 16, toY: -8 },
      ];
      pills.forEach(({ el, fromY, toY }) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: fromY },
          {
            y: toY,
            ease: 'none',
            scrollTrigger: {
              trigger: cinematicStage,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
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
