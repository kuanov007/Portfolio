import { motion, useReducedMotion } from 'motion/react';
import { ENGINEERING_HIGHLIGHTS } from '../data/achievements';
import { useTranslation } from '../i18n/useTranslation';

export function EngineeringHighlights() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="highlights"
      aria-label={t.highlights.heading}
      className="mb-24 scroll-mt-24 lg:mb-32"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-[#FAFAFA]/80 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:sr-only dark:bg-[#09090B]/80">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-950 dark:text-[#FAFAFA]">
          {t.highlights.eyebrow}
        </h2>
      </div>

      <p className="mb-4 hidden font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500 lg:block dark:text-[#6E6E73]">
        {t.highlights.heading}
      </p>

      {/* Compact Pipeline Diagram */}
      <svg
        viewBox="0 0 360 64"
        className="mb-6 w-full max-w-md"
        role="img"
        aria-label={t.highlights.diagramAria}
      >
        <path
          d="M 86 32 L 122 32 M 228 32 L 264 32"
          stroke="#8B5CF6"
          strokeOpacity="0.6"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <g transform="translate(8, 12)">
          <rect
            width="78"
            height="40"
            rx="8"
            className="fill-transparent stroke-black/12 dark:stroke-white/10"
          />
          <text
            x="39"
            y="24"
            textAnchor="middle"
            className="fill-zinc-900 text-[9px] font-medium dark:fill-[#FAFAFA]"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            OpenAPI
          </text>
        </g>
        <g transform="translate(122, 8)">
          <rect
            width="106"
            height="48"
            rx="8"
            className="fill-transparent stroke-[#8B5CF6]/45"
          />
          <text
            x="53"
            y="22"
            textAnchor="middle"
            className="fill-[#7C3AED] text-[9px] font-medium dark:fill-[#A78BFA]"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            Spring Services
          </text>
          <text
            x="53"
            y="35"
            textAnchor="middle"
            className="fill-zinc-500 text-[8px] dark:fill-[#8E8E93]"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            Logic &amp; Sync
          </text>
        </g>
        <g transform="translate(264, 12)">
          <rect
            width="88"
            height="40"
            rx="8"
            className="fill-transparent stroke-black/12 dark:stroke-white/10"
          />
          <text
            x="44"
            y="24"
            textAnchor="middle"
            className="fill-zinc-900 text-[9px] font-medium dark:fill-[#FAFAFA]"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            PG + Flyway
          </text>
        </g>
      </svg>

      <div className="grid grid-cols-1 gap-x-6 gap-y-6 border-t border-black/[0.06] pt-6 sm:grid-cols-2 dark:border-white/[0.06]">
        {t.highlights.items.map((item, idx) => {
          const diagramLabel = ENGINEERING_HIGHLIGHTS[idx]?.diagramLabel ?? '';
          return (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.3,
                delay: prefersReducedMotion ? 0 : Math.min(idx * 0.03, 0.15),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-[11px] tabular-nums text-zinc-400 dark:text-[#6E6E73]">
                    {item.code}
                  </span>
                  <h3 className="text-sm font-medium tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                  {item.summary}
                </p>
              </div>
              <p className="mt-2 font-mono text-[10px] text-[#7C3AED]/85 dark:text-[#8B5CF6]/85">
                {diagramLabel}
              </p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
