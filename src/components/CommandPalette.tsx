import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Compass,
  SunMoon,
  Copy,
  Globe,
  Palette,
  X,
  ArrowRight,
} from 'lucide-react';
import { profile, type Locale, type PaletteId } from '@/data/profile';
import { ui } from '@/data/i18n';

interface Props {
  locale: Locale;
}

interface CommandItem {
  id: string;
  group: 'sections' | 'actions' | 'palettes';
  label: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export default function CommandPalette({ locale }: Props) {
  const copy = ui[locale];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [currentPalette, setCurrentPalette] = useState<PaletteId>(profile.defaultPalette);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const syncPalette = () => {
      const attr = document.documentElement.getAttribute('data-palette') as PaletteId | null;
      if (attr) setCurrentPalette(attr);
    };
    syncPalette();

    const onPaletteEvent = () => syncPalette();
    window.addEventListener('portfolio:palette-change', onPaletteEvent);

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    window.openCommandPalette = () => setOpen(true);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('portfolio:palette-change', onPaletteEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setLenisPaused?.(true);
      document.body.style.overflow = 'hidden';
      window.setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      window.setLenisPaused?.(false);
      document.body.style.overflow = '';
    }

    return () => {
      window.setLenisPaused?.(false);
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const activeEl = itemRefs.current[activeIndex];
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, open]);

  const navigateSection = (id: string) => {
    setOpen(false);
    const homePrefix = locale === 'es' ? '/' : '/en/';
    const target = document.getElementById(id);
    if (target) {
      window.scrollToSection?.(`#${id}`);
    } else {
      window.location.href = `${homePrefix}#${id}`;
    }
  };

  const applyPalette = (paletteId: PaletteId, label: string) => {
    window.setPortfolioPalette?.(paletteId);
    setCurrentPalette(paletteId);
    window.showToast?.(`WCAG AAA: ${label}`);
    setOpen(false);
  };

  const commands = useMemo<CommandItem[]>(
    () => [
      {
        id: 'nav-projects',
        group: 'sections',
        label: copy.nav.projects,
        keywords: 'projects proyectos work portfolio',
        icon: <Compass className="w-4 h-4" />,
        run: () => navigateSection('projects'),
      },
      {
        id: 'nav-architecture',
        group: 'sections',
        label: copy.nav.architecture,
        keywords: 'architecture arquitectura parallax systems',
        icon: <Compass className="w-4 h-4" />,
        run: () => navigateSection('architecture'),
      },
      {
        id: 'nav-stack',
        group: 'sections',
        label: copy.nav.stack,
        keywords: 'stack skills tech tecnologias',
        icon: <Compass className="w-4 h-4" />,
        run: () => navigateSection('stack'),
      },
      {
        id: 'nav-experience',
        group: 'sections',
        label: copy.nav.experience,
        keywords: 'experience experiencia cv career',
        icon: <Compass className="w-4 h-4" />,
        run: () => navigateSection('experience'),
      },
      {
        id: 'nav-about',
        group: 'sections',
        label: copy.nav.about,
        keywords: 'about sobre mi costa rica',
        icon: <Compass className="w-4 h-4" />,
        run: () => navigateSection('about'),
      },
      {
        id: 'nav-contact',
        group: 'sections',
        label: copy.nav.contact,
        keywords: 'contact contacto email hire',
        icon: <Compass className="w-4 h-4" />,
        run: () => navigateSection('contact'),
      },
      {
        id: 'act-theme',
        group: 'actions',
        label: copy.cmd.toggleTheme,
        keywords: 'theme dark light modo oscuro claro',
        icon: <SunMoon className="w-4 h-4" />,
        run: () => {
          setOpen(false);
          window.togglePortfolioTheme?.();
        },
      },
      {
        id: 'act-copy-email',
        group: 'actions',
        label: copy.cmd.copyEmail,
        keywords: 'copy email correo copiar',
        icon: <Copy className="w-4 h-4" />,
        run: async () => {
          setOpen(false);
          try {
            await navigator.clipboard.writeText(profile.contact.email);
            window.showToast?.(copy.contact.copiedToast);
          } catch {
            window.location.href = `mailto:${profile.contact.email}`;
          }
        },
      },
      {
        id: 'act-lang',
        group: 'actions',
        label: copy.cmd.switchLang,
        keywords: 'language idioma english spanish es en',
        icon: <Globe className="w-4 h-4" />,
        run: () => {
          setOpen(false);
          window.location.href = locale === 'es' ? '/en/' : '/';
        },
      },
      {
        id: 'pal-crimson',
        group: 'palettes',
        label: copy.cmd.paletteCrimson,
        keywords: 'palette crimson midnight red burgundy rojo dorado',
        icon: <Palette className="w-4 h-4" />,
        run: () => applyPalette('crimson-midnight', 'Crimson Midnight'),
      },
      {
        id: 'pal-obsidian',
        group: 'palettes',
        label: copy.cmd.paletteObsidian,
        keywords: 'palette obsidian champagne teal navy azul verdoso dorado',
        icon: <Palette className="w-4 h-4" />,
        run: () => applyPalette('obsidian-champagne', 'Obsidian & Champagne'),
      },
      {
        id: 'pal-volcanic',
        group: 'palettes',
        label: copy.cmd.paletteVolcanic,
        keywords: 'palette volcanic forge orange terracotta naranja negro dorado',
        icon: <Palette className="w-4 h-4" />,
        run: () => applyPalette('volcanic-forge', 'Volcanic Forge'),
      },
    ],
    [locale]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  const groups: Array<{ key: CommandItem['group']; title: string }> = [
    { key: 'sections', title: copy.cmd.sectionsGroup },
    { key: 'actions', title: copy.cmd.actionsGroup },
    { key: 'palettes', title: copy.cmd.palettesGroup },
  ];

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center pt-[12vh] px-4"
      style={{ backgroundColor: 'rgba(4, 7, 14, 0.72)', backdropFilter: 'blur(8px)' }}
      role="dialog"
      aria-modal="true"
      aria-label={copy.cmd.title}
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-strong)',
        }}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleListKeyDown}
      >
        {/* Search Input Row */}
        <div
          className="flex items-center gap-3 px-4 py-3.5 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.cmd.placeholder}
            className="w-full bg-transparent text-sm sm:text-base focus:outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="p-1 rounded-md cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
            aria-label={copy.cmd.closeHint}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command Results (native mouse-wheel scrollable, isolated from Lenis) */}
        <div
          data-lenis-prevent
          className="modal-scroll max-h-[58vh] overflow-y-auto p-2 space-y-3"
        >
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              {copy.cmd.noResults}
            </p>
          ) : (
            groups.map((grp) => {
              const items = filtered.filter((c) => c.group === grp.key);
              if (!items.length) return null;
              return (
                <div key={grp.key} className="space-y-1">
                  <p
                    className="px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider font-semibold"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {grp.title}
                  </p>
                  {items.map((item) => {
                    const globalIdx = filtered.indexOf(item);
                    const isSelected = globalIdx === activeIndex;
                    const isCurrentPalette =
                      (item.id === 'pal-crimson' && currentPalette === 'crimson-midnight') ||
                      (item.id === 'pal-obsidian' && currentPalette === 'obsidian-champagne') ||
                      (item.id === 'pal-volcanic' && currentPalette === 'volcanic-forge');

                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          itemRefs.current[globalIdx] = el;
                        }}
                        type="button"
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        onClick={item.run}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm cursor-pointer transition-colors"
                        style={{
                          backgroundColor: isSelected ? 'var(--bg-elevated)' : 'transparent',
                          color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                        }}
                      >
                        <span className="flex items-center gap-3">
                          <span style={{ color: 'var(--accent-primary)' }}>{item.icon}</span>
                          <span className="font-medium">{item.label}</span>
                        </span>
                        <span className="flex items-center gap-2">
                          {isCurrentPalette && (
                            <span
                              className="font-mono-tech text-[10px] px-2 py-0.5 rounded font-semibold"
                              style={{
                                backgroundColor: 'var(--accent-surface)',
                                color: 'var(--accent-on-surface)',
                              }}
                            >
                              ACTIVE
                            </span>
                          )}
                          {isSelected && (
                            <ArrowRight className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div
          className="px-4 py-2.5 border-t flex items-center justify-between text-[11px] font-mono-tech"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-base)',
            color: 'var(--text-muted)',
          }}
        >
          <span>↑↓ · Enter</span>
          <span>{copy.cmd.closeHint}</span>
        </div>
      </div>
    </div>
  );
}
