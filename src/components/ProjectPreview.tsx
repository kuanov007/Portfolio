import type { ProjectItem } from '../data/projects';

interface ProjectPreviewProps {
  visualType: ProjectItem['visualType'];
  title: string;
  ariaLabel?: string;
}

export function ProjectPreview({ visualType, title, ariaLabel }: ProjectPreviewProps) {
  if (visualType === 'toir') {
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? `${title} equipment and maintenance workflow architecture diagram`}
        className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-black/[0.07] bg-[#F4F4F5] p-4 dark:border-white/[0.07] dark:bg-[#111114]"
      >
        <svg viewBox="0 0 380 140" className="h-full w-full max-w-[360px]" aria-hidden="true">
          <defs>
            <pattern id="grid-toir" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.06"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="380" height="140" fill="url(#grid-toir)" className="text-zinc-500" />
          <path
            d="M 94 70 L 136 70 M 228 70 L 270 70"
            stroke="#8B5CF6"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <path
            d="M 182 92 L 182 114 L 316 114 L 316 92"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.2"
            fill="none"
          />

          <g transform="translate(14, 44)">
            <rect
              width="80"
              height="52"
              rx="6"
              className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
              strokeWidth="1"
            />
            <text
              x="40"
              y="23"
              textAnchor="middle"
              className="fill-zinc-900 text-[9px] font-semibold dark:fill-[#FAFAFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Equipment
            </text>
            <text
              x="40"
              y="38"
              textAnchor="middle"
              className="fill-zinc-500 text-[8px] dark:fill-[#A1A1AA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Asset Registry
            </text>
          </g>

          <g transform="translate(136, 44)">
            <rect
              width="92"
              height="52"
              rx="6"
              className="fill-white stroke-[#8B5CF6]/55 dark:fill-[#18181B]"
              strokeWidth="1.2"
            />
            <text
              x="46"
              y="23"
              textAnchor="middle"
              className="fill-[#7C3AED] text-[9px] font-semibold dark:fill-[#A78BFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Failure Req
            </text>
            <text
              x="46"
              y="38"
              textAnchor="middle"
              className="fill-zinc-500 text-[8px] dark:fill-[#A1A1AA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Spring JPA
            </text>
          </g>

          <g transform="translate(270, 44)">
            <rect
              width="96"
              height="52"
              rx="6"
              className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
              strokeWidth="1"
            />
            <text
              x="48"
              y="23"
              textAnchor="middle"
              className="fill-zinc-900 text-[9px] font-semibold dark:fill-[#FAFAFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Work Order
            </text>
            <text
              x="48"
              y="38"
              textAnchor="middle"
              className="fill-zinc-500 text-[8px] dark:fill-[#A1A1AA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              PostgreSQL
            </text>
          </g>

          <text
            x="249"
            y="128"
            textAnchor="middle"
            className="fill-zinc-500 text-[8px] dark:fill-[#71717A]"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            Maintenance &amp; Task Lifecycle
          </text>
        </svg>
      </div>
    );
  }

  if (visualType === 'treasury') {
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? `${title} financial workflow and regulatory integration diagram`}
        className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-black/[0.07] bg-[#F4F4F5] p-4 dark:border-white/[0.07] dark:bg-[#111114]"
      >
        <svg viewBox="0 0 380 140" className="h-full w-full max-w-[360px]" aria-hidden="true">
          <defs>
            <pattern id="grid-treasury" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.06"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="380" height="140" fill="url(#grid-treasury)" className="text-zinc-500" />
          <path d="M 102 70 L 138 70" stroke="#8B5CF6" strokeWidth="1.5" />
          <path d="M 238 52 L 268 38 M 238 88 L 268 102" stroke="#8B5CF6" strokeWidth="1.3" />

          <g transform="translate(14, 44)">
            <rect
              width="88"
              height="52"
              rx="6"
              className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
            />
            <text
              x="44"
              y="24"
              textAnchor="middle"
              className="fill-zinc-900 text-[9px] font-semibold dark:fill-[#FAFAFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              REST API
            </text>
            <text
              x="44"
              y="38"
              textAnchor="middle"
              className="fill-zinc-500 text-[8px] dark:fill-[#A1A1AA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              OpenAPI Spec
            </text>
          </g>

          <g transform="translate(138, 38)">
            <rect
              width="100"
              height="64"
              rx="6"
              className="fill-white stroke-[#8B5CF6]/55 dark:fill-[#18181B]"
              strokeWidth="1.2"
            />
            <text
              x="50"
              y="25"
              textAnchor="middle"
              className="fill-[#7C3AED] text-[9px] font-semibold dark:fill-[#A78BFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Treasury Engine
            </text>
            <text
              x="50"
              y="40"
              textAnchor="middle"
              className="fill-zinc-500 text-[8px] dark:fill-[#A1A1AA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              @Transactional
            </text>
            <text
              x="50"
              y="52"
              textAnchor="middle"
              className="fill-zinc-500 text-[8px] dark:fill-[#71717A]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Code Mapping
            </text>
          </g>

          <g transform="translate(268, 18)">
            <rect
              width="98"
              height="40"
              rx="6"
              className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
            />
            <text
              x="49"
              y="24"
              textAnchor="middle"
              className="fill-zinc-900 text-[9px] font-medium dark:fill-[#FAFAFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Gov / E-Invoice
            </text>
          </g>

          <g transform="translate(268, 82)">
            <rect
              width="98"
              height="40"
              rx="6"
              className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
            />
            <text
              x="49"
              y="24"
              textAnchor="middle"
              className="fill-zinc-900 text-[9px] font-medium dark:fill-[#FAFAFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              PostgreSQL
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (visualType === 'ev') {
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? `${title} EV charging concurrent session architecture diagram`}
        className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-black/[0.07] bg-[#F4F4F5] p-4 dark:border-white/[0.07] dark:bg-[#111114]"
      >
        <svg viewBox="0 0 380 140" className="h-full w-full max-w-[360px]" aria-hidden="true">
          <defs>
            <pattern id="grid-ev" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.06"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="380" height="140" fill="url(#grid-ev)" className="text-zinc-500" />
          <path d="M 102 42 L 146 62 M 102 98 L 146 78" stroke="#8B5CF6" strokeWidth="1.4" />
          <path d="M 244 70 L 278 70" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.3" />

          <g transform="translate(14, 22)">
            <rect
              width="88"
              height="38"
              rx="6"
              className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
            />
            <text
              x="44"
              y="23"
              textAnchor="middle"
              className="fill-zinc-900 text-[9px] font-semibold dark:fill-[#FAFAFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Charger Node A
            </text>
          </g>

          <g transform="translate(14, 80)">
            <rect
              width="88"
              height="38"
              rx="6"
              className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
            />
            <text
              x="44"
              y="23"
              textAnchor="middle"
              className="fill-zinc-900 text-[9px] font-semibold dark:fill-[#FAFAFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Raspberry Pi
            </text>
          </g>

          <g transform="translate(146, 38)">
            <rect
              width="98"
              height="64"
              rx="6"
              className="fill-white stroke-[#8B5CF6]/55 dark:fill-[#18181B]"
              strokeWidth="1.2"
            />
            <text
              x="49"
              y="25"
              textAnchor="middle"
              className="fill-[#7C3AED] text-[9px] font-semibold dark:fill-[#A78BFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Spring Boot
            </text>
            <text
              x="49"
              y="40"
              textAnchor="middle"
              className="fill-zinc-500 text-[8px] dark:fill-[#A1A1AA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Session Coordinator
            </text>
            <text
              x="49"
              y="52"
              textAnchor="middle"
              className="fill-zinc-500 text-[8px] dark:fill-[#71717A]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Concurrent State
            </text>
          </g>

          <g transform="translate(278, 42)">
            <rect
              width="88"
              height="56"
              rx="6"
              className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
            />
            <text
              x="44"
              y="25"
              textAnchor="middle"
              className="fill-zinc-900 text-[9px] font-semibold dark:fill-[#FAFAFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              PostgreSQL
            </text>
            <text
              x="44"
              y="39"
              textAnchor="middle"
              className="fill-zinc-500 text-[8px] dark:fill-[#A1A1AA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Session Logs
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (visualType === 'lms') {
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? `${title} assessment and AWS S3 storage architecture diagram`}
        className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-black/[0.07] bg-[#F4F4F5] p-4 dark:border-white/[0.07] dark:bg-[#111114]"
      >
        <svg viewBox="0 0 380 140" className="h-full w-full max-w-[360px]" aria-hidden="true">
          <defs>
            <pattern id="grid-lms" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.06"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="380" height="140" fill="url(#grid-lms)" className="text-zinc-500" />
          <path d="M 96 70 L 134 70 M 234 52 L 268 38 M 234 88 L 268 102" stroke="#8B5CF6" strokeWidth="1.4" />

          <g transform="translate(14, 44)">
            <rect
              width="82"
              height="52"
              rx="6"
              className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
            />
            <text
              x="41"
              y="24"
              textAnchor="middle"
              className="fill-zinc-900 text-[9px] font-semibold dark:fill-[#FAFAFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Exam API
            </text>
            <text
              x="41"
              y="38"
              textAnchor="middle"
              className="fill-zinc-500 text-[8px] dark:fill-[#A1A1AA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Retake Rules
            </text>
          </g>

          <g transform="translate(134, 38)">
            <rect
              width="100"
              height="64"
              rx="6"
              className="fill-white stroke-[#8B5CF6]/55 dark:fill-[#18181B]"
              strokeWidth="1.2"
            />
            <text
              x="50"
              y="25"
              textAnchor="middle"
              className="fill-[#7C3AED] text-[9px] font-semibold dark:fill-[#A78BFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Question Service
            </text>
            <text
              x="50"
              y="40"
              textAnchor="middle"
              className="fill-zinc-500 text-[8px] dark:fill-[#A1A1AA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Categorization
            </text>
            <text
              x="50"
              y="52"
              textAnchor="middle"
              className="fill-zinc-500 text-[8px] dark:fill-[#71717A]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Media Pipeline
            </text>
          </g>

          <g transform="translate(268, 18)">
            <rect
              width="98"
              height="40"
              rx="6"
              className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
            />
            <text
              x="49"
              y="24"
              textAnchor="middle"
              className="fill-zinc-900 text-[9px] font-medium dark:fill-[#FAFAFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              AWS S3 Media
            </text>
          </g>

          <g transform="translate(268, 82)">
            <rect
              width="98"
              height="40"
              rx="6"
              className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
            />
            <text
              x="49"
              y="24"
              textAnchor="middle"
              className="fill-zinc-900 text-[9px] font-medium dark:fill-[#FAFAFA]"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              PostgreSQL
            </text>
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={ariaLabel ?? `${title} personal CRM security and workflow diagram`}
      className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-black/[0.07] bg-[#F4F4F5] p-4 dark:border-white/[0.07] dark:bg-[#111114]"
    >
      <svg viewBox="0 0 380 140" className="h-full w-full max-w-[360px]" aria-hidden="true">
        <defs>
          <pattern id="grid-crm" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="380" height="140" fill="url(#grid-crm)" className="text-zinc-500" />
        <path d="M 92 70 L 128 70 M 224 52 L 262 38 M 224 88 L 262 102" stroke="#8B5CF6" strokeWidth="1.4" />

        <g transform="translate(14, 46)">
          <rect
            width="78"
            height="48"
            rx="6"
            className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
          />
          <text
            x="39"
            y="22"
            textAnchor="middle"
            className="fill-zinc-900 text-[9px] font-semibold dark:fill-[#FAFAFA]"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            React UI
          </text>
          <text
            x="39"
            y="35"
            textAnchor="middle"
            className="fill-zinc-500 text-[8px] dark:fill-[#A1A1AA]"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            Client App
          </text>
        </g>

        <g transform="translate(128, 38)">
          <rect
            width="96"
            height="64"
            rx="6"
            className="fill-white stroke-[#8B5CF6]/55 dark:fill-[#18181B]"
            strokeWidth="1.2"
          />
          <text
            x="48"
            y="25"
            textAnchor="middle"
            className="fill-[#7C3AED] text-[9px] font-semibold dark:fill-[#A78BFA]"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            Spring Security
          </text>
          <text
            x="48"
            y="40"
            textAnchor="middle"
            className="fill-zinc-500 text-[8px] dark:fill-[#A1A1AA]"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            Access Control
          </text>
          <text
            x="48"
            y="52"
            textAnchor="middle"
            className="fill-zinc-500 text-[8px] dark:fill-[#71717A]"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            Workflow API
          </text>
        </g>

        <g transform="translate(262, 18)">
          <rect
            width="104"
            height="40"
            rx="6"
            className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
          />
          <text
            x="52"
            y="24"
            textAnchor="middle"
            className="fill-zinc-900 text-[9px] font-medium dark:fill-[#FAFAFA]"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            Customer Records
          </text>
        </g>

        <g transform="translate(262, 82)">
          <rect
            width="104"
            height="40"
            rx="6"
            className="fill-white stroke-black/15 dark:fill-[#18181B] dark:stroke-white/15"
          />
          <text
            x="52"
            y="24"
            textAnchor="middle"
            className="fill-zinc-900 text-[9px] font-medium dark:fill-[#FAFAFA]"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            PostgreSQL
          </text>
        </g>
      </svg>
    </div>
  );
}
