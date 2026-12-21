import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BadgeCheck, Check, Copy } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CERTIFICATIONS_LIST, type CertificationIssuer } from '../data/certifications';
import { useTranslation } from '../i18n/useTranslation';

function IssuerBadge({ issuer }: { issuer: CertificationIssuer }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-zinc-100/80 transition-colors duration-200 group-hover:border-black/[0.14] dark:border-white/[0.08] dark:bg-white/[0.04] dark:group-hover:border-white/[0.15]"
    >
      <span className="inline-flex items-center justify-center opacity-75 grayscale transition-all duration-200 group-hover:opacity-100 group-hover:grayscale-0">
        {issuer === 'HackerRank' ? (
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none">
            <path
              d="M12 1.25c1.1 0 8.55 4.28 9.15 5.31.6 1.03.6 9.85 0 10.88C20.55 18.47 13.1 22.75 12 22.75s-8.55-4.28-9.15-5.31c-.6-1.03-.6-9.85 0-10.88C3.45 5.53 10.9 1.25 12 1.25z"
              className="fill-[#00B84D] dark:fill-[#00EA64]"
            />
            <path
              d="M8.5 7.25h2v3.8h3v-3.8h2v9.5h-2v-3.85h-3v3.85h-2v-9.5z"
              className="fill-white dark:fill-[#09090B]"
            />
          </svg>
        ) : issuer === 'Google' ? (
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none">
            <path
              d="M4 17.5a8 8 0 1 1 16 0H4z"
              className="fill-[#2563EB]/15 stroke-[#2563EB] dark:fill-[#38BDF8]/15 dark:stroke-[#38BDF8]"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M8.5 13.8l2.2 2.1 4.8-4.8"
              className="stroke-[#2563EB] dark:stroke-[#38BDF8]"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3 19.5h18"
              className="stroke-zinc-600 dark:stroke-zinc-400"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        )}
      </span>
    </div>
  );
}

export function Certifications() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (credentialId: string) => {
    try {
      await navigator.clipboard.writeText(credentialId);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = credentialId;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopiedId(credentialId);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopiedId((current) => (current === credentialId ? null : current));
    }, 2000);
  };

  return (
    <section
      id="certifications"
      aria-label={t.nav.certifications}
      className="mb-24 scroll-mt-24 lg:mb-32"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-6 flex items-center justify-between bg-[#FAFAFA]/80 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:sr-only dark:bg-[#09090B]/80">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-950 dark:text-[#FAFAFA]">
          {t.nav.certifications}
        </h2>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] tabular-nums text-zinc-500 dark:text-[#8E8E93]">
          <BadgeCheck
            className="h-3 w-3 text-emerald-600 dark:text-emerald-400"
            aria-hidden="true"
          />
          <span>
            {CERTIFICATIONS_LIST.length} {t.certifications.verifiedCountLabel}
          </span>
        </span>
      </div>

      {/* Subtle desktop count header */}
      <div className="mb-5 hidden items-center justify-between lg:flex">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500 dark:text-[#6E6E73]">
          {t.certifications.heading}
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-black/[0.02] px-2.5 py-0.5 font-mono text-[11px] tabular-nums text-zinc-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#8E8E93]">
          <BadgeCheck
            className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
            aria-hidden="true"
          />
          <span>
            {CERTIFICATIONS_LIST.length} {t.certifications.verifiedCountLabel}
          </span>
        </span>
      </div>

      <div className="group/list space-y-2">
        {CERTIFICATIONS_LIST.map((cert, idx) => {
          const isCopied = copiedId === cert.credentialId;
          return (
            <motion.article
              key={cert.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.36,
                delay: prefersReducedMotion ? 0 : Math.min(idx * 0.04, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative -mx-4 flex items-start gap-4 rounded-xl px-4 py-4 transition-all duration-200 hover:bg-black/[0.025] hover:shadow-[inset_0_1px_0_0_rgba(0,0,0,0.04)] lg:group-hover/list:opacity-50 lg:hover:!opacity-100 dark:hover:bg-white/[0.03] dark:hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
            >
              <IssuerBadge issuer={cert.issuer} />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <h3 className="text-[15px] font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-[#7C3AED] dark:text-[#FAFAFA] dark:group-hover:text-[#A78BFA]">
                    {cert.title}
                  </h3>
                  <span className="font-mono text-[11px] tabular-nums text-zinc-500 dark:text-[#6E6E73]">
                    {cert.issueDate}
                  </span>
                </div>

                <p className="mt-0.5 font-mono text-[11px] text-zinc-500 dark:text-[#8E8E93]">
                  {cert.issuer}
                </p>

                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                  {t.certifications.descriptions[cert.id]}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-zinc-400 dark:text-[#6E6E73]">
                  {cert.skills.map((skill, skillIdx) => (
                    <span key={skill} className="inline-flex items-center gap-2">
                      <span>{skill}</span>
                      {skillIdx < cert.skills.length - 1 && (
                        <span aria-hidden="true" className="opacity-50">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                {/* ID copy + Verify link */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      title={cert.credentialId}
                      className="max-w-[180px] truncate font-mono text-[11px] tabular-nums text-zinc-500 dark:text-[#8E8E93]"
                    >
                      ID: {cert.credentialId}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(cert.credentialId)}
                      aria-label={`${t.certifications.copyAriaPrefix} ${cert.title}`}
                      className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[11px] transition-colors duration-150 ${
                        isCopied
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-zinc-500 hover:bg-black/[0.04] hover:text-[#7C3AED] dark:text-[#8E8E93] dark:hover:bg-white/[0.06] dark:hover:text-[#8B5CF6]'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3" aria-hidden="true" />
                          <span>{t.certifications.copiedLabel}</span>
                        </>
                      ) : (
                        <Copy className="h-3 w-3" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.certifications.verifyAriaPrefix} ${cert.title}`}
                    className="group/verify inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#7C3AED] transition-colors duration-150 hover:text-[#6D28D9] dark:text-[#8B5CF6] dark:hover:text-[#A78BFA] whitespace-nowrap"
                  >
                    <BadgeCheck
                      className="h-3.5 w-3.5 shrink-0 text-emerald-600/90 dark:text-emerald-400/90"
                      aria-hidden="true"
                    />
                    <span>{t.certifications.verifyLabel}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover/verify:-translate-y-0.5 group-hover/verify:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
