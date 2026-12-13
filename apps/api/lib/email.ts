import { env } from '@your-saas-starterkit/config';
import { Resend } from 'resend';
import { sendViaSequenzy } from './sequenzy';

export const resend = env.RESEND_API_KEY ? new Resend(env.RESEND_API_KEY) : null;

export async function sendEmail(params: {
  from?: string;
  to: string;
  subject: string;
  html: string;
  text?: string;
}) {
  const from = params.from ?? env.EMAIL_FROM;

  if (env.EMAIL_PROVIDER === 'sequenzy') {
    if (!env.SEQUENZY_API_KEY) {
      throw new Error('SEQUENZY_API_KEY is required when EMAIL_PROVIDER=sequenzy');
    }
    return sendViaSequenzy(env.SEQUENZY_API_KEY, {
      from,
      to: params.to,
      subject: params.subject,
      html: params.html,
    });
  }

  if (!resend) {
    throw new Error('RESEND_API_KEY is required when EMAIL_PROVIDER=resend');
  }
  return resend.emails.send({
    from,
    to: params.to,
    subject: params.subject,
    html: params.html,
    text: params.text,
  });
}
