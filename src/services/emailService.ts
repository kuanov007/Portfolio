import emailjs from '@emailjs/browser';

export interface ContactEmailPayload {
  from_name: string;
  reply_to: string;
  subject: string;
  message: string;
}

export class EmailConfigurationError extends Error {
  constructor(message = 'EmailJS environment variables are not configured.') {
    super(message);
    this.name = 'EmailConfigurationError';
  }
}

interface EmailJsConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

const PLACEHOLDER_VALUES = new Set([
  'your_emailjs_service_id',
  'your_emailjs_template_id',
  'your_emailjs_public_key',
]);

function getEmailJsConfig(): EmailJsConfig | null {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ?? '';
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() ?? '';
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? '';

  if (
    !serviceId ||
    !templateId ||
    !publicKey ||
    PLACEHOLDER_VALUES.has(serviceId) ||
    PLACEHOLDER_VALUES.has(templateId) ||
    PLACEHOLDER_VALUES.has(publicKey)
  ) {
    return null;
  }

  return { serviceId, templateId, publicKey };
}

export function isEmailJsConfigured(): boolean {
  return getEmailJsConfig() !== null;
}

export async function sendContactEmail(payload: ContactEmailPayload): Promise<void> {
  const config = getEmailJsConfig();
  if (!config) {
    throw new EmailConfigurationError();
  }

  const templateParams: Record<string, string> = {
    from_name: payload.from_name,
    reply_to: payload.reply_to,
    subject: payload.subject,
    message: payload.message,
  };

  await emailjs.send(config.serviceId, config.templateId, templateParams, {
    publicKey: config.publicKey,
  });
}
