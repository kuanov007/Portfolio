import { motion, useReducedMotion } from 'motion/react';
import { ENGINEERING_HIGHLIGHTS } from '../data/achievements';
import { useTranslation } from '../i18n/useTranslation';

export function EngineeringHighlights() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="highlights"
      className="border-b border-black/[0.06] py-24 sm:py-32 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs tracking-[0.12em] text-zinc-500 dark:text-[#8E8E93]">
              {t.highlights.eyebrow}
            </p>
            <h2 className="mt-3.5 text-3xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-4xl dark:text-[#FAFAFA]">
              {t.highlights.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#8E8E93]">
              {t.highlights.subheading}
            </p>
          </motion.div>

          {/* Quiet Borderless Pipeline Diagram */}
          <div className="lg:col-span-5">
            <svg
              viewBox="0 0 360 72"
              className="w-full"
              role="img"
              aria-label={t.highlights.diagramAria}
            >
              <path
                d="M 86 36 L 122 36 M 228 36 L 264 36"
                stroke="#8B5CF6"
                strokeOpacity="0.65"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <g transform="translate(8, 14)">
                <rect
                  width="78"
                  height="44"
                  rx="8"
                  className="fill-transparent stroke-black/12 dark:stroke-white/10"
                />
                <text
                  x="39"
                  y="26"
                  textAnchor="middle"
                  className="fill-zinc-900 text-[9px] font-medium dark:fill-[#FAFAFA]"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  OpenAPI
                </text>
              </g>
              <g transform="translate(122, 10)">
                <rect
                  width="106"
                  height="52"
                  rx="8"
                  className="fill-transparent stroke-[#8B5CF6]/45"
                />
                <text
                  x="53"
                  y="24"
                  textAnchor="middle"
                  className="fill-[#7C3AED] text-[9px] font-medium dark:fill-[#A78BFA]"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  Spring Services
                </text>
                <text
                  x="53"
                  y="38"
                  textAnchor="middle"
                  className="fill-zinc-500 text-[8px] dark:fill-[#8E8E93]"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  Logic &amp; Sync
                </text>
              </g>
              <g transform="translate(264, 14)">
                <rect
                  width="88"
                  height="44"
                  rx="8"
                  className="fill-transparent stroke-black/12 dark:stroke-white/10"
                />
                <text
                  x="44"
                  y="26"
                  textAnchor="middle"
                  className="fill-zinc-900 text-[9px] font-medium dark:fill-[#FAFAFA]"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  PG + Flyway
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Hairline Open Grid */}
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 border-t border-black/[0.06] pt-12 sm:grid-cols-2 lg:grid-cols-4 dark:border-white/[0.06]">
          {t.highlights.items.map((item, idx) => {
            const diagramLabel = ENGINEERING_HIGHLIGHTS[idx]?.diagramLabel ?? '';
            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.35,
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-[#6E6E73]">
                    {item.code}
                  </span>
                  <h3 className="mt-3 text-base font-semibold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                    {item.summary}
                  </p>
                </div>

                <p className="mt-5 font-mono text-[11px] text-[#7C3AED]/85 dark:text-[#8B5CF6]/85">
                  {diagramLabel}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
