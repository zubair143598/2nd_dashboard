import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

export async function generateCertificatePdf(student) {
  const templateBytes = await fetch("/templates/iosh.pdf").then((res) =>
    res.arrayBuffer()
  );

  const pdfDoc = await PDFDocument.load(templateBytes);
  const page = pdfDoc.getPages()[0];

  const normalFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const black = rgb(0, 0, 0);

  // -------------------------
  // CENTERED STUDENT NAME
  // -------------------------
  const nameText = student.studentName || "";
  const nameFontSize = 32;

  // Get page width
  const pageWidth = page.getWidth();

  // Calculate text width
  const textWidth = boldFont.widthOfTextAtSize(
    nameText,
    nameFontSize
  );

  // Calculate centered X position
  const centerX = (pageWidth - textWidth) / 2;

  // Draw centered name
  page.drawText(nameText, {
    x: centerX,
    y: 570,
    size: nameFontSize,
    font: boldFont,
    color: black,
  });

  // -------------------------
  // REFERENCE NUMBER (12px)
  // -------------------------
  page.drawText(student.referenceNumber || "", {
    x: 444,
    y: 75,
    size: 10,
    font: normalFont,
    color: black,
  });

const formatDate = (dateString) => {
  const date = new Date(dateString);

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

page.drawText(
  formatDate(student.issueDate),
  {
    x: 383,
    y: 50,
    size: 10,
    font: normalFont,
    color: black,
  }
);

  const pdfBytes = await pdfDoc.save();

  const blob = new Blob([pdfBytes], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `${student.studentName}-certificate.pdf`;
  document.body.appendChild(a);
  a.click();

  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
