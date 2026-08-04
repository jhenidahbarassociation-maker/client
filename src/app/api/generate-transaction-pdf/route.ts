/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import puppeteer from "puppeteer";

export async function POST(req: NextRequest) {
  try {
    const { html } = await req.json();

    // Print-specific CSS for visibility and layout adjustments
    const printStyles = `
      <style>
        @media print {
          body {
            font-family: Arial, sans-serif;
            font-size: 10px;
          }
          table {
            border-collapse: collapse;
            width: 100%;
            margin-bottom: 20px;
            border-right: 1px solid #ddd !important;
          }
          th, td {
            padding: 10px;
            border: 1px solid #ddd;
            text-align: left;
            font-size: 10px;
            border-right: 1px solid #ddd !important;
             width: calc(100% / 7) !important;
          }
          th {
            background-color: #f4f4f9;
            font-weight: bold;
            font-size: 8px;
          }

          /* Ensure all rows and columns are visible */
          tr.ant-table-row {
            border-bottom: 1px solid #ddd;
          }
          td.ant-table-cell {
            padding: 8px 12px;
            border: 1px solid #ddd;
            text-align: left;
            display: table-cell !important;
          }

          /* Hide non-essential elements like buttons and dropdowns */
          .ant-btn, .ant-pagination {
            display: none !important;
          }

          /* Adjust table layout for printing */
          .ant-dropdown-trigger.ant-table-filter-trigger{
          display: none !important;
          }

          /* Hide action coluumn  */
          .ant-table-thead .ant-table-cell:last-child {
              display: none !important;!i;!;
          }
          .actioniColumn{
          display: none !important;
          }
          tbody.ant-table-tbody .ant-table-row .ant-table-cell:last-child {
              display: none !important;
          }


          /* ant design css  */
          .ant-empty-image svg {
            display: none !important;
          }

        }
      </style>
    `;

    // Launch Puppeteer
    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();

    // Inject styles and the HTML content
    const fullHtmlContent = `
      <html>
        <head>
          ${printStyles}
        </head>
        <body>
          ${html}
        </body>
      </html>
    `;
    await page.setContent(fullHtmlContent, { waitUntil: "load" });

    // Optionally set a larger viewport to capture all content
    await page.setViewport({ width: 1200, height: 2000 });

    // Generate PDF
    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: {
        top: "15mm",
        right: "15mm",
        bottom: "15mm",
        left: "15mm",
      },
    });

    await browser.close();

    // Convert the PDF buffer to base64 and return it
    const pdfBase64 = Buffer.from(pdfBuffer).toString("base64");
    return NextResponse.json({ pdf: pdfBase64 });
  } catch (error: any) {
    console.error("PDF generation error:", error);
    return new Response(error.message, { status: 500 });
  }
}
