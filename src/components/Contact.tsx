import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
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
type ContactFormErrors = Partial<Record<keyof ContactFormValues, ContactErrorKey>>;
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

function validateForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.name.trim()) {
    errors.name = 'nameRequired';
  } else if (values.name.trim().length < 2) {
    errors.name = 'nameMin';
  }

  if (!values.email.trim()) {
    errors.email = 'emailRequired';
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'emailInvalid';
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

  const isSubmitting = submissionState.type === 'submitting';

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
    if (isSubmitting) return;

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
    'mt-2 w-full rounded-xl border bg-black/[0.015] px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors disabled:opacity-60 dark:bg-white/[0.02] dark:text-[#FAFAFA] dark:placeholder:text-[#52525B]';

  return (
    <section
      id="contact"
      className="border-b border-black/[0.06] py-24 sm:py-32 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs tracking-[0.12em] text-zinc-500 dark:text-[#8E8E93]">
            {t.contact.eyebrow}
          </p>
          <h2 className="mt-3.5 text-3xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-4xl dark:text-[#FAFAFA]">
            {t.contact.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#8E8E93]">
            {t.contact.subheading}
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Minimalist Contact Form (Preserves EmailJS integration) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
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
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.contact.form.errors[errors.email]}</span>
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
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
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
                  rows={5}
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
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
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
                  className="flex items-start gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-3.5 text-xs leading-relaxed text-emerald-900 dark:border-emerald-400/25 dark:bg-emerald-400/[0.06] dark:text-emerald-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0"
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
                  className="flex items-start gap-3 rounded-xl border border-red-500/25 bg-red-500/[0.05] p-3.5 text-xs leading-relaxed text-red-900 dark:border-red-400/25 dark:bg-red-400/[0.06] dark:text-red-200"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 text-red-600 dark:text-red-400 shrink-0"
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

              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-zinc-500 dark:text-[#6E6E73]">
                  {t.contact.form.helperNotePrefix} {DEVELOPER_PROFILE.contact.email}
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-zinc-200 whitespace-nowrap shrink-0"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>{t.contact.form.submittingButton}</span>
                    </>
                  ) : (
                    <>
                      <Send
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      <span>{t.contact.form.submitButton}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>

          {/* Right Column: Quiet Hairline Direct Contact Rows */}
          <div className="divide-y divide-black/[0.06] border-t border-black/[0.06] lg:col-span-5 lg:mt-5 dark:divide-white/[0.06] dark:border-white/[0.06]">
            {SOCIAL_LINKS.map((social, idx) => (
              <motion.a
                key={social.id}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                aria-label={`${social.label}: ${social.handle}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.35,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex items-center justify-between gap-4 py-5 transition-colors duration-150"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <SocialBrandIcon
                    id={social.id}
                    className="h-4 w-4 text-zinc-500 transition-colors duration-150 group-hover:text-[#7C3AED] dark:text-[#6E6E73] dark:group-hover:text-[#8B5CF6] shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="text-sm font-medium text-zinc-950 dark:text-[#FAFAFA]">
                      {social.label}
                    </span>
                    <p className="mt-0.5 truncate font-mono text-xs text-zinc-500 dark:text-[#8E8E93]">
                      {social.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-950 dark:text-[#6E6E73] dark:group-hover:text-[#FAFAFA] shrink-0"
                  aria-hidden="true"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
