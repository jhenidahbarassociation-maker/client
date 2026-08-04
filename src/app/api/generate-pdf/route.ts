/* eslint-disable @typescript-eslint/no-explicit-any */
// /app/api/generate-pdf/route.ts
import { NextRequest, NextResponse } from "next/server";
import puppeteer from "puppeteer";

export async function POST(req: NextRequest) {
  try {
    const { html } = await req.json();

    // Launch Puppeteer
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Set HTML content
    await page.setContent(html, { waitUntil: "load" });

    // Calculate the height of the content dynamically
    const contentHeight = await page.evaluate(() => {
      return document.body.scrollHeight; // Total height of the content in pixels
    });

    // Adjust PDF settings to fit content on one page
    const pdfBuffer = await page.pdf({
      width: "90mm", // Adjust width as per the ticket size
      height: `${contentHeight + 90}px`, // Adjust height as per the ticket size
      printBackground: true, // Include background graphics
      margin: {
        top: "5mm", // Minimal top margin
        right: "5mm", // Minimal right margin
        bottom: "5mm", // Minimal bottom margin
        left: "5mm", // Minimal left margin
      },
    });

    await browser.close();

    // Convert the PDF buffer to base64
    const pdfBase64 = Buffer.from(pdfBuffer).toString("base64");

    // Return PDF as base64 string
    return NextResponse.json({ pdf: pdfBase64 });
  } catch (error: any) {
    console.error("PDF generation error:", error);
    return new Response(error.message, { status: 500 });
  }
}
