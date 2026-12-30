"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Copy, Check, Mail, Phone, ExternalLink, Printer } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";

interface ContactDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function ContactDrawer({ open, onClose }: ContactDrawerProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // noop
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Contact Amr Shaker"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-ink/45 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="flex h-full w-full max-w-md flex-col justify-between border-l border-ink/20 bg-canvas p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-start justify-between border-b border-ink/15 pb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermilion">
                    Direct Contact · Verified
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-ink">
                    {CONTACT_INFO.nameEn}
                  </h2>
                  <p dir="rtl" className="font-arabic text-sm text-graphite">
                    {CONTACT_INFO.nameAr} — Brand Systems &amp; Print Design
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close contact drawer"
                  className="flex h-8 w-8 items-center justify-center border border-ink/20 bg-proof text-ink transition hover:border-vermilion hover:text-vermilion"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-3">
                {/* Email */}
                <div className="border border-ink/20 bg-proof p-4 shadow-proof">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-graphite">
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </span>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      dir="ltr"
                      className="truncate font-mono text-sm font-medium text-ink hover:text-cobalt"
                    >
                      {CONTACT_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex shrink-0 items-center gap-1 border border-ink/20 bg-paper px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ink transition hover:border-cobalt hover:text-cobalt"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-cobalt" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Phone / WhatsApp */}
                <div className="border border-ink/20 bg-proof p-4 shadow-proof">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-graphite">
                    <Phone className="h-3.5 w-3.5" />
                    Phone / WhatsApp
                  </span>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span dir="ltr" className="font-mono text-sm font-medium text-ink">
                      {CONTACT_INFO.phone}
                    </span>
                    <a
                      href={CONTACT_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border border-ink/20 bg-paper px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ink transition hover:border-cobalt hover:text-cobalt"
                    >
                      WhatsApp
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                {/* LinkedIn */}
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-ink/20 bg-proof p-4 shadow-proof transition hover:border-cobalt"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-graphite">
                      LinkedIn
                    </span>
                    <p dir="ltr" className="mt-0.5 font-mono text-xs text-ink">
                      linkedin.com/in/amrsh842
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-graphite" />
                </a>

                {/* Ronaq Venture */}
                <a
                  href={CONTACT_INFO.ronaqUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-ink/20 bg-proof p-4 shadow-proof transition hover:border-cobalt"
                >
                  <div>
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-graphite">
                      <Printer className="h-3.5 w-3.5" />
                      Print &amp; Stickers Venture
                    </span>
                    <p dir="auto" className="mt-0.5 text-sm font-bold text-ink">
                      Ronaq — رونق للطباعة والاستيكرات
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-graphite" />
                </a>
              </div>
            </div>

            <div className="border-t border-ink/15 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-graphite">
                Available for brand guidelines, corporate profiles, print cards, and Canva template systems.
              </p>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
