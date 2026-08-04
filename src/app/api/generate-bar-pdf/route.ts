import { NextRequest, NextResponse } from "next/server";
import puppeteer from "puppeteer";

export async function POST(req: NextRequest) {
  try {
    const { html } = await req.json();

    // Launch Puppeteer with the executable path from environment variables
    const browser = await puppeteer.launch({
      executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || undefined,
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();

    // Set HTML content without waiting for images to load
    await page.setContent(html, { waitUntil: "domcontentloaded" }); // waitUntil: 'domcontentloaded' skips waiting for images

    // Inject custom CSS to hide elements with the "printButton" class
    await page.addStyleTag({
      content: `.printButton { display: none !important; }`,
    });

    // Generate PDF with specific size (1.5 inches x 1.5 inches)
    const pdfBuffer = await page.pdf({
      width: "1.5in", // Set width to 1.5 inches
      height: "1.5in", // Set height to 1.5 inches
      printBackground: true,
      margin: {
        top: "0in",
        right: "0in",
        bottom: "0in",
        left: "0in",
      },
    });

    await browser.close();

    // Convert the PDF buffer to base64
    const pdfBase64 = Buffer.from(pdfBuffer).toString("base64");

    return NextResponse.json({ pdf: pdfBase64 });
  } catch (error: any) {
    console.error("PDF generation error:", error);
    return new Response(error.message, { status: 500 });
  }
}
