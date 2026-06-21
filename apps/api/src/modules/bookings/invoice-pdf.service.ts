import { Injectable } from '@nestjs/common';
import PDFDocument from 'pdfkit';

export interface InvoiceData {
  invoiceNo: string;
  service: string;
  addons: { name: string; price: number }[];
  engineer: string | null;
  company: string | null;
  subtotal: number;
  discount: number;
  gstRate: number;
  gst: number;
  total: number;
  timeTakenMin: number | null;
  completedAt: Date | null;
  createdAt: Date;
}

const inr = (n: number) => `Rs. ${Math.round(n).toLocaleString('en-IN')}`;
const fmtDate = (d: Date | null) =>
  d ? new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '—';

/** Generates a simple A4 tax-invoice PDF (GST line + time taken) as a Buffer. */
@Injectable()
export class InvoicePdfService {
  generate(inv: InvoiceData): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const doc = new PDFDocument({ size: 'A4', margin: 50 });
      const chunks: Buffer[] = [];
      doc.on('data', (c) => chunks.push(c as Buffer));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      // Header
      doc.fontSize(22).fillColor('#0F172A').text('Servoras', { continued: false });
      doc.fontSize(10).fillColor('#64748B').text('Tax Invoice');
      doc.moveDown(0.5);
      doc.fillColor('#0F172A').fontSize(10);
      doc.text(`Invoice No: ${inv.invoiceNo}`);
      doc.text(`Date: ${fmtDate(inv.completedAt ?? inv.createdAt)}`);
      if (inv.company) doc.text(`Billed to: ${inv.company}`);
      if (inv.engineer) doc.text(`Engineer: ${inv.engineer}`);
      if (inv.timeTakenMin != null) doc.text(`Time taken: ${inv.timeTakenMin} min`);
      doc.moveDown(1);

      // Line items
      const line = (label: string, value: string, bold = false) => {
        doc.font(bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(11).fillColor('#0F172A');
        const y = doc.y;
        doc.text(label, 50, y, { width: 350 });
        doc.text(value, 400, y, { width: 100, align: 'right' });
        doc.moveDown(0.4);
      };

      doc.font('Helvetica-Bold').fontSize(12).text('Service');
      doc.moveDown(0.3);
      line(inv.service, inr(inv.subtotal - inv.addons.reduce((s, a) => s + a.price, 0)));
      inv.addons.forEach((a) => line(`+ ${a.name}`, inr(a.price)));
      doc.moveDown(0.3);
      doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#E2E8F0').stroke();
      doc.moveDown(0.4);

      line('Subtotal', inr(inv.subtotal));
      if (inv.discount > 0) line('Discount', `- ${inr(inv.discount)}`);
      line(`GST (${inv.gstRate}%)`, inr(inv.gst));
      doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#E2E8F0').stroke();
      doc.moveDown(0.4);
      line('Total Paid', inr(inv.total), true);

      doc.moveDown(2);
      doc.font('Helvetica').fontSize(9).fillColor('#94A3B8');
      doc.text('This is a system-generated invoice. GST charged as per applicable rate.', { align: 'center' });

      doc.end();
    });
  }
}
