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

    // Set HTML content
    await page.setContent(html, { waitUntil: "load" });

    // Wait for images to load
    await page.waitForSelector("img");

    // Generate PDF
    const pdfBuffer = await page.pdf({
      format: "legal",
      printBackground: true,
      margin: {
        top: "15mm",
        right: "15mm",
        bottom: "15mm",
        left: "15mm",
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
