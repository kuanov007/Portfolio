import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Send,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { DEVELOPER_PROFILE, SOCIAL_LINKS } from '../data/profile';
import type { TranslationSchema } from '../i18n/translations';
import { useTranslation } from '../i18n/useTranslation';
import { EmailConfigurationError, sendContactEmail } from '../services/emailService';
import { SocialBrandIcon } from './Icons';

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type ContactErrorKey = keyof TranslationSchema['contact']['form']['errors'];
type ContactFormErrors = {
  name?: ContactErrorKey;
  email?: ContactErrorKey | 'emailSelfBlocked';
  subject?: ContactErrorKey;
  message?: ContactErrorKey;
};
type SubmissionState =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success' }
  | { type: 'error'; reason: 'config' | 'network' };

interface ContactProps {
  onNotify: (message: string) => void;
}

const INITIAL_FORM: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const BLOCKED_SENDER_EMAILS = new Set([
  'kuanovt1@gmail.com',
  'azamat@azamatkuanov.uz',
]);
const SELF_EMAIL_ERROR_MESSAGE = 'Please enter your own email address.';
const COOLDOWN_SECONDS = 60;
const COOLDOWN_STORAGE_KEY = 'contact_form_cooldown_until';

function getRemainingCooldownSeconds(): number {
  try {
    const raw = window.localStorage.getItem(COOLDOWN_STORAGE_KEY);
    if (!raw) return 0;
    const until = Number(raw);
    if (!Number.isFinite(until)) return 0;
    const remaining = Math.ceil((until - Date.now()) / 1000);
    return remaining > 0 ? remaining : 0;
  } catch {
    return 0;
  }
}

function validateForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const normalizedEmail = values.email.trim().toLowerCase();

  if (!values.name.trim()) {
    errors.name = 'nameRequired';
  } else if (values.name.trim().length < 2) {
    errors.name = 'nameMin';
  }

  if (!normalizedEmail) {
    errors.email = 'emailRequired';
  } else if (!emailRegex.test(normalizedEmail)) {
    errors.email = 'emailInvalid';
  } else if (BLOCKED_SENDER_EMAILS.has(normalizedEmail)) {
    errors.email = 'emailSelfBlocked';
  }

  if (!values.subject.trim()) {
    errors.subject = 'subjectRequired';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'subjectMin';
  }

  if (!values.message.trim()) {
    errors.message = 'messageRequired';
  } else if (values.message.trim().length < 15) {
    errors.message = 'messageMin';
  }

  return errors;
}

export function Contact({ onNotify }: ContactProps) {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const [values, setValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submissionState, setSubmissionState] = useState<SubmissionState>({ type: 'idle' });
  const [website, setWebsite] = useState('');
  const [cooldownRemaining, setCooldownRemaining] = useState<number>(() =>
    typeof window !== 'undefined' ? getRemainingCooldownSeconds() : 0
  );
  const [copiedPhone, setCopiedPhone] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const isSubmitting = submissionState.type === 'submitting';
  const isCoolingDown = cooldownRemaining > 0;

  useEffect(() => {
    if (!isCoolingDown) return;
    const timer = window.setInterval(() => {
      const next = getRemainingCooldownSeconds();
      setCooldownRemaining(next);
      if (next <= 0) {
        window.clearInterval(timer);
        try {
          window.localStorage.removeItem(COOLDOWN_STORAGE_KEY);
        } catch {
          // Ignore storage access errors
        }
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isCoolingDown]);

  const handleCopyPhone = async (phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = phone;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedPhone(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedPhone(false);
    }, 2000);
  };

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submissionState.type === 'success' || submissionState.type === 'error') {
      setSubmissionState({ type: 'idle' });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting || isCoolingDown) return;

    // Silently ignore submissions where the hidden honeypot field was filled
    if (website.trim().length > 0) {
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmissionState({ type: 'submitting' });

    try {
      await sendContactEmail({
        from_name: values.name.trim(),
        reply_to: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });

      const cooldownUntil = Date.now() + COOLDOWN_SECONDS * 1000;
      try {
        window.localStorage.setItem(COOLDOWN_STORAGE_KEY, String(cooldownUntil));
      } catch {
        // Ignore storage access errors
      }
      setCooldownRemaining(COOLDOWN_SECONDS);
      setValues(INITIAL_FORM);
      setErrors({});
      setSubmissionState({ type: 'success' });
      onNotify(t.contact.form.successToast);
    } catch (error) {
      const reason = error instanceof EmailConfigurationError ? 'config' : 'network';
      setSubmissionState({ type: 'error', reason });
      onNotify(
        reason === 'config' ? t.contact.form.errorNotConfigured : t.contact.form.errorToast
      );
    }
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-lg border bg-black/[0.015] px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors disabled:opacity-60 dark:bg-white/[0.025] dark:text-[#FAFAFA] dark:placeholder:text-[#52525B]';

  return (
    <section
      id="contact"
      aria-label={t.nav.contact}
      className="mb-16 scroll-mt-24 lg:mb-20"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-[#FAFAFA]/80 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:sr-only dark:bg-[#09090B]/80">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-950 dark:text-[#FAFAFA]">
          {t.nav.contact}
        </h2>
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
          {t.contact.heading}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
          {t.contact.subheading}
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {/* Hidden honeypot field to catch automated bots */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed -left-[9999px] top-auto h-px w-px overflow-hidden opacity-0"
          >
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-medium text-zinc-600 dark:text-[#8E8E93]"
              >
                {t.contact.form.nameLabel}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                disabled={isSubmitting}
                value={values.name}
                onChange={(e) => handleChange('name', e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder={t.contact.form.namePlaceholder}
                className={`${inputBaseClass} ${
                  errors.name
                    ? 'border-red-500/80 dark:border-red-400/80'
                    : 'border-black/[0.08] focus:border-[#7C3AED] dark:border-white/[0.08] dark:focus:border-[#8B5CF6]'
                }`}
              />
              {errors.name && (
                <p
                  id="contact-name-error"
                  className="mt-1 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.contact.form.errors[errors.name]}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-medium text-zinc-600 dark:text-[#8E8E93]"
              >
                {t.contact.form.emailLabel}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                disabled={isSubmitting}
                value={values.email}
                onChange={(e) => handleChange('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                placeholder={t.contact.form.emailPlaceholder}
                className={`${inputBaseClass} ${
                  errors.email
                    ? 'border-red-500/80 dark:border-red-400/80'
                    : 'border-black/[0.08] focus:border-[#7C3AED] dark:border-white/[0.08] dark:focus:border-[#8B5CF6]'
                }`}
              />
              {errors.email && (
                <p
                  id="contact-email-error"
                  className="mt-1 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {errors.email === 'emailSelfBlocked'
                      ? SELF_EMAIL_ERROR_MESSAGE
                      : t.contact.form.errors[errors.email]}
                  </span>
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-xs font-medium text-zinc-600 dark:text-[#8E8E93]"
            >
              {t.contact.form.subjectLabel}
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              disabled={isSubmitting}
              value={values.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              placeholder={t.contact.form.subjectPlaceholder}
              className={`${inputBaseClass} ${
                errors.subject
                  ? 'border-red-500/80 dark:border-red-400/80'
                  : 'border-black/[0.08] focus:border-[#7C3AED] dark:border-white/[0.08] dark:focus:border-[#8B5CF6]'
              }`}
            />
            {errors.subject && (
              <p
                id="contact-subject-error"
                className="mt-1 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.contact.form.errors[errors.subject]}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-medium text-zinc-600 dark:text-[#8E8E93]"
            >
              {t.contact.form.messageLabel}
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              disabled={isSubmitting}
              value={values.message}
              onChange={(e) => handleChange('message', e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              placeholder={t.contact.form.messagePlaceholder}
              className={`${inputBaseClass} resize-y ${
                errors.message
                  ? 'border-red-500/80 dark:border-red-400/80'
                  : 'border-black/[0.08] focus:border-[#7C3AED] dark:border-white/[0.08] dark:focus:border-[#8B5CF6]'
              }`}
            />
            {errors.message && (
              <p
                id="contact-message-error"
                className="mt-1 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.contact.form.errors[errors.message]}</span>
              </p>
            )}
          </div>

          {submissionState.type === 'success' && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-start gap-2.5 rounded-lg border border-emerald-500/25 bg-emerald-500/[0.05] p-3 text-xs leading-relaxed text-emerald-900 dark:border-emerald-400/25 dark:bg-emerald-400/[0.06] dark:text-emerald-200"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">{t.contact.form.successTitle}</p>
                <p className="mt-0.5 opacity-90">{t.contact.form.successMessage}</p>
              </div>
            </div>
          )}

          {submissionState.type === 'error' && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-red-500/25 bg-red-500/[0.05] p-3 text-xs leading-relaxed text-red-900 dark:border-red-400/25 dark:bg-red-400/[0.06] dark:text-red-200"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">{t.contact.form.errorTitle}</p>
                <p className="mt-0.5 opacity-90">
                  {submissionState.reason === 'config'
                    ? t.contact.form.errorNotConfigured
                    : t.contact.form.errorMessage}
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[11px] text-zinc-500 dark:text-[#6E6E73]">
              {t.contact.form.helperNotePrefix} {DEVELOPER_PROFILE.contact.email}
            </p>
            <button
              type="submit"
              disabled={isSubmitting || isCoolingDown}
              className="group inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-2 text-xs font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-zinc-200 whitespace-nowrap"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>{t.contact.form.submittingButton}</span>
                </>
              ) : isCoolingDown ? (
                <span className="tabular-nums">Wait {cooldownRemaining}s</span>
              ) : (
                <>
                  <Send
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span>{t.contact.form.submitButton}</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Minimalist Direct Contact Links */}
        <div className="mt-10 divide-y divide-black/[0.06] border-t border-black/[0.06] dark:divide-white/[0.06] dark:border-white/[0.06]">
          {SOCIAL_LINKS.map((social) => {
            const isPhone = social.id === 'phone';
            return (
              <div
                key={social.id}
                className="group flex items-center justify-between gap-3 py-3.5"
              >
                <a
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  aria-label={`${social.label}: ${social.handle}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5 text-zinc-700 transition-colors duration-150 hover:text-zinc-950 dark:text-[#8E8E93] dark:hover:text-[#FAFAFA]"
                >
                  <SocialBrandIcon
                    id={social.id}
                    className="h-4 w-4 shrink-0 text-zinc-400 transition-colors duration-150 group-hover:text-[#7C3AED] dark:text-[#6E6E73] dark:group-hover:text-[#8B5CF6]"
                  />
                  <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span className="text-sm font-medium text-zinc-950 dark:text-[#FAFAFA]">
                      {social.label}
                    </span>
                    <span className="truncate font-mono text-xs tabular-nums text-zinc-500 dark:text-[#8E8E93]">
                      {social.handle}
                    </span>
                  </div>
                </a>

                <div className="flex shrink-0 items-center gap-1.5">
                  {isPhone && (
                    <button
                      type="button"
                      onClick={() => handleCopyPhone(social.handle)}
                      aria-label={`Copy ${social.label}: ${social.handle}`}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] transition-colors duration-150 ${
                        copiedPhone
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-zinc-500 hover:bg-black/[0.04] hover:text-[#7C3AED] dark:text-[#8E8E93] dark:hover:bg-white/[0.06] dark:hover:text-[#8B5CF6]'
                      }`}
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.certifications.copiedLabel}</span>
                        </>
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  )}
                  <a
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    aria-hidden="true"
                    tabIndex={-1}
                    className="inline-flex h-7 w-7 items-center justify-center text-zinc-400 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-950 dark:text-[#6E6E73] dark:group-hover:text-[#FAFAFA]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
