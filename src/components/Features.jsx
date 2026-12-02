import React from 'react';
import { motion } from 'framer-motion';
import { FEATURES } from '../data/content';
import { cn } from '../utils/format';
import { PitchContourBg, CricketBall, TrophyVector } from './Art.jsx';
import { Heading } from './UI.jsx';

const SPAN = { lg: 'lg:col-span-7', md: 'lg:col-span-5', sm: 'lg:col-span-4' };
const PALETTE = [
  '245,166,35',  // gold
  '6,182,212',   // cyan
  '139,92,246',  // violet
  '16,185,129',  // emerald
  '59,130,246',  // volt
  '244,63,94',   // crimson
  '245,166,35',  // gold
  '6,182,212',   // cyan
];

/* mini illustrations for the two large cards */
function LiveBars() {
  return (
    <div className="flex h-10 items-end gap-1.5" aria-hidden="true">
      {[40, 65, 50, 85, 60, 95, 70, 100, 80, 55].map((h, i) => (
        <motion.span key={i} className="w-2 rounded-full bg-gradient-to-t from-gold/30 to-gold"
          initial={{ height: `${h * 0.5}%` }} animate={{ height: [`${h * 0.45}%`, `${h}%`, `${h * 0.55}%`] }}
          transition={{ duration: 2.4 + (i % 4) * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.12 }} />
      ))}
    </div>
  );
}
function Ladder() {
  return (
    <ol className="flex items-center gap-2 text-xs font-bold tabular-nums" aria-hidden="true">
      {['2.0', '2.5', '3.0', '3.5'].map((v, i) => (
        <motion.li key={v} className={cn('rounded-lg border px-2.5 py-1', i === 3 ? 'border-volt bg-volt/20 text-white' : 'border-white/10 text-mute')}
          initial={{ opacity: 0.3 }} animate={{ opacity: [0.35, 1, 0.35] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}>{v}</motion.li>
      ))}
      <li className="text-xs font-medium text-mute">pts</li>
    </ol>
  );
}

/* compact vector visuals for the 6 feature cards */
function FeatureVector({ id }) {
  switch (id) {
    case 'live':
      return <LiveBars />;
    case 'bidding':
      return <Ladder />;
    case 'players':
      return (
        <svg className="h-8 w-full" viewBox="0 0 220 32" fill="none" aria-hidden="true">
          <circle cx="14" cy="16" r="11" fill="#8B5CF6" fillOpacity=".28" stroke="#C4B5FD" strokeWidth="1.4" />
          <circle cx="32" cy="16" r="11" fill="#06B6D4" fillOpacity=".28" stroke="#67E8F9" strokeWidth="1.4" />
          <circle cx="50" cy="16" r="11" fill="#F5A623" fillOpacity=".28" stroke="#FFD166" strokeWidth="1.4" />
          <rect x="74" y="6" width="54" height="20" rx="10" fill="#8B5CF6" fillOpacity=".18" stroke="#C4B5FD" strokeOpacity=".45" />
          <text x="101" y="19" textAnchor="middle" fill="#E9D5FF" fontSize="9" fontWeight="700">PDF POOL</text>
        </svg>
      );
    case 'teams':
      return (
        <svg className="h-8 w-full" viewBox="0 0 220 32" fill="none" aria-hidden="true">
          {[['#4D8DFF', 0], ['#F5A623', 28], ['#38D39F', 56], ['#B58CFF', 84]].map(([c, x]) => (
            <path key={x} d={`M${x + 4} 5 L${x + 14} 2 L${x + 24} 5 V16 C${x + 24} 23 ${x + 14} 28 ${x + 14} 28 C${x + 14} 28 ${x + 4} 23 ${x + 4} 16 Z`}
              fill={c} fillOpacity=".24" stroke={c} strokeWidth="1.5" />
          ))}
          <text x="122" y="19" fill="#94A3B8" fontSize="9.5" fontWeight="700">UP TO 10 TEAMS</text>
        </svg>
      );
    case 'register':
      return (
        <svg className="h-8 w-full" viewBox="0 0 220 32" fill="none" aria-hidden="true">
          <rect x="2" y="5" width="116" height="22" rx="11" fill="#3B82F6" fillOpacity=".16" stroke="#60A5FA" strokeOpacity=".45" />
          <circle cx="15" cy="16" r="4" fill="#60A5FA" />
          <rect x="25" y="13.5" width="76" height="5" rx="2.5" fill="#93C5FD" fillOpacity=".45" />
          <rect x="126" y="5" width="70" height="22" rx="11" fill="#10B981" fillOpacity=".2" stroke="#34D399" strokeOpacity=".55" />
          <path d="M137 16 L141 20 L148 12" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="172" y="19" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontWeight="700">APPROVED</text>
        </svg>
      );
    case 'display':
      return (
        <svg className="h-8 w-full" viewBox="0 0 220 32" fill="none" aria-hidden="true">
          <rect x="2" y="3" width="44" height="24" rx="5" fill="#F43F5E" fillOpacity=".16" stroke="#FDA4AF" strokeWidth="1.4" />
          <rect x="9" y="9" width="22" height="5" rx="2" fill="#FDA4AF" fillOpacity=".65" />
          <rect x="9" y="17" width="30" height="4" rx="2" fill="#fff" fillOpacity=".25" />
          <path d="M52 15 H70" stroke="#F5A623" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="76" y="3" width="44" height="24" rx="5" fill="#06B6D4" fillOpacity=".16" stroke="#67E8F9" strokeWidth="1.4" />
          <circle cx="90" cy="15" r="5" fill="#67E8F9" fillOpacity=".5" />
          <rect x="99" y="11" width="15" height="8" rx="2" fill="#67E8F9" fillOpacity=".35" />
        </svg>
      );
    case 'results':
      return (
        <svg className="h-8 w-full" viewBox="0 0 220 32" fill="none" aria-hidden="true">
          <rect x="2" y="14" width="18" height="14" rx="3" fill="#94A3B8" fillOpacity=".28" />
          <rect x="24" y="6" width="18" height="22" rx="3" fill="#F5A623" fillOpacity=".4" stroke="#FFD166" strokeWidth="1.2" />
          <rect x="46" y="18" width="18" height="10" rx="3" fill="#06B6D4" fillOpacity=".3" />
          <rect x="76" y="6" width="84" height="20" rx="10" fill="#F5A623" fillOpacity=".16" stroke="#FFD166" strokeOpacity=".45" />
          <text x="118" y="19" textAnchor="middle" fill="#FFE29A" fontSize="9" fontWeight="700">SQUAD CARDS</text>
        </svg>
      );
    case 'tournament':
      return (
        <svg className="h-8 w-full" viewBox="0 0 220 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" fill="#06B6D4" fillOpacity=".2" stroke="#67E8F9" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="16" cy="16" r="3.5" fill="#F5A623" />
          <path d="M34 10 H72 M34 22 H72" stroke="#67E8F9" strokeOpacity=".45" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M72 10 L82 16 L72 22" stroke="#F5A623" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="90" y="6" width="76" height="20" rx="10" fill="#06B6D4" fillOpacity=".15" stroke="#67E8F9" strokeOpacity=".4" />
          <text x="128" y="19" textAnchor="middle" fill="#A5F3FC" fontSize="9" fontWeight="700">ROUND 1 → 2</text>
        </svg>
      );
    default:
      return null;
  }
}

function Card({ f, i }) {
  const Icon = f.icon;
  const rgb = PALETTE[i % PALETTE.length];
  const onMove = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - b.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - b.top}px`);
  };
  return (
    <motion.li
      onPointerMove={onMove}
      className={cn('group relative overflow-hidden rounded-2xl border border-white/15 bg-navy-900/75 p-4 backdrop-blur-md transition-colors duration-300 hover:border-white/30 sm:p-5', SPAN[f.size])}
      style={{ backgroundImage: `radial-gradient(280px circle at 92% 8%, rgba(${rgb},.16), transparent 65%)` }}
      initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] opacity-85"
        style={{ background: `linear-gradient(90deg, transparent, rgb(${rgb}), transparent)` }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(360px circle at var(--x,50%) var(--y,50%), rgba(${rgb},.24), transparent 65%)` }} aria-hidden="true" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
            style={{ background: `rgba(${rgb},.14)`, borderColor: `rgba(${rgb},.4)`, color: `rgb(${rgb})` }}>
            <Icon size={18} aria-hidden="true" />
          </span>
          <h3 className="font-display text-xl font-extrabold uppercase leading-none sm:text-2xl">{f.title}</h3>
        </div>
        <p className="mt-2.5 text-xs leading-relaxed text-mute sm:text-[13px]">{f.desc}</p>
        <div className="mt-auto pt-3"><FeatureVector id={f.id} /></div>
      </div>
    </motion.li>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden bg-navy-900 py-10 sm:py-12" aria-labelledby="features-title">
      <div className="mesh-vivid pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />
      <PitchContourBg variant="gold" className="pointer-events-none absolute inset-0 h-full w-full opacity-45" />
      <div className="pointer-events-none absolute left-[3%] top-14 hidden opacity-65 xl:block" aria-hidden="true">
        <CricketBall size={56} className="bob drop-shadow-[0_12px_24px_rgba(244,63,94,.4)]" />
      </div>
      <div className="pointer-events-none absolute right-[3%] top-12 hidden opacity-65 xl:block" aria-hidden="true">
        <TrophyVector size={58} className="bob" />
      </div>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan/50 via-gold/60 to-violet/50" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Heading id="features-title" eyebrow="Capabilities" title={<>Built for the <span className="text-gold-grad">auction hall</span></>}
          sub="Everything you need from player registration to the final squad card." />
        <ul className="mt-7 grid gap-3.5 lg:grid-cols-12">
          {FEATURES.map((f, i) => <Card key={f.id} f={f} i={i} />)}
        </ul>
      </div>
    </section>
  );
}
