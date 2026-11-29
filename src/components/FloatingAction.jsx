import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck2, MessageCircle, X } from 'lucide-react';
import { CONTACT } from '../data/content';
import { SocialIcon } from './Art.jsx';

export default function FloatingAction({ onDemo, onContact }) {
  const [open, setOpen] = useState(false);
  const whatsapp = CONTACT.socials.find((s) => s.name === 'WhatsApp');
  const hasWa = Boolean(whatsapp?.url);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.2 }}
            className="glass flex flex-col gap-1.5 rounded-2xl p-2 shadow-2xl"
            role="menu"
            aria-label="Quick actions"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => { setOpen(false); onDemo(); }}
              className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-left text-xs font-bold text-white transition-colors hover:bg-gold/20 hover:text-gold-soft"
            >
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-gold/20 text-gold">
                <CalendarCheck2 size={15} aria-hidden="true" />
              </span>
              Request a Demo
            </button>

            {hasWa ? (
              <a
                href={whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-left text-xs font-bold text-white transition-colors hover:bg-sold/20 hover:text-sold"
              >
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-sold/20 text-sold">
                  <SocialIcon name="WhatsApp" size={15} />
                </span>
                Chat on WhatsApp
              </a>
            ) : (
              <button
                type="button"
                role="menuitem"
                onClick={() => { setOpen(false); onContact(); }}
                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-left text-xs font-bold text-white/80 transition-colors hover:bg-sold/15 hover:text-sold"
              >
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-sold/15 text-sold">
                  <SocialIcon name="WhatsApp" size={15} />
                </span>
                <span>WhatsApp <span className="font-normal text-mute">(Add link)</span></span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close quick actions' : 'Quick actions: Request a demo or WhatsApp'}
        className="group relative grid h-12 w-12 place-items-center rounded-full border border-gold/50 bg-navy-900/90 text-gold shadow-[0_10px_30px_-6px_rgba(245,166,35,0.45)] backdrop-blur-xl transition-transform duration-200 hover:-translate-y-0.5 hover:border-gold sm:h-13 sm:w-13"
      >
        {!open && (
          <span className="live-dot absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-sold ring-2 ring-navy-950" aria-hidden="true" />
        )}
        {open ? <X size={20} aria-hidden="true" /> : <MessageCircle size={20} aria-hidden="true" />}
      </button>
    </div>
  );
}
