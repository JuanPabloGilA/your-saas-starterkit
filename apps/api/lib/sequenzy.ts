const SEQUENZY_SEND_URL = 'https://api.sequenzy.com/api/v1/transactional/send';

export interface SequenzyEmailPayload {
  from: string;
  to: string | string[];
  subject: string;
  html: string;
}

export async function sendViaSequenzy(apiKey: string, payload: SequenzyEmailPayload) {
  const response = await fetch(SEQUENZY_SEND_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: payload.from,
      to: payload.to,
      subject: payload.subject,
      body: payload.html,
    }),
  });

  const data = (await response.json().catch(() => null)) as {
    success?: boolean;
    emailSendId?: string;
    error?: string;
  } | null;

  if (!response.ok || data?.success === false) {
    const detail = data?.error || response.statusText || 'Unknown error';
    throw new Error(`Sequenzy send failed (${response.status}): ${detail}`);
  }

  return data;
}
