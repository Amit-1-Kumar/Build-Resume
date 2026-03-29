import React, { useRef, useState } from 'react';
import { getTemplate } from './templates';
import { resumeExporter } from '../../utils/resumeExport';

export default function ResumePreview({ data, templateName = 'modern' }) {
  const resumeRef = useRef(null);
  const [isExporting, setIsExporting] = useState(false);
  
  const Template = getTemplate(templateName);

  const handleExportPDF = async () => {
    if (!resumeRef.current) return;
    
    setIsExporting(true);
    try {
      await resumeExporter.exportToPDF(
        resumeRef.current, 
        `resume-${data?.personal?.name || 'document'}.pdf`
      );
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPNG = async () => {
    if (!resumeRef.current) return;
    
    setIsExporting(true);
    try {
      await resumeExporter.exportToPNG(
        resumeRef.current, 
        `resume-${data?.personal?.name || 'document'}.png`
      );
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export PNG. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    if (!resumeRef.current) return;
    
    try {
      resumeExporter.printResume(resumeRef.current);
    } catch (error) {
      console.error('Print failed:', error);
      alert('Failed to open print dialog. Please try again.');
    }
  };

  const handleValidateExport = async () => {
    if (!resumeRef.current) return;
    
    try {
      const validation = await resumeExporter.validateExport(resumeRef.current);
      if (validation.isValid) {
        alert('Resume export validation passed!');
      } else {
        alert(`Export validation failed. Dimensions: ${validation.dimensions.width}x${validation.dimensions.height}, Expected: ~${validation.expectedDimensions.width}x${validation.expectedDimensions.height}`);
      }
    } catch (error) {
      console.error('Validation failed:', error);
      alert('Failed to validate export. Please try again.');
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      gap: '20px', 
      padding: '20px',
      backgroundColor: '#f8fafc',
      minHeight: '100vh'
    }}>
      {/* Sidebar with controls */}
      <div style={{ 
        width: '300px', 
        flexShrink: 0 
      }}>
        <div style={{
          padding: '16px',
          backgroundColor: '#f8fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{
            margin: '0 0 12px 0',
            fontSize: '14px',
            fontWeight: 600,
            color: '#1f2937',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Export Options
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button
              onClick={handleExportPDF}
              disabled={isExporting}
              style={{
                padding: '10px 16px',
                backgroundColor: isExporting ? '#94a3b8' : '#3b82f6',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                cursor: isExporting ? 'not-allowed' : 'pointer',
                fontSize: '14px',
                fontWeight: 500,
                transition: 'background-color 0.2s ease'
              }}
            >
              {isExporting ? 'Exporting...' : 'Export as PDF'}
            </button>
            
            <button
              onClick={handleExportPNG}
              disabled={isExporting}
              style={{
                padding: '10px 16px',
                backgroundColor: isExporting ? '#94a3b8' : '#10b981',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                cursor: isExporting ? 'not-allowed' : 'pointer',
                fontSize: '14px',
                fontWeight: 500,
                transition: 'background-color 0.2s ease'
              }}
            >
              {isExporting ? 'Exporting...' : 'Export as PNG'}
            </button>
            
            <button
              onClick={handlePrint}
              style={{
                padding: '10px 16px',
                backgroundColor: '#6366f1',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 500,
                transition: 'background-color 0.2s ease'
              }}
            >
              Print Resume
            </button>
            
            <button
              onClick={handleValidateExport}
              style={{
                padding: '10px 16px',
                backgroundColor: '#f59e0b',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 500,
                transition: 'background-color 0.2s ease'
              }}
            >
              Validate Export
            </button>
          </div>
        </div>

        <div style={{
          marginTop: '20px',
          padding: '16px',
          backgroundColor: '#ffffff',
          borderRadius: '8px',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{
            margin: '0 0 12px 0',
            fontSize: '14px',
            fontWeight: 600,
            color: '#1f2937',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            ATS Optimization Tips
          </h3>
          <ul style={{
            margin: 0,
            paddingLeft: '16px',
            fontSize: '12px',
            color: '#64748b',
            lineHeight: '1.5'
          }}>
            <li>Use standard section headers</li>
            <li>Avoid tables and columns</li>
            <li>Use simple fonts</li>
            <li>Include relevant keywords</li>
            <li>Save as PDF for best results</li>
          </ul>
        </div>
      </div>

      {/* Resume Preview */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
        <div style={{
          width: '100%',
          maxWidth: '8.5in',
          backgroundColor: '#ffffff',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          borderRadius: '8px',
          overflow: 'hidden'
        }}>
          <div 
            ref={resumeRef}
            style={{
              transform: 'scale(0.75)',
              transformOrigin: 'top center',
              width: '133.33%', // Compensate for scale
              marginBottom: '-33.33%' // Compensate for scale
            }}
          >
            <Template data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}
