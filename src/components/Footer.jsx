import React from 'react';
import { ArrowUp } from 'lucide-react';
import { CONTACT, NAV } from '../data/content';
import { SocialIcon } from './Art.jsx';

export default function Footer({ onNav, onDemo }) {
  const go = (id) => (e) => { e.preventDefault(); onNav(id); };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-950" aria-label="Footer">
      {/* Subtle stadium horizon accent */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-28 w-96 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="glass flex flex-col items-center justify-between gap-5 rounded-2xl px-5 py-4 lg:flex-row">
          {/* Vector Brand Lockup + Micro Tagline */}
          <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-4">
            <a href="#home" onClick={go('home')} aria-label="CRICZAAR home" className="shrink-0">
              <img src="/logo-sm.png" alt="CRICZAAR" width="256" height="214" loading="lazy" className="h-11 w-auto" />
            </a>
            <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
            <p className="text-xs text-mute">Live cricket auctions, simplified.</p>
          </div>

          {/* Compact Pill Navigation */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-1">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={go(n.id)}
                className="rounded-full px-3 py-1 text-xs font-semibold text-mute transition-colors hover:bg-white/10 hover:text-white"
              >
                {n.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onDemo}
              className="ml-1 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1 text-xs font-bold text-gold-soft transition-colors hover:bg-gold hover:text-navy-950"
            >
              Demo
            </button>
          </nav>

          {/* Socials + Back to Top */}
          <div className="flex items-center gap-2">
            {CONTACT.socials.map((s) => (
              <a
                key={s.name}
                href={s.url || '#contact'}
                onClick={s.url ? undefined : go('contact')}
                aria-label={s.url ? s.name : `${s.name} (not added yet)`}
                target={s.url ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/5 text-mute transition-colors hover:border-gold/60 hover:text-gold"
              >
                <SocialIcon name={s.name} size={14} />
              </a>
            ))}
            <button
              type="button"
              onClick={() => onNav('home')}
              aria-label="Back to top"
              className="ml-1 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all hover:-translate-y-0.5 hover:border-cyan/60 hover:text-cyan-soft"
            >
              <ArrowUp size={14} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Micro Copyright Row */}
        <div className="mt-4 flex flex-col items-center justify-between gap-1 text-[11px] text-mute/80 sm:flex-row">
          <p>© {new Date().getFullYear()} CRICZAAR. All rights reserved.</p>
          <p>Sample auction data is fictional.</p>
        </div>
      </div>
    </footer>
  );
}
