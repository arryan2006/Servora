import { MessagingClient } from '../src/modules/notifications/messaging.client';

/** Minimal fake of IntegrationsConfigService.getConfig('msg91'). */
function clientWith(values: Record<string, string | undefined>) {
  const integrations = {
    getConfig: async () => ({ enabled: true, values }),
  } as any;
  return new MessagingClient(integrations);
}

describe('MessagingClient (WhatsApp OTP)', () => {
  const realFetch = global.fetch;
  afterEach(() => {
    global.fetch = realFetch;
  });

  it('mocks (no network) when WhatsApp is not configured', async () => {
    const fetchSpy = jest.fn();
    global.fetch = fetchSpy as any;
    const client = clientWith({ provider: 'whatsapp' }); // no token / phoneNumberId

    const r = await client.sendOtp('+91 98765 43210', '1234');

    expect(r.mock).toBe(true);
    expect(r.sent).toBe(true);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('mocks when the provider is not implemented', async () => {
    const fetchSpy = jest.fn();
    global.fetch = fetchSpy as any;
    const client = clientWith({
      provider: 'twilio',
      accessToken: 't',
      phoneNumberId: 'p',
    });

    const r = await client.sendOtp('9876543210', '1234');

    expect(r.mock).toBe(true);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('posts a WhatsApp auth-template message with the code + country-coded number', async () => {
    let captured: { url: string; init: any } | undefined;
    global.fetch = (async (url: string, init: any) => {
      captured = { url, init };
      return {
        ok: true,
        json: async () => ({ messages: [{ id: 'wamid.test' }] }),
      };
    }) as any;

    const client = clientWith({
      provider: 'whatsapp',
      accessToken: 'TOKEN',
      phoneNumberId: '123456',
      otpTemplate: 'servora_otp',
      lang: 'en',
    });

    const r = await client.sendOtp('98765 43210', '4321');

    expect(r.mock).toBe(false);
    expect(r.id).toBe('wamid.test');
    expect(captured!.url).toContain('/123456/messages');
    expect(captured!.init.headers.authorization).toBe('Bearer TOKEN');
    const body = JSON.parse(captured!.init.body);
    expect(body.to).toBe('919876543210'); // 10-digit → prefixed 91
    expect(body.template.name).toBe('servora_otp');
    // code lands in both the body param and the copy-code button param
    expect(body.template.components[0].parameters[0].text).toBe('4321');
    expect(body.template.components[1].parameters[0].text).toBe('4321');
  });

  it('throws on a non-2xx response (so callers can log/handle)', async () => {
    global.fetch = (async () => ({
      ok: false,
      status: 401,
      text: async () => 'unauthorized',
    })) as any;
    const client = clientWith({
      provider: 'whatsapp',
      accessToken: 'bad',
      phoneNumberId: '1',
    });

    await expect(client.sendOtp('9876543210', '0000')).rejects.toThrow(/401/);
  });
});
