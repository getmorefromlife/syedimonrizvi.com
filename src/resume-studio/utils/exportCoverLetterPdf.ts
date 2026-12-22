import { jsPDF } from 'jspdf';
import type { CvData } from '../data/cvBuilderPresets';

export function downloadCoverLetterPdf(
  cv: CvData,
  subject: string,
  body: string,
  companyName: string,
  pageSize: 'A4' | 'Letter' = 'A4'
): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: pageSize === 'A4' ? 'a4' : 'letter',
  });
  const margin = 52;
  const maxWidth = doc.internal.pageSize.getWidth() - margin * 2;
  let y = 56;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  doc.text(cv.fullName || 'Candidate Name', margin, y);
  y += 18;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  const contact = [cv.locationVisa, cv.email, cv.phone, cv.linkedin].filter(Boolean).join(' | ');
  if (contact) {
    const contactLines = doc.splitTextToSize(contact, maxWidth) as string[];
    for (const line of contactLines) {
      doc.text(line, margin, y);
      y += 13;
    }
  }

  y += 6;
  doc.setDrawColor(0, 112, 242);
  doc.setLineWidth(1.2);
  doc.line(margin, y, doc.internal.pageSize.getWidth() - margin, y);
  y += 24;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  const subjLines = doc.splitTextToSize(`Subject: ${subject}`, maxWidth) as string[];
  for (const line of subjLines) {
    doc.text(line, margin, y);
    y += 15;
  }
  y += 10;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(30, 41, 59);
  const bodyLines = doc.splitTextToSize(body, maxWidth) as string[];
  const pageH = doc.internal.pageSize.getHeight();
  for (const line of bodyLines) {
    if (y > pageH - margin) {
      doc.addPage();
      y = 56;
    }
    doc.text(line, margin, y);
    y += 15;
  }

  const safeName = (cv.fullName || 'Candidate').replace(/[^a-zA-Z0-9]+/g, '_');
  const safeComp = (companyName || 'Application').replace(/[^a-zA-Z0-9]+/g, '_');
  doc.save(`Cover_Letter_${safeName}_${safeComp}.pdf`);
}
