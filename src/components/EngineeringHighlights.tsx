import { motion, useReducedMotion } from 'motion/react';
import { ENGINEERING_HIGHLIGHTS } from '../data/achievements';
import { useTranslation } from '../i18n/useTranslation';

export function EngineeringHighlights() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="highlights"
      className="border-b border-black/[0.08] py-20 sm:py-24 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7C3AED] dark:text-[#8B5CF6]">
              {t.highlights.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-[#FAFAFA]">
              {t.highlights.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#A1A1AA]">
              {t.highlights.subheading}
            </p>
          </motion.div>

          {/* Compact Technical Pipeline Diagram */}
          <div className="rounded-xl border border-black/[0.08] bg-[#F4F4F5] p-4 dark:border-white/[0.08] dark:bg-[#111114] lg:col-span-5">
            <svg
              viewBox="0 0 360 72"
              className="w-full"
              role="img"
              aria-label={t.highlights.diagramAria}
            >
              <path
                d="M 86 36 L 122 36 M 228 36 L 264 36"
                stroke="#8B5CF6"
                strokeWidth="1.4"
                strokeDasharray="3 3"
              />
              <g transform="translate(8, 14)">
                <rect
                  width="78"
                  height="44"
                  rx="6"
                  className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
                />
                <text
                  x="39"
                  y="26"
                  textAnchor="middle"
                  className="fill-zinc-900 text-[9px] font-semibold dark:fill-[#FAFAFA]"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  OpenAPI
                </text>
              </g>
              <g transform="translate(122, 10)">
                <rect
                  width="106"
                  height="52"
                  rx="6"
                  className="fill-white stroke-[#8B5CF6]/55 dark:fill-[#18181B]"
                  strokeWidth="1.2"
                />
                <text
                  x="53"
                  y="24"
                  textAnchor="middle"
                  className="fill-[#7C3AED] text-[9px] font-semibold dark:fill-[#A78BFA]"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  Spring Services
                </text>
                <text
                  x="53"
                  y="38"
                  textAnchor="middle"
                  className="fill-zinc-500 text-[8px] dark:fill-[#A1A1AA]"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  Logic &amp; Sync
                </text>
              </g>
              <g transform="translate(264, 14)">
                <rect
                  width="88"
                  height="44"
                  rx="6"
                  className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
                />
                <text
                  x="44"
                  y="26"
                  textAnchor="middle"
                  className="fill-zinc-900 text-[9px] font-semibold dark:fill-[#FAFAFA]"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  PG + Flyway
                </text>
              </g>
            </svg>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.highlights.items.map((item, idx) => {
            const diagramLabel = ENGINEERING_HIGHLIGHTS[idx]?.diagramLabel ?? '';
            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.32,
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-xl border border-black/[0.08] bg-white p-5 transition-transform duration-150 hover:-translate-y-0.5 dark:border-white/[0.08] dark:bg-[#18181B]"
              >
                <div>
                  <span className="font-mono text-xs tabular-nums text-[#7C3AED] dark:text-[#8B5CF6]">
                    {item.code}
                  </span>
                  <h3 className="mt-2.5 text-base font-semibold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 border-t border-black/[0.06] pt-3 font-mono text-[11px] text-zinc-500 dark:border-white/[0.06] dark:text-[#A1A1AA]">
                  {diagramLabel}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
