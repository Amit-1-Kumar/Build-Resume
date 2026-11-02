import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

// A4 dimensions at 96 DPI
const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;

// Capture at 3× for sharp, print-quality text
const CAPTURE_SCALE = 3;

// A4 in mm
const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;

const sanitizeFileName = (name) =>
  Array.from(
    String(name || 'resume')
      .trim()
      .replace(/[<>:"/\\|?*]/g, '_')
      .replace(/\s+/g, ' ')
  )
    .filter((char) => {
      const code = char.charCodeAt(0);
      return code >= 32 && code !== 127;
    })
    .join('')
    .slice(0, 120) || 'resume';

/** Wait for all web fonts to be loaded so text renders correctly */
const waitForFonts = async () => {
  if (document.fonts?.ready) await document.fonts.ready;
};

/**
 * Creates a full-size (zoom:1) off-screen clone of the resume element,
 * so html2canvas captures it at A4 resolution rather than the scaled preview.
 */
const createFullSizeClone = (sourceElement) => {
  const clone = sourceElement.cloneNode(true);

  Object.assign(clone.style, {
    position:  'fixed',
    top:       '0',
    left:      '-9999px',
    width:     `${A4_WIDTH_PX}px`,
    minHeight: `${A4_HEIGHT_PX}px`,
    zoom:      '1',
    transform: 'none',
    boxShadow: 'none',
    borderRadius: '0',
    overflow:  'visible',
    background: '#ffffff',
  });

  document.body.appendChild(clone);
  return clone;
};

/**
 * Capture an element to a high-DPI canvas.
 */
const captureElement = async (element) => {
  return html2canvas(element, {
    scale:           CAPTURE_SCALE,
    useCORS:         true,
    logging:         false,
    backgroundColor: '#ffffff',
    width:           element.scrollWidth,
    height:          element.scrollHeight,
    windowWidth:     element.scrollWidth,
    windowHeight:    element.scrollHeight,
    scrollX:         0,
    scrollY:         0,
    // Preserve computed styles correctly
    onclone: (clonedDoc) => {
      const all = clonedDoc.querySelectorAll('*');
      all.forEach((el) => {
        const s = el.style;
        // Ensure zoom is reset inside the clone too
        if (s.zoom && s.zoom !== '1') s.zoom = '1';
        if (s.transform && s.transform !== 'none') s.transform = 'none';
      });
    },
  });
};

/**
 * Converts a high-res canvas to a multi-page A4 PDF.
 * The canvas fills the full A4 page (template padding = margin).
 */
const canvasToA4Pdf = (canvas) => {
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit:        'mm',
    format:      'a4',
    compress:    true,
  });

  const pageW   = A4_WIDTH_MM;
  const pageH   = A4_HEIGHT_MM;

  // Scale canvas → mm so it exactly fills the A4 width
  const imgH    = (canvas.height / canvas.width) * pageW;
  const imgData = canvas.toDataURL('image/png');

  let remaining = imgH;
  let yOffset   = 0; // how many mm of image have already been placed

  while (remaining > 0.01) {
    if (yOffset > 0) pdf.addPage();

    // Position the image so the current slice starts at the top of the page
    pdf.addImage(
      imgData,
      'PNG',
      0,           // x
      -yOffset,    // y  (negative = we've scrolled past this many mm)
      pageW,
      imgH,
      undefined,
      'FAST'
    );

    yOffset   += pageH;
    remaining -= pageH;
  }

  return pdf;
};

// ─── Public API ──────────────────────────────────────────────────────────────

export const downloadPDF = async (resumeName = 'resume') => {
  const safeName = sanitizeFileName(resumeName);

  // Prefer the source element (un-scaled template HTML)
  const source =
    document.getElementById('resume-preview-source') ||
    document.getElementById('resume-preview');

  if (!source) {
    alert('Resume preview not found. Please navigate to the Preview page first.');
    return false;
  }

  // Loading overlay
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position:fixed;inset:0;background:rgba(0,0,0,.55);
    display:flex;align-items:center;justify-content:center;
    z-index:99999;color:#fff;font-family:system-ui,sans-serif;font-size:16px;
  `;
  overlay.innerHTML = `
    <div style="text-align:center">
      <div style="width:44px;height:44px;border:4px solid rgba(255,255,255,.3);
        border-top-color:#fff;border-radius:50%;animation:spin .9s linear infinite;
        margin:0 auto 14px"></div>
      <div>Generating PDF…</div>
    </div>
    <style>@keyframes spin{to{transform:rotate(360deg)}}</style>
  `;
  document.body.appendChild(overlay);

  let clone = null;
  try {
    await waitForFonts();

    // 1. Render the resume at full A4 size off-screen
    clone = createFullSizeClone(source);

    // Let the browser lay out the clone before capturing
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    // 2. Capture at 3× pixel density
    const canvas = await captureElement(clone);

    // 3. Build multi-page A4 PDF
    const pdf = canvasToA4Pdf(canvas);

    // 4. Save
    pdf.save(`${safeName}.pdf`);
    return true;
  } catch (err) {
    console.error('[exportPDF] Failed:', err);
    alert('Failed to generate PDF. Please try again.');
    return false;
  } finally {
    if (clone) document.body.removeChild(clone);
    document.body.removeChild(overlay);
  }
};

// Simple text-only fallback (kept for compatibility)
export const downloadPDFSimple = (resumeName = 'resume') => {
  const doc  = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const el   = document.getElementById('resume-preview');
  if (!el) { alert('Preview not found'); return; }
  doc.text(el.innerText, 10, 10);
  doc.save(`${sanitizeFileName(resumeName)}.pdf`);
};
