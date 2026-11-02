import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const MM_PER_INCH = 25.4;
const DEFAULT_MARGIN_INCHES = 0.5;
const DEFAULT_MAX_FILE_SIZE_BYTES = 4 * 1024 * 1024;
const DEFAULT_PDF_COMPRESSION_PRESETS = [
  { scaleRatio: 1, imageQuality: 0.92 },
  { scaleRatio: 0.85, imageQuality: 0.88 },
  { scaleRatio: 0.72, imageQuality: 0.84 },
  { scaleRatio: 0.6, imageQuality: 0.8 },
  { scaleRatio: 0.5, imageQuality: 0.76 },
  { scaleRatio: 0.4, imageQuality: 0.72 },
  { scaleRatio: 0.3, imageQuality: 0.68 },
  { scaleRatio: 0.22, imageQuality: 0.6 },
];

export class ResumeExporter {
  constructor() {
    this.defaultOptions = {
      format: 'a4',
      quality: 0.95,
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      marginInches: DEFAULT_MARGIN_INCHES,
      maxFileSizeBytes: DEFAULT_MAX_FILE_SIZE_BYTES,
      pdfCompressionPresets: DEFAULT_PDF_COMPRESSION_PRESETS,
    };
  }

  async exportToPDF(element, filename = 'resume.pdf', options = {}) {
    try {
      const exportOptions = { ...this.defaultOptions, ...options };
      
      // Show loading state
      this.showLoadingState(true);

      // Create canvas from the element
      const canvas = await html2canvas(element, {
        scale: exportOptions.scale,
        useCORS: exportOptions.useCORS,
        allowTaint: exportOptions.allowTaint,
        backgroundColor: exportOptions.backgroundColor,
        width: element.scrollWidth,
        height: element.scrollHeight,
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight
      });

      const marginMm = this.toMillimeters(exportOptions.marginInches);
      const maxFileSizeBytes = Number.isFinite(Number(exportOptions.maxFileSizeBytes))
        ? Number(exportOptions.maxFileSizeBytes)
        : DEFAULT_MAX_FILE_SIZE_BYTES;
      const compressionPresets =
        Array.isArray(exportOptions.pdfCompressionPresets) && exportOptions.pdfCompressionPresets.length > 0
          ? exportOptions.pdfCompressionPresets
          : DEFAULT_PDF_COMPRESSION_PRESETS;
      let selectedPdf = null;

      for (const preset of compressionPresets) {
        const candidateCanvas = this.createScaledCanvas(canvas, preset.scaleRatio);
        const candidatePdf = this.createPdfFromCanvas(candidateCanvas, {
          format: exportOptions.format,
          marginMm,
          imageQuality: preset.imageQuality,
        });
        selectedPdf = candidatePdf;

        if (candidatePdf.sizeBytes <= maxFileSizeBytes) {
          break;
        }
      }

      if (!selectedPdf || selectedPdf.sizeBytes > maxFileSizeBytes) {
        this.showLoadingState(false);
        throw new Error('Unable to keep the exported PDF under 4 MB. Please reduce content and try again.');
      }

      selectedPdf.pdf.save(filename);
      
      this.showLoadingState(false);
      return { success: true, filename, sizeBytes: selectedPdf.sizeBytes };
    } catch (error) {
      console.error('Error exporting to PDF:', error);
      this.showLoadingState(false);
      throw error;
    }
  }

  async exportToPNG(element, filename = 'resume.png', options = {}) {
    try {
      const exportOptions = { ...this.defaultOptions, ...options };
      
      this.showLoadingState(true);

      const canvas = await html2canvas(element, {
        scale: exportOptions.scale,
        useCORS: exportOptions.useCORS,
        allowTaint: exportOptions.allowTaint,
        backgroundColor: exportOptions.backgroundColor
      });

      // Convert to blob and download
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);
      }, 'image/png', exportOptions.quality);

      this.showLoadingState(false);
      return { success: true, filename };
    } catch (error) {
      console.error('Error exporting to PNG:', error);
      this.showLoadingState(false);
      throw error;
    }
  }

  toMillimeters(inches) {
    const parsedInches = Number(inches);
    const safeInches = Number.isFinite(parsedInches) ? parsedInches : DEFAULT_MARGIN_INCHES;
    return Math.max(0, safeInches) * MM_PER_INCH;
  }

  createScaledCanvas(sourceCanvas, scaleRatio) {
    if (!sourceCanvas || scaleRatio >= 0.999) {
      return sourceCanvas;
    }

    const nextWidth = Math.max(1, Math.floor(sourceCanvas.width * scaleRatio));
    const nextHeight = Math.max(1, Math.floor(sourceCanvas.height * scaleRatio));

    const resizedCanvas = document.createElement('canvas');
    resizedCanvas.width = nextWidth;
    resizedCanvas.height = nextHeight;

    const resizedContext = resizedCanvas.getContext('2d');
    if (!resizedContext) {
      return sourceCanvas;
    }

    resizedContext.fillStyle = '#ffffff';
    resizedContext.fillRect(0, 0, nextWidth, nextHeight);
    resizedContext.drawImage(sourceCanvas, 0, 0, nextWidth, nextHeight);
    return resizedCanvas;
  }

  createPdfFromCanvas(canvas, { format = 'a4', marginMm = 0, imageQuality = 0.9 } = {}) {
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format,
      compress: true,
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const contentWidth = Math.max(1, pageWidth - marginMm * 2);
    const contentHeight = Math.max(1, pageHeight - marginMm * 2);
    const imgData = canvas.toDataURL('image/jpeg', imageQuality);
    const imgWidth = contentWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'JPEG', marginMm, marginMm + position, imgWidth, imgHeight, undefined, 'FAST');
    heightLeft -= contentHeight;

    while (heightLeft > 0.01) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', marginMm, marginMm + position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= contentHeight;
    }

    const pdfBuffer = pdf.output('arraybuffer');
    const sizeBytes = pdfBuffer.byteLength;

    return { pdf, sizeBytes };
  }

  printResume(element) {
    try {
      // Create a new window for printing
      const printWindow = window.open('', '_blank');
      
      // Get the HTML content
      const elementHTML = element.outerHTML;
      
      // Create a complete HTML document with print styles
      const printDocument = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Resume</title>
          <style>
            @page {
              margin: 0.5in;
              size: A4;
            }
            
            body {
              margin: 0;
              padding: 0;
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            
            * {
              box-sizing: border-box;
            }
            
            @media print {
              body {
                margin: 0;
              }
              
              .no-print {
                display: none !important;
              }
            }
          </style>
        </head>
        <body>
          ${elementHTML}
          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
                window.close();
              }, 500);
            };
          </script>
        </body>
        </html>
      `;
      
      printWindow.document.write(printDocument);
      printWindow.document.close();
      
      return { success: true };
    } catch (error) {
      console.error('Error printing resume:', error);
      throw error;
    }
  }

  showLoadingState(show) {
    // Create or remove loading overlay
    let loadingOverlay = document.getElementById('resume-export-loading');
    
    if (show) {
      if (!loadingOverlay) {
        loadingOverlay = document.createElement('div');
        loadingOverlay.id = 'resume-export-loading';
        loadingOverlay.style.cssText = `
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          color: white;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 16px;
        `;
        
        loadingOverlay.innerHTML = `
          <div style="text-align: center;">
            <div style="
              width: 40px;
              height: 40px;
              border: 4px solid #f3f4f6;
              border-top: 4px solid #3b82f6;
              border-radius: 50%;
              animation: spin 1s linear infinite;
              margin: 0 auto 16px auto;
            "></div>
            <div>Exporting resume...</div>
          </div>
          <style>
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          </style>
        `;
        
        document.body.appendChild(loadingOverlay);
      }
    } else {
      if (loadingOverlay) {
        loadingOverlay.remove();
      }
    }
  }

  // Method to validate export quality
  async validateExport(element) {
    try {
      const canvas = await html2canvas(element, {
        scale: 1,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      });

      const width = canvas.width;
      const height = canvas.height;
      
      // Standard A4 dimensions at 96 DPI
      const expectedWidth = 794; // A4 width in pixels at 96 DPI
      const expectedHeight = 1123; // A4 height in pixels at 96 DPI
      
      return {
        isValid: Math.abs(width - expectedWidth) < 50 && Math.abs(height - expectedHeight) < 50,
        dimensions: { width, height },
        expectedDimensions: { width: expectedWidth, height: expectedHeight }
      };
    } catch (error) {
      console.error('Error validating export:', error);
      return { isValid: false, error: error.message };
    }
  }
}

export const resumeExporter = new ResumeExporter();
