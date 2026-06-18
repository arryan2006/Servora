-- AlterTable
ALTER TABLE "Payout" ADD COLUMN     "paidAt" TIMESTAMP(3),
ADD COLUMN     "payoutReference" TEXT,
ADD COLUMN     "settledById" TEXT;

