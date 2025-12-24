// Export functionality - Copy, Download TXT, Download PDF

class ExportManager {
    // Copy text to clipboard
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            return true;
        }
    }

    // Download as TXT file
    downloadAsTxt(text, filename = 'simplified-document.txt') {
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    // Download as PDF (using browser print)
    downloadAsPdf(content, title = 'Simplified Document') {
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${title}</title>
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              line-height: 1.8;
              padding: 40px;
              max-width: 800px;
              margin: 0 auto;
            }
            h1 { color: #1e293b; margin-bottom: 20px; }
            .section { margin-bottom: 30px; }
            .section-title { 
              font-weight: 600; 
              color: #475569; 
              margin-bottom: 10px;
              font-size: 14px;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            .content {
              background: #f8fafc;
              padding: 20px;
              border-radius: 8px;
              border-left: 4px solid #3b82f6;
            }
            .original .content { border-left-color: #ef4444; }
            .simplified .content { border-left-color: #10b981; }
            @media print {
              body { padding: 20px; }
            }
          </style>
        </head>
        <body>
          <h1>📄 ${title}</h1>
          <p style="color: #64748b; margin-bottom: 30px;">Simplified by Simplify App</p>
          ${content}
        </body>
      </html>
    `);
        printWindow.document.close();
        printWindow.print();
    }

    // Generate comparison HTML for PDF
    generateComparisonHtml(original, simplified) {
        return `
      <div class="section original">
        <div class="section-title">Original Text</div>
        <div class="content">${original}</div>
      </div>
      <div class="section simplified">
        <div class="section-title">Simplified Version</div>
        <div class="content">${simplified}</div>
      </div>
    `;
    }
}

export const exportManager = new ExportManager();
