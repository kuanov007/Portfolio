import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from '../i18n/useTranslation';

interface TerminalEntry {
  command: string;
  lines: { text: string; tone?: 'accent' | 'highlight' | 'muted' }[];
}

export function Terminal() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  const terminalEntries: TerminalEntry[] = [
    {
      command: 'whoami',
      lines: [{ text: 'azamat-kuanov', tone: 'highlight' }],
    },
    {
      command: 'role',
      lines: [{ text: t.terminal.roleOutput, tone: 'muted' }],
    },
    {
      command: 'primary_stack',
      lines: [{ text: 'Java · Spring Boot · PostgreSQL', tone: 'accent' }],
    },
    {
      command: 'interests',
      lines: t.terminal.interestsOutputs.map((text) => ({ text, tone: 'muted' })),
    },
    {
      command: 'status',
      lines: [{ text: t.terminal.statusOutput, tone: 'highlight' }],
    },
  ];

  const [visibleSteps, setVisibleSteps] = useState<number>(
    prefersReducedMotion ? terminalEntries.length * 2 : 0
  );
  const [replayCount, setReplayCount] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleSteps(terminalEntries.length * 2);
      return;
    }

    setVisibleSteps(0);
    const totalSteps = terminalEntries.length * 2;
    let current = 0;

    const timer = window.setInterval(() => {
      current += 1;
      setVisibleSteps(current);
      if (current >= totalSteps) {
        window.clearInterval(timer);
      }
    }, 260);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, replayCount, terminalEntries.length]);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.08] bg-[#0B0B0E] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.22)] dark:border-white/[0.07] dark:bg-[#0B0B0E]/90 dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
        </div>
        <span className="font-mono text-[11px] text-[#8E8E93]">azamat-kuanov — zsh</span>
        <button
          type="button"
          onClick={() => setReplayCount((c) => c + 1)}
          aria-label={t.terminal.replayAria}
          title={t.terminal.replayAria}
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#8E8E93] transition-colors hover:bg-white/[0.06] hover:text-[#FAFAFA]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>

      {/* Terminal Body */}
      <div className="flex flex-1 flex-col justify-between p-5 font-mono text-[12.5px] leading-relaxed sm:p-6">
        <div className="space-y-3.5">
          {terminalEntries.map((entry, idx) => {
            const cmdStep = idx * 2 + 1;
            const outStep = idx * 2 + 2;
            const showCmd = visibleSteps >= cmdStep;
            const showOut = visibleSteps >= outStep;

            if (!showCmd) return null;

            return (
              <div key={entry.command} className="space-y-1">
                <div className="flex items-center gap-2 text-[#FAFAFA]">
                  <span className="text-[#8B5CF6]" aria-hidden="true">
                    $
                  </span>
                  <span className="text-zinc-300">{entry.command}</span>
                </div>

                {showOut && (
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-0.5 pl-4"
                  >
                    {entry.lines.map((line) => (
                      <div
                        key={line.text}
                        className={
                          line.tone === 'accent'
                            ? 'text-[#C4B5FD]'
                            : line.tone === 'highlight'
                              ? 'text-[#FAFAFA]'
                              : 'text-[#8E8E93]'
                        }
                      >
                        {line.text}
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>
            );
          })}

          {visibleSteps >= terminalEntries.length * 2 && (
            <div className="flex items-center gap-2 pt-1 text-[#FAFAFA]">
              <span className="text-[#8B5CF6]" aria-hidden="true">
                $
              </span>
              <span
                aria-hidden="true"
                className="animate-cursor-blink inline-block h-3.5 w-1.5 bg-[#8B5CF6]/90"
              />
            </div>
          )}
        </div>

        <div className="mt-6 border-t border-white/[0.06] pt-3.5 text-[11px] text-[#6E6E73]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>@RestController · @Transactional · Flyway</span>
            <span>{t.terminal.locationLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
