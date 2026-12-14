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

  return (
    <section
      id="contact"
      className="border-b border-black/[0.08] bg-[#F4F4F5]/60 py-20 sm:py-24 dark:border-white/[0.08] dark:bg-[#111114]/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7C3AED] dark:text-[#8B5CF6]">
            {t.contact.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-[#FAFAFA]">
            {t.contact.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#A1A1AA]">
            {t.contact.subheading}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.08] dark:bg-[#18181B] lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
                    className={`mt-1.5 w-full rounded-lg border bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors disabled:opacity-60 dark:bg-[#111114] dark:text-[#FAFAFA] dark:placeholder:text-zinc-600 ${
                      errors.name
                        ? 'border-red-500 dark:border-red-400'
                        : 'border-black/10 focus:border-[#7C3AED] dark:border-white/10 dark:focus:border-[#8B5CF6]'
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
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
                    className={`mt-1.5 w-full rounded-lg border bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors disabled:opacity-60 dark:bg-[#111114] dark:text-[#FAFAFA] dark:placeholder:text-zinc-600 ${
                      errors.email
                        ? 'border-red-500 dark:border-red-400'
                        : 'border-black/10 focus:border-[#7C3AED] dark:border-white/10 dark:focus:border-[#8B5CF6]'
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
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
                  className={`mt-1.5 w-full rounded-lg border bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors disabled:opacity-60 dark:bg-[#111114] dark:text-[#FAFAFA] dark:placeholder:text-zinc-600 ${
                    errors.subject
                      ? 'border-red-500 dark:border-red-400'
                      : 'border-black/10 focus:border-[#7C3AED] dark:border-white/10 dark:focus:border-[#8B5CF6]'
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
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
                  className={`mt-1.5 w-full resize-y rounded-lg border bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors disabled:opacity-60 dark:bg-[#111114] dark:text-[#FAFAFA] dark:placeholder:text-zinc-600 ${
                    errors.message
                      ? 'border-red-500 dark:border-red-400'
                      : 'border-black/10 focus:border-[#7C3AED] dark:border-white/10 dark:focus:border-[#8B5CF6]'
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
                  className="flex items-start gap-3 rounded-lg border border-emerald-500/30 bg-emerald-500/[0.06] p-3.5 text-xs leading-relaxed text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-400/[0.08] dark:text-emerald-200"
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
                  className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/[0.06] p-3.5 text-xs leading-relaxed text-red-900 dark:border-red-400/30 dark:bg-red-400/[0.08] dark:text-red-200"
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

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-zinc-500 dark:text-[#A1A1AA]">
                  {t.contact.form.helperNotePrefix} {DEVELOPER_PROFILE.contact.email}
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#7C3AED] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#6D28D9] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED] whitespace-nowrap shrink-0"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>{t.contact.form.submittingButton}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{t.contact.form.submitButton}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>

          {/* Right Column: Direct Contact Cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {SOCIAL_LINKS.map((social, idx) => (
              <motion.a
                key={social.id}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                aria-label={`${social.label}: ${social.handle}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.35,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex items-center justify-between gap-4 rounded-xl border border-black/[0.08] bg-white p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-black/15 dark:border-white/[0.08] dark:bg-[#18181B] dark:hover:border-white/15"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-black/[0.08] bg-zinc-50 text-zinc-700 transition-colors group-hover:border-[#7C3AED]/30 group-hover:text-[#7C3AED] dark:border-white/[0.08] dark:bg-[#111114] dark:text-[#A1A1AA] dark:group-hover:border-[#8B5CF6]/40 dark:group-hover:text-[#8B5CF6] shrink-0">
                    <SocialBrandIcon id={social.id} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-sm font-semibold text-zinc-950 dark:text-[#FAFAFA]">
                      {social.label}
                    </span>
                    <p className="mt-0.5 truncate font-mono text-xs text-zinc-600 dark:text-[#A1A1AA]">
                      {social.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-900 dark:text-zinc-500 dark:group-hover:text-[#FAFAFA] shrink-0"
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
