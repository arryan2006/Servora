import { PayoutStatus } from '@prisma/client';

import { PayoutsService } from '../src/modules/payouts/payouts.service';

/** Build a PayoutsService with stubbed deps; returns spies for assertions. */
function setup(opts: {
  provider?: 'manual' | 'razorpayx';
  payout?: any;
}) {
  const queueAdd = jest.fn(async () => undefined);
  const auditRecord = jest.fn(async () => undefined);
  const notify = jest.fn(async () => undefined);
  const payoutCreate = jest.fn(async (args: any) => ({ id: 'p1', ...args.data }));
  const payoutUpdate = jest.fn(async (args: any) => ({ id: 'p1', ...args.data }));

  const prisma = {
    payout: {
      findUnique: async () => opts.payout ?? null,
      create: payoutCreate,
      update: payoutUpdate,
    },
    booking: {
      findUnique: async () => ({
        id: 'b1',
        engineer: { id: 'eng1', tier: 'bronze' },
        payment: { status: 'captured', amount: 1000 },
      }),
    },
    tierDefinition: { findUnique: async () => ({ commissionRate: 0.25 }) },
    engineerProfile: { findUnique: async () => ({ userId: 'u-eng' }) },
  };
  const config = { get: () => opts.provider ?? 'manual' };

  const svc = new PayoutsService(
    prisma as any,
    { notify } as any,
    { record: auditRecord } as any,
    config as any,
    { add: queueAdd } as any,
    {} as any,
  );
  return { svc, queueAdd, auditRecord, notify, payoutCreate, payoutUpdate };
}

describe('PayoutsService — manual payouts (no RazorpayX)', () => {
  it('queuePayout in manual mode creates a PENDING payout and enqueues NOTHING', async () => {
    const { svc, queueAdd, payoutCreate } = setup({ provider: 'manual' });
    await svc.queuePayout('b1');
    expect(queueAdd).not.toHaveBeenCalled();
    expect(payoutCreate).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ status: PayoutStatus.pending, netAmount: 750 }) }),
    );
  });

  it('queuePayout in razorpayx mode enqueues a release job (QUEUED)', async () => {
    const { svc, queueAdd, payoutCreate } = setup({ provider: 'razorpayx' });
    await svc.queuePayout('b1');
    expect(queueAdd).toHaveBeenCalledTimes(1);
    expect(payoutCreate).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ status: PayoutStatus.queued }) }),
    );
  });

  it('markPaid sets paid + paidAt + reference and notifies the engineer', async () => {
    const { svc, payoutUpdate, notify, auditRecord } = setup({
      payout: { id: 'p1', engineerId: 'eng1', netAmount: 750, status: PayoutStatus.pending },
    });
    await svc.markPaid('admin1', 'p1', 'UTR-123');
    expect(payoutUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'p1' },
        data: expect.objectContaining({
          status: PayoutStatus.paid,
          payoutReference: 'UTR-123',
          settledById: 'admin1',
          paidAt: expect.any(Date),
        }),
      }),
    );
    expect(auditRecord).toHaveBeenCalledWith(expect.objectContaining({ action: 'payout.marked_paid' }));
    expect(notify).toHaveBeenCalledWith('u-eng', 'payout_released', expect.any(Object), expect.any(Array));
  });

  it('markPaid rejects a payout that is already paid', async () => {
    const { svc } = setup({ payout: { id: 'p1', engineerId: 'eng1', netAmount: 750, status: PayoutStatus.paid } });
    await expect(svc.markPaid('admin1', 'p1')).rejects.toThrow(/already paid/i);
  });
});
