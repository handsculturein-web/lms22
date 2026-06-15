import { jsPDF } from 'jspdf';
import { INSTITUTE } from './constants';

export function generateCertificatePDF({ studentName, courseName, completionDate, certificateId }) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const w = doc.internal.pageSize.getWidth();
  const h = doc.internal.pageSize.getHeight();

  doc.setFillColor(7, 26, 56);
  doc.rect(0, 0, w, h, 'F');

  doc.setDrawColor(200, 212, 232);
  doc.setLineWidth(1.5);
  doc.rect(10, 10, w - 20, h - 20, 'S');
  doc.setLineWidth(0.5);
  doc.rect(14, 14, w - 28, h - 28, 'S');

  doc.setTextColor(200, 212, 232);
  doc.setFontSize(14);
  doc.text(INSTITUTE.shortName, w / 2, 30, { align: 'center' });

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(28);
  doc.text('Certificate of Completion', w / 2, 48, { align: 'center' });

  doc.setFontSize(12);
  doc.setTextColor(200, 212, 232);
  doc.text('This is to certify that', w / 2, 68, { align: 'center' });

  doc.setFontSize(26);
  doc.setTextColor(255, 255, 255);
  doc.text(studentName, w / 2, 85, { align: 'center' });

  doc.setFontSize(12);
  doc.setTextColor(200, 212, 232);
  doc.text('has successfully completed the course', w / 2, 100, { align: 'center' });

  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text(courseName, w / 2, 115, { align: 'center' });

  doc.setFontSize(11);
  doc.setTextColor(200, 212, 232);
  doc.text(`Completion Date: ${completionDate}`, w / 2, 135, { align: 'center' });
  doc.text(`${INSTITUTE.name} — ${INSTITUTE.location}`, w / 2, 145, { align: 'center' });
  doc.text(`Certificate ID: ${certificateId}`, w / 2, 155, { align: 'center' });

  doc.setDrawColor(200, 212, 232);
  doc.line(w / 2 - 40, 170, w / 2 + 40, 170);
  doc.setFontSize(10);
  doc.text('Authorized Signature', w / 2, 178, { align: 'center' });

  return doc;
}

export function generateReceiptPDF({ receiptNo, studentName, amount, paymentDate, description, feeBalance }) {
  const doc = new jsPDF({ unit: 'mm', format: 'a5' });
  const w = doc.internal.pageSize.getWidth();

  doc.setFillColor(15, 45, 94);
  doc.rect(0, 0, w, 35, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text(INSTITUTE.shortName, 14, 15);
  doc.setFontSize(9);
  doc.text(INSTITUTE.name, 14, 22);
  doc.text(`${INSTITUTE.location} | Fee Receipt`, 14, 28);

  doc.setTextColor(30, 41, 59);
  doc.setFontSize(14);
  doc.text('Payment Receipt', 14, 48);

  doc.setFontSize(10);
  const lines = [
    ['Receipt No:', receiptNo],
    ['Student:', studentName],
    ['Date:', paymentDate],
    ['Description:', description || 'Fee Payment'],
    ['Amount Paid:', `Rs. ${Number(amount).toLocaleString('en-PK')}`],
    ['Remaining Balance:', `Rs. ${Number(feeBalance).toLocaleString('en-PK')}`],
  ];

  let y = 58;
  lines.forEach(([label, value]) => {
    doc.setFont(undefined, 'bold');
    doc.text(label, 14, y);
    doc.setFont(undefined, 'normal');
    doc.text(String(value), 55, y);
    y += 8;
  });

  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('This is a computer-generated receipt. No signature required.', 14, y + 10);

  return doc;
}

export function downloadPDF(doc, filename) {
  doc.save(filename);
}
