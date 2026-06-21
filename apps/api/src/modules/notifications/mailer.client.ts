import { Injectable, Logger } from '@nestjs/common';

import { IntegrationsConfigService } from '../../config/integrations-config.service';

export interface MailAttachment {
  name: string;
  contentType: string;
  contentBase64: string;
}

export interface MailSendResult {
  sent: boolean;
  mock: boolean;
}

/**
 * Email sender via Microsoft 365 / Microsoft Graph (app-only client-credentials
 * flow). Used for invoice delivery + email OTP. Keys resolve through the
 * integrations-config service under the `email` slot (graphTenantId / graphClientId
 * / graphClientSecret / graphSender). With no config it auto-mocks (logs only) so
 * local dev runs keyless — callers fall back to a devCode.
 *
 * Setup to go live: an Entra (Azure AD) app registration with the **application**
 * permission `Mail.Send` (admin-consented), a client secret, the tenant id, and a
 * licensed sender mailbox UPN in GRAPH_SENDER.
 */
@Injectable()
export class MailerClient {
  private readonly logger = new Logger(MailerClient.name);
  private token?: { value: string; exp: number };

  constructor(private readonly integrations: IntegrationsConfigService) {}

  private async cfg() {
    const { values } = await this.integrations.getConfig('email');
    return {
      tenantId: values.graphTenantId,
      clientId: values.graphClientId,
      clientSecret: values.graphClientSecret,
      sender: values.graphSender,
    };
  }

  async isConfigured(): Promise<boolean> {
    const c = await this.cfg();
    return Boolean(c.tenantId && c.clientId && c.clientSecret && c.sender);
  }

  private async accessToken(tenantId: string, clientId: string, clientSecret: string) {
    if (this.token && this.token.exp > Date.now() + 30_000) return this.token.value;
    const res = await fetch(
      `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          client_id: clientId,
          client_secret: clientSecret,
          scope: 'https://graph.microsoft.com/.default',
          grant_type: 'client_credentials',
        }),
      },
    );
    if (!res.ok) {
      const d = await res.text().catch(() => '');
      throw new Error(`Graph token failed (${res.status}) ${d.slice(0, 200)}`);
    }
    const j = (await res.json()) as { access_token: string; expires_in?: number };
    this.token = { value: j.access_token, exp: Date.now() + (j.expires_in ?? 3600) * 1000 };
    return this.token.value;
  }

  /** Send an HTML email (optionally with attachments). Returns mock=true if email
   *  is not configured, so callers can degrade gracefully. */
  async send(
    to: string,
    subject: string,
    html: string,
    attachments: MailAttachment[] = [],
  ): Promise<MailSendResult> {
    const { tenantId, clientId, clientSecret, sender } = await this.cfg();
    if (!tenantId || !clientId || !clientSecret || !sender) {
      this.logger.warn(`Graph email not configured — mock email to ${mask(to)} (${subject})`);
      return { sent: false, mock: true };
    }
    const token = await this.accessToken(tenantId, clientId, clientSecret);
    const message = {
      subject,
      body: { contentType: 'HTML', content: html },
      toRecipients: [{ emailAddress: { address: to } }],
      attachments: attachments.map((a) => ({
        '@odata.type': '#microsoft.graph.fileAttachment',
        name: a.name,
        contentType: a.contentType,
        contentBytes: a.contentBase64,
      })),
    };
    const res = await fetch(
      `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(sender)}/sendMail`,
      {
        method: 'POST',
        headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
        body: JSON.stringify({ message, saveToSentItems: false }),
      },
    );
    if (!res.ok) {
      const d = await res.text().catch(() => '');
      throw new Error(`Graph sendMail failed (${res.status}) ${d.slice(0, 200)}`);
    }
    return { sent: true, mock: false };
  }
}

function mask(email: string): string {
  const [u, d] = email.split('@');
  if (!d) return '•••';
  return `${u.slice(0, 2)}•••@${d}`;
}
