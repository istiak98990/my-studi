
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import html2canvas from 'html2canvas';
import { RoutineItem, Note } from '../types';
import { DAYS as APP_DAYS } from '../constants';

export const generateRoutinePDF = (routine: RoutineItem[]) => {
  const doc = new jsPDF('p', 'mm', 'a4');
  const title = 'Weekly Study Routine';
  const subtitle = `Generated on ${new Date().toLocaleDateString()} | Concept by istiak`;

  const primaryColor = [79, 70, 229];

  doc.setFontSize(22);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text(title, 14, 20);

  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text(subtitle, 14, 28);

  const headers = [['Day', 'Subject/Task', 'Start Time', 'End Time']];
  const tableData = APP_DAYS.flatMap(day => {
    const dayItems = routine
      .filter(item => item.day === day)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));

    if (dayItems.length === 0) {
      return [[day, 'Free Time', '-', '-']];
    }

    return dayItems.map((item, idx) => [
      idx === 0 ? day : '',
      item.subject,
      item.startTime,
      item.endTime
    ]);
  });

  autoTable(doc, {
    startY: 40,
    head: headers,
    body: tableData,
    theme: 'grid',
    headStyles: {
      fillColor: primaryColor as any,
      textColor: [255, 255, 255],
      fontStyle: 'bold'
    },
    alternateRowStyles: {
      fillColor: [250, 250, 250]
    },
    styles: {
      fontSize: 10,
      cellPadding: 5,
      lineColor: [226, 232, 240]
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 30 },
      1: { cellWidth: 'auto' },
      2: { cellWidth: 30, halign: 'center' },
      3: { cellWidth: 30, halign: 'center' }
    },
    didDrawPage: (data) => {
      const str = 'Page ' + doc.getNumberOfPages();
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(str, data.settings.margin.left, doc.internal.pageSize.height - 10);
    }
  });

  doc.save('my-routine.pdf');
};

/**
 * Generates a high-quality PDF by capturing the HTML element as an image.
 * This ensures that Bengali fonts and all CSS styling are perfectly preserved.
 */
export const generateNotePDF = async (element: HTMLElement, title: string) => {
  try {
    const canvas = await html2canvas(element, {
      scale: 2, // High resolution
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    // If the content is longer than one A4 page, we might need multiple pages, 
    // but for a single sheet "SmartDoc", we typically fit to width.
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    
    const fileName = (title || 'document').replace(/\s+/g, '-').toLowerCase();
    pdf.save(`${fileName}.pdf`);
    return true;
  } catch (error) {
    console.error("PDF Generation Error:", error);
    return false;
  }
};
