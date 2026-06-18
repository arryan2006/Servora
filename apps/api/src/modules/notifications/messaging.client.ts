import { Injectable, Logger } from '@nestjs/common';

import { IntegrationsConfigService } from '../../config/integrations-config.service';

/**
 * OTP / messaging sender. Provider-agnostic: the `provider` config field selects
 * the implementation. **WhatsApp (Meta Cloud API) is implemented** — the OTP is
 * delivered as a WhatsApp authentication-template message. Keys resolve via the
 * integrations-config service (DB-first, env-fallback) under the `msg91` slot.
 * With no access token it auto-mocks (logs only) so local dev runs keyless —
 * login still returns a devCode.
 *
 * Setup needed to go live: a Meta WhatsApp Business Account (WABA), a phone-number
 * id, a permanent access token, and an APPROVED authentication template (with a
 * `{{1}}` body param + copy-code button) whose name goes in WHATSAPP_OTP_TEMPLATE.
 */
const GRAPH_VERSION = 'v21.0';

export interface OtpSendResult {
  sent: boolean;
  id?: string;
  mock: boolean;
}

@Injectable()
export class MessagingClient {
  private readonly logger = new Logger(MessagingClient.name);

  constructor(private readonly integrations: IntegrationsConfigService) {}

  private async cfg() {
    const { values } = await this.integrations.getConfig('msg91');
    return {
      provider: values.provider || 'whatsapp',
      accessToken: values.accessToken,
      phoneNumberId: values.phoneNumberId,
      otpTemplate: values.otpTemplate || 'servora_otp',
      lang: values.lang || 'en',
    };
  }

  /** Deliver a numeric login OTP via WhatsApp (authentication template). */
  async sendOtp(phone: string, code: string): Promise<OtpSendResult> {
    const { provider, accessToken, phoneNumberId, otpTemplate, lang } =
      await this.cfg();
    if (!accessToken || !phoneNumberId) {
      this.logger.warn(`WhatsApp not configured — mock OTP to ${maskPhone(phone)}`);
      return { sent: true, mock: true };
    }
    if (provider !== 'whatsapp') {
      this.logger.warn(`OTP provider '${provider}' not implemented — mock OTP`);
      return { sent: true, mock: true };
    }

    // Authentication template: the code fills the body {{1}} and the copy-code button.
    const payload = {
      messaging_product: 'whatsapp',
      to: toWhatsAppNumber(phone),
      type: 'template',
      template: {
        name: otpTemplate,
        language: { code: lang },
        components: [
          { type: 'body', parameters: [{ type: 'text', text: code }] },
          {
            type: 'button',
            sub_type: 'url',
            index: '0',
            parameters: [{ type: 'text', text: code }],
          },
        ],
      },
    };

    const res = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          authorization: `Bearer ${accessToken}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify(payload),
      },
    );
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`WhatsApp send failed (${res.status}) ${detail.slice(0, 200)}`);
    }
    const body = (await res.json()) as { messages?: { id: string }[] };
    return { sent: true, id: body.messages?.[0]?.id, mock: false };
  }
}

/** Ensure a country-coded WhatsApp number (Meta expects digits, no '+'). India: prefix 91. */
function toWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 ? `91${digits}` : digits;
}

function maskPhone(phone: string): string {
  const d = phone.replace(/\D/g, '');
  return d.length >= 4 ? `••••••${d.slice(-4)}` : '••••';
}
