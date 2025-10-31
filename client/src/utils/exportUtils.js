import jsPDF from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';

export const exportToPDF = (data) => {
  const doc = new jsPDF();
  let yPosition = 20;

  // Başlık
  doc.setFontSize(20);
  doc.text('Smart Meeting Notes', 20, yPosition);
  yPosition += 10;

  doc.setFontSize(12);
  doc.text(`Tarih: ${data.date} | Süre: ${data.duration}`, 20, yPosition);
  yPosition += 15;

  // Özet
  doc.setFontSize(16);
  doc.text('Toplantı Özeti', 20, yPosition);
  yPosition += 10;

  doc.setFontSize(11);
  const summaryLines = doc.splitTextToSize(data.summary, 170);
  doc.text(summaryLines, 20, yPosition);
  yPosition += summaryLines.length * 7 + 10;

  // Önemli Noktalar
  if (yPosition > 250) {
    doc.addPage();
    yPosition = 20;
  }

  doc.setFontSize(16);
  doc.text('Önemli Noktalar', 20, yPosition);
  yPosition += 10;

  doc.setFontSize(11);
  data.keyPoints.forEach((point, index) => {
    if (yPosition > 270) {
      doc.addPage();
      yPosition = 20;
    }
    doc.text(`${index + 1}. ${point}`, 25, yPosition);
    yPosition += 7;
  });

  yPosition += 10;

  // Aksiyon Öğeleri
  if (yPosition > 250) {
    doc.addPage();
    yPosition = 20;
  }

  doc.setFontSize(16);
  doc.text('Aksiyon Öğeleri', 20, yPosition);
  yPosition += 10;

  doc.setFontSize(11);
  data.actionItems.forEach((action, index) => {
    if (yPosition > 260) {
      doc.addPage();
      yPosition = 20;
    }
    doc.text(`${index + 1}. ${action.task}`, 25, yPosition);
    yPosition += 7;
    doc.text(`   Sorumlu: ${action.assignedTo} | Termin: ${action.deadline}`, 25, yPosition);
    yPosition += 10;
  });

  doc.save('toplanti-notlari.pdf');
};

export const exportToWord = async (data) => {
  const doc = new Document({
    sections: [{
      children: [
        new Paragraph({
          text: 'Smart Meeting Notes',
          heading: HeadingLevel.HEADING_1,
        }),
        new Paragraph({
          children: [
            new TextRun(`Tarih: ${data.date} | Süre: ${data.duration}`),
          ],
        }),
        new Paragraph({ text: '' }),
        new Paragraph({
          text: 'Toplantı Özeti',
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
          text: data.summary,
        }),
        new Paragraph({ text: '' }),
        new Paragraph({
          text: 'Önemli Noktalar',
          heading: HeadingLevel.HEADING_2,
        }),
        ...data.keyPoints.map(point => 
          new Paragraph({
            text: `• ${point}`,
          })
        ),
        new Paragraph({ text: '' }),
        new Paragraph({
          text: 'Konuşmacılar',
          heading: HeadingLevel.HEADING_2,
        }),
        ...data.speakers.map(speaker => 
          new Paragraph({
            text: `${speaker.name} - ${speaker.role} (${speaker.talkTime})`,
          })
        ),
        new Paragraph({ text: '' }),
        new Paragraph({
          text: 'Aksiyon Öğeleri',
          heading: HeadingLevel.HEADING_2,
        }),
        ...data.actionItems.map(action => 
          new Paragraph({
            text: `• ${action.task} - Sorumlu: ${action.assignedTo}, Termin: ${action.deadline}`,
          })
        ),
        new Paragraph({ text: '' }),
        new Paragraph({
          text: 'Tam Transkript',
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
          text: data.transcript,
        }),
      ],
    }],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, 'toplanti-notlari.docx');
};

export const exportToMarkdown = (data) => {
  let markdown = `# Smart Meeting Notes\n\n`;
  markdown += `**Tarih:** ${data.date} | **Süre:** ${data.duration}\n\n`;
  
  markdown += `## 📋 Toplantı Özeti\n\n`;
  markdown += `${data.summary}\n\n`;
  
  markdown += `## 🔑 Önemli Noktalar\n\n`;
  data.keyPoints.forEach((point, index) => {
    markdown += `${index + 1}. ${point}\n`;
  });
  markdown += `\n`;
  
  markdown += `## 👥 Konuşmacılar\n\n`;
  data.speakers.forEach(speaker => {
    markdown += `- **${speaker.name}** - ${speaker.role} (${speaker.talkTime})\n`;
  });
  markdown += `\n`;
  
  markdown += `## ✅ Aksiyon Öğeleri\n\n`;
  data.actionItems.forEach((action, index) => {
    markdown += `${index + 1}. **${action.task}**\n`;
    markdown += `   - Sorumlu: ${action.assignedTo}\n`;
    markdown += `   - Termin: ${action.deadline}\n\n`;
  });
  
  markdown += `## 📜 Tam Transkript\n\n`;
  markdown += `${data.transcript}\n`;

  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
  saveAs(blob, 'toplanti-notlari.md');
};
