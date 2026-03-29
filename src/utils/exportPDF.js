import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

export const downloadPDF = async (resumeName = 'resume') => {
  try {
    const element =
      document.getElementById('resume-preview-source') ||
      document.getElementById('resume-preview');
    if (!element) {
      alert('Preview not found');
      return;
    }

    // Convert HTML to canvas
    const canvas = await html2canvas(element, {
      scale: 3,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: element.scrollWidth,
      height: element.scrollHeight,
    });

    // Get canvas dimensions
    const imgData = canvas.toDataURL('image/png');
    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    // Create PDF (jsPDF v4+ uses an options object)
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    let heightLeft = imgHeight;
    let position = 0;

    // Add image to PDF (handling multiple pages if needed)
    doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= 297; // A4 height in mm

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      doc.addPage();
      doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= 297;
    }

    // Save PDF
    doc.save(`${resumeName}.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Error generating PDF. Please try again.');
  }
};

export const downloadPDFSimple = (resumeName = 'resume') => {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const element = document.getElementById('resume-preview');
  
  if (!element) {
    alert('Preview not found');
    return;
  }

  const text = element.innerText;
  doc.text(text, 10, 10);
  doc.save(`${resumeName}.pdf`);
};
