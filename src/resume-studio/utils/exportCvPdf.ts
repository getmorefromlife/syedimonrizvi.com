import { jsPDF } from 'jspdf';
import type { CvData } from '../data/cvBuilderPresets';
import {
  DEFAULT_RESUME_STYLE,
  DENSITY_METRICS,
  FONT_SIZE_METRICS,
  RESUME_ACCENTS,
  RESUME_FONTS,
  type ResumeSectionKey,
  type ResumeStyleConfig,
} from '../data/resumeStyles';

export type PdfPageSize = 'A4' | 'Letter';
export type PdfOrientation = 'portrait' | 'landscape';

function drawHeaderWithRightDate(
  doc: jsPDF,
  pdfFont: 'helvetica' | 'times' | 'courier',
  leftText: string,
  rightText: string,
  xLeft: number,
  xRight: number,
  fontSize: number,
  lineHeight: number,
  ensureSpace: (neededPt: number) => number
): number {
  const rightTrimmed = rightText.trim();
  const minGap = 16;

  doc.setFont(pdfFont, 'normal');
  doc.setFontSize(Math.max(8, fontSize - 0.8));
  const dateWidth = rightTrimmed ? doc.getTextWidth(rightTrimmed) : 0;

  const maxLeftWidth = rightTrimmed
    ? Math.max(120, xRight - xLeft - dateWidth - minGap)
    : xRight - xLeft;

  doc.setFont(pdfFont, 'bold');
  doc.setFontSize(fontSize);
  const leftLines = doc.splitTextToSize(leftText, maxLeftWidth) as string[];
  const blockHeight = Math.max(lineHeight, leftLines.length * lineHeight);

  let nextY = ensureSpace(blockHeight + 4);

  if (rightTrimmed) {
    doc.setFont(pdfFont, 'normal');
    doc.setFontSize(Math.max(8, fontSize - 0.8));
    doc.setTextColor(71, 85, 105);
    doc.text(rightTrimmed, xRight, nextY, { align: 'right' });
  }

  doc.setFont(pdfFont, 'bold');
  doc.setFontSize(fontSize);
  doc.setTextColor(15, 23, 42);
  for (const line of leftLines) {
    doc.text(line, xLeft, nextY);
    nextY += lineHeight;
  }

  return nextY;
}

function buildCvPdfDoc(
  cv: CvData,
  pageSize: PdfPageSize,
  orientation: PdfOrientation,
  styleConfig: ResumeStyleConfig = DEFAULT_RESUME_STYLE
): jsPDF {
  const format = pageSize === 'A4' ? 'a4' : 'letter';
  const doc = new jsPDF({
    orientation,
    unit: 'pt',
    format,
  });

  const fontMeta = RESUME_FONTS.find((f) => f.id === styleConfig.font) ?? RESUME_FONTS[0];
  const accentMeta = RESUME_ACCENTS.find((a) => a.id === styleConfig.accent) ?? RESUME_ACCENTS[0];
  const density = DENSITY_METRICS[styleConfig.density];
  const sizeScale = FONT_SIZE_METRICS[styleConfig.fontSize].scale;
  const pdfFont = fontMeta.pdfFamily;
  const accentRgb = accentMeta.rgb;

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = density.pdfMargin;
  const marginTop = density.pdfMargin;
  const marginBottom = Math.max(32, density.pdfMargin - 2);
  const contentWidth = pageWidth - marginX * 2;
  const xRight = pageWidth - marginX;
  const bodySize = 9.2 * sizeScale;
  const bodyLH = bodySize * density.pdfLineMult;
  let y = marginTop;

  const ensureSpace = (neededPt: number): number => {
    if (y + neededPt > pageHeight - marginBottom) {
      doc.addPage();
      y = marginTop;
    }
    return y;
  };

  const drawWrappedText = (
    text: string,
    x: number,
    maxW: number,
    fontSize: number,
    lineHeight: number,
    fontStyle: 'normal' | 'bold' = 'normal',
    rgb: [number, number, number] = [30, 41, 59],
    align: 'left' | 'center' = 'left'
  ) => {
    doc.setFont(pdfFont, fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(rgb[0], rgb[1], rgb[2]);
    const lines = doc.splitTextToSize(text, maxW) as string[];
    const anchorX = align === 'center' ? x + maxW / 2 : x;
    for (const line of lines) {
      ensureSpace(lineHeight);
      doc.text(line, anchorX, y, align === 'center' ? { align: 'center' } : undefined);
      y += lineHeight;
    }
  };

  const drawSectionHeading = (title: string) => {
    const safeTitle = (title.trim() || 'Additional Section').toUpperCase();
    const headingSize = 9.5 * sizeScale;
    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(headingSize);
    const lines = doc.splitTextToSize(safeTitle, contentWidth - (styleConfig.template === 'modern' ? 10 : 0)) as string[];
    const lineH = headingSize * 1.25;
    ensureSpace(density.pdfGap + lines.length * lineH + 14);
    y += density.pdfGap;

    const textColor: [number, number, number] =
      styleConfig.template === 'classic' ? [15, 23, 42] : accentRgb;

    if (styleConfig.template === 'modern') {
      doc.setFillColor(accentRgb[0], accentRgb[1], accentRgb[2]);
      doc.rect(marginX, y - headingSize + 1.5, 3.5, lines.length * lineH - 1.5, 'F');
      doc.setTextColor(textColor[0], textColor[1], textColor[2]);
      for (const line of lines) {
        doc.text(line, marginX + 9, y);
        y += lineH;
      }
      y -= 4;
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.6);
      doc.line(marginX, y, xRight, y);
      y += 11;
    } else if (styleConfig.template === 'minimalist') {
      doc.setTextColor(textColor[0], textColor[1], textColor[2]);
      for (const line of lines) {
        doc.text(line, marginX + contentWidth / 2, y, { align: 'center' });
        y += lineH;
      }
      y -= 4;
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.5);
      doc.line(marginX + contentWidth * 0.2, y, xRight - contentWidth * 0.2, y);
      y += 11;
    } else {
      doc.setTextColor(15, 23, 42);
      for (const line of lines) {
        doc.text(line, marginX, y);
        y += lineH;
      }
      y -= 5;
      doc.setDrawColor(accentRgb[0], accentRgb[1], accentRgb[2]);
      doc.setLineWidth(0.9);
      doc.line(marginX, y, xRight, y);
      y += 12;
    }
  };

  const drawBulletItem = (text: string) => {
    const bulletIndent = 12;
    doc.setFont(pdfFont, 'normal');
    doc.setFontSize(bodySize);
    doc.setTextColor(30, 41, 59);
    const lines = doc.splitTextToSize(text, contentWidth - bulletIndent) as string[];
    for (let i = 0; i < lines.length; i++) {
      ensureSpace(bodyLH);
      if (i === 0) {
        doc.setTextColor(accentRgb[0], accentRgb[1], accentRgb[2]);
        doc.text('•', marginX + 2, y);
        doc.setTextColor(30, 41, 59);
      }
      doc.text(lines[i], marginX + bulletIndent, y);
      y += bodyLH;
    }
  };

  // === HEADER (supports optional EU photo slot & 3 templates) ===
  const hasPhoto = Boolean(styleConfig.showPhoto && styleConfig.photoDataUrl);
  const photoSize = 54;
  const headerAlign = styleConfig.template === 'minimalist' && !hasPhoto ? 'center' : 'left';
  const headerWidth = hasPhoto ? contentWidth - photoSize - 14 : contentWidth;
  const headerStartY = y;

  if (hasPhoto && styleConfig.photoDataUrl) {
    try {
      const imgType = styleConfig.photoDataUrl.includes('image/png') ? 'PNG' : 'JPEG';
      doc.addImage(styleConfig.photoDataUrl, imgType, xRight - photoSize, headerStartY - 12, photoSize, photoSize);
    } catch {
      // Ignore invalid image data URLs gracefully
    }
  }

  drawWrappedText(
    cv.fullName.trim() || 'Your Name',
    marginX,
    headerWidth,
    20 * sizeScale,
    23 * sizeScale,
    'bold',
    [15, 23, 42],
    headerAlign
  );

  if (cv.targetTitle.trim()) {
    drawWrappedText(
      cv.targetTitle.trim(),
      marginX,
      headerWidth,
      11 * sizeScale,
      14.5 * sizeScale,
      'bold',
      accentRgb,
      headerAlign
    );
  }

  const contactLine = [cv.locationVisa, cv.email, cv.phone, cv.linkedin]
    .map((s) => s.trim())
    .filter(Boolean)
    .join('  •  ');
  if (contactLine) {
    drawWrappedText(
      contactLine,
      marginX,
      headerWidth,
      8.8 * sizeScale,
      12.2 * sizeScale,
      'normal',
      [71, 85, 105],
      headerAlign
    );
  }

  if (hasPhoto && y < headerStartY + photoSize - 6) {
    y = headerStartY + photoSize - 6;
  }

  y += 4;
  doc.setDrawColor(accentRgb[0], accentRgb[1], accentRgb[2]);
  doc.setLineWidth(styleConfig.template === 'minimalist' ? 0.9 : 1.6);
  doc.line(marginX, y, xRight, y);
  y += 8;

  // === DYNAMIC SECTION RENDERER IN USER-DEFINED ORDER ===
  const renderSection = (key: ResumeSectionKey) => {
    switch (key) {
      case 'summary':
        if (!cv.summary.trim()) return;
        drawSectionHeading('Executive Summary');
        drawWrappedText(cv.summary.trim(), marginX, contentWidth, bodySize + 0.2, bodyLH, 'normal', [30, 41, 59]);
        y += 3;
        break;

      case 'experiences': {
        const visibleExps = cv.experiences.filter((e) => !e.hidden);
        if (visibleExps.length === 0) return;
        drawSectionHeading('Professional Experience');
        for (const exp of visibleExps) {
          const roleHeader = [exp.role.trim(), exp.company.trim()].filter(Boolean).join('  |  ');
          y = drawHeaderWithRightDate(
            doc,
            pdfFont,
            roleHeader || 'Role',
            exp.dates,
            marginX,
            xRight,
            9.8 * sizeScale,
            12.8 * sizeScale,
            ensureSpace
          );
          if (exp.location.trim()) {
            drawWrappedText(
              exp.location.trim(),
              marginX,
              contentWidth,
              8.3 * sizeScale,
              11.2 * sizeScale,
              'normal',
              [100, 116, 139]
            );
          }
          const cleanBullets = exp.bullets.map((b) => b.trim()).filter(Boolean);
          for (const bullet of cleanBullets) {
            drawBulletItem(bullet);
          }
          y += density.pdfGap * 0.65;
        }
        break;
      }

      case 'education': {
        const visibleEdu = cv.education.filter((e) => !e.hidden);
        if (visibleEdu.length === 0) return;
        drawSectionHeading('Education');
        for (const edu of visibleEdu) {
          const eduHeader = [edu.degree.trim(), edu.institution.trim()].filter(Boolean).join(' — ');
          y = drawHeaderWithRightDate(
            doc,
            pdfFont,
            eduHeader || 'Degree',
            edu.year,
            marginX,
            xRight,
            9.4 * sizeScale,
            12.4 * sizeScale,
            ensureSpace
          );
          if (edu.details?.trim()) {
            drawWrappedText(
              edu.details.trim(),
              marginX,
              contentWidth,
              8.6 * sizeScale,
              11.8 * sizeScale,
              'normal',
              [71, 85, 105]
            );
          }
          y += 4;
        }
        break;
      }

      case 'certifications': {
        const visibleCerts = cv.certifications.filter((c) => !c.hidden);
        if (visibleCerts.length === 0) return;
        drawSectionHeading('Certifications');
        for (const c of visibleCerts) {
          const certLine = `${c.name.trim()}${c.issuer.trim() ? ` — ${c.issuer.trim()}` : ''}${
            c.year.trim() ? ` (${c.year.trim()})` : ''
          }`;
          drawBulletItem(certLine);
        }
        y += 3;
        break;
      }

      case 'custom': {
        const visibleCustom = cv.customSections.filter((s) => !s.hidden);
        for (const sec of visibleCustom) {
          drawSectionHeading(sec.title || 'Additional Section');
          const cleanItems = sec.items.map((i) => i.trim()).filter(Boolean);
          for (const item of cleanItems) {
            drawBulletItem(item);
          }
          y += 3;
        }
        break;
      }

      case 'skills':
        if (!cv.skills.trim()) return;
        drawSectionHeading('Core SAP & Delivery Skills');
        drawWrappedText(cv.skills.trim(), marginX, contentWidth, bodySize, bodyLH, 'normal', [30, 41, 59]);
        break;
    }
  };

  for (const sectionKey of styleConfig.sectionOrder) {
    renderSection(sectionKey);
  }

  return doc;
}

export function exportCvToPdf(
  cv: CvData,
  pageSize: PdfPageSize,
  orientation: PdfOrientation,
  styleConfig: ResumeStyleConfig = DEFAULT_RESUME_STYLE,
  customFileName?: string
): void {
  const doc = buildCvPdfDoc(cv, pageSize, orientation, styleConfig);
  const safeName = (customFileName || cv.fullName || 'SAP_PM_Resume')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  doc.save(`${safeName || 'SAP_PM_Resume'}_${pageSize}_${orientation}.pdf`);
}

export function generateCvPdfBlob(
  cv: CvData,
  pageSize: PdfPageSize,
  orientation: PdfOrientation,
  styleConfig: ResumeStyleConfig = DEFAULT_RESUME_STYLE
): Blob {
  const doc = buildCvPdfDoc(cv, pageSize, orientation, styleConfig);
  return doc.output('blob');
}
