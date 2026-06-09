import { jsPDF } from 'jspdf';

export const exportToPDF = (content, topic, platform) => {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const maxWidth = pageWidth - margin * 2;

  doc.setFillColor(10, 10, 20);
  doc.rect(0, 0, pageWidth, 40, 'F');

  doc.setTextColor(168, 85, 247);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('ContentAI Studio', margin, 18);

  doc.setTextColor(200, 200, 200);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, margin, 28);
  doc.text(`Platform: ${platform}`, margin, 35);

  doc.setFillColor(20, 20, 35);
  doc.rect(0, 40, pageWidth, 20, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(topic, margin, 54);

  doc.setTextColor(60, 60, 80);
  doc.setDrawColor(60, 60, 80);
  doc.line(margin, 62, pageWidth - margin, 62);

  doc.setTextColor(50, 50, 60);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');

  const lines = doc.splitTextToSize(content, maxWidth);
  let y = 72;
  const lineHeight = 6;
  const pageHeight = doc.internal.pageSize.getHeight();

  lines.forEach((line) => {
    if (y + lineHeight > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
    doc.setTextColor(220, 220, 230);
    doc.text(line, margin, y);
    y += lineHeight;
  });

  doc.save(`${platform}_${topic.slice(0, 20).replace(/\s+/g, '_')}.pdf`);
};
