import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

export async function extractPdfText(data: Uint8Array): Promise<string> {
  const document = await getDocument({ data: Uint8Array.from(data) }).promise;
  const pages: string[] = [];

  try {
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
      const page = await document.getPage(pageNumber);
      const content = await page.getTextContent();
      pages.push(content.items.map((item) => ("str" in item ? item.str : "")).join(" "));
    }
  } finally {
    await document.destroy();
  }

  return pages.join(" ").replace(/\s+/g, " ").trim();
}