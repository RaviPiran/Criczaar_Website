import React from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { PLANS } from '../data/content';
import { cn } from '../utils/format';
import { PitchContourBg, TrophyVector } from './Art.jsx';
import { Heading } from './UI.jsx';

const PLAN_ACCENT = {
  starter: 'from-cyan/60 via-volt/40 to-transparent',
  professional: 'from-gold via-crimson/70 to-gold-soft',
  enterprise: 'from-violet/60 via-sold/40 to-transparent',
};

export default function Pricing({ onPlan }) {
  return (
    <section id="pricing" className="relative flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden bg-navy-900 py-10 sm:py-12" aria-labelledby="pricing-title">
      <div className="mesh-vivid pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />
      <PitchContourBg variant="violet" className="pointer-events-none absolute inset-0 h-full w-full opacity-50" />
      <div className="pointer-events-none absolute right-[6%] top-10 hidden opacity-70 lg:block" aria-hidden="true">
        <TrophyVector size={72} className="bob" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Heading id="pricing-title" eyebrow="Packages" title={<>Pick a plan to <span className="text-spectrum-grad">ask about</span></>}
          sub="Choose a plan below to pre-fill your inquiry." />

        <div className="mt-4 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-sold/45 bg-sold/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-sold shadow-[0_0_24px_-6px_rgba(16,185,129,0.5)]">
            <Sparkles size={14} aria-hidden="true" />
            Launch Offer · 20% Off All Plans
          </span>
        </div>

        <ul className="mt-7 grid items-stretch gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <motion.li key={p.id}
              initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className={cn('relative flex flex-col rounded-3xl p-5 sm:p-6', p.featured ? 'conic-glow bg-gradient-to-b from-gold/20 via-navy-800 to-navy-800 shadow-gold lg:-my-2 lg:py-7' : 'glass')}>
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl" aria-hidden="true">
                <div className={cn('h-1 w-full bg-gradient-to-r', PLAN_ACCENT[p.id] || 'from-gold to-transparent')} />
              </div>
              {p.featured && <span className="absolute -top-3.5 left-6 z-10 rounded-full bg-gradient-to-r from-gold to-gold-soft px-4 py-1 text-xs font-extrabold text-navy-950 shadow-gold">{p.tag}</span>}
              <div className="flex items-center justify-between gap-2">
                <div>
                  {!p.featured && p.tag && <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-cyan-soft">{p.tag}</span>}
                  <h3 className="font-display text-3xl font-black uppercase leading-none">{p.name}</h3>
                </div>
                {p.offer && <span className="shrink-0 rounded-full border border-sold/40 bg-sold/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-sold">{p.offer}</span>}
              </div>
              <p className="mt-1.5 text-xs text-mute sm:text-[13px]">{p.blurb}</p>
              <div className="mt-3.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="font-display text-4xl font-black leading-none tabular-nums text-gold-grad xl:text-[2.65rem]">{p.price}</span>
                {p.originalPrice && <span className="text-xs font-semibold text-mute line-through tabular-nums">{p.originalPrice}</span>}
                <span className="text-xs text-mute">{p.unit}</span>
              </div>

              <ul className="my-4 space-y-1.5 border-t border-white/10 pt-4">
                {p.items.map((it) => (
                  <li key={it.t} className="flex items-start gap-2 text-xs sm:text-[13px]">
                    <Check size={15} className={cn('mt-0.5 shrink-0', p.featured ? 'text-gold' : 'text-sold')} aria-hidden="true" />
                    <span>{it.t}</span>
                  </li>
                ))}
              </ul>

              <button type="button" onClick={() => onPlan(p)} className={cn('btn mt-auto w-full !py-2.5', p.featured ? 'btn-gold' : 'btn-ghost')}>Request This Plan</button>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
