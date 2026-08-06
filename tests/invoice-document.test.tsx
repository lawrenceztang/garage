import React from "react";
import { createCanvas } from "@napi-rs/canvas";
import { renderToBuffer } from "@react-pdf/renderer";
import { getDocument, OPS } from "pdfjs-dist/legacy/build/pdf.mjs";
import type { TextItem, TextMarkedContent } from "pdfjs-dist/types/src/display/api";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { InvoiceDocument } from "@/components/invoice-document";
import type { GarageListing } from "@/lib/types";

const listing: GarageListing = {
  id: "d61b764a-32ca-4c2a-974b-bb754857691e",
  secondaryId: 482901,
  status: "ACTIVE",
  listingTitle: "2018 Atlas Freightliner 4x4 Pumper",
  listingDescription: [
    "Well-maintained pumper available after a planned fleet rotation.",
    "This apparatus combines a commercial four-door chassis with a non-corrosive body, a high-capacity pump, and equipment storage for first-response service.",
    "Chassis & Body",
    [
      "Freightliner four-door commercial chassis",
      "Automatic transmission",
      "Seating for five crew members",
      "Aluminum body with roll-up compartment doors",
      "LED scene and warning light package",
      "Heated mirrors and rear-view camera",
    ].join("\n"),
    "Tank & Pump",
    [
      "1,000-gallon polypropylene water tank",
      "1,500 GPM single-stage pump",
      "Foam system with integrated tank",
      "Driver-side pump controls",
      "Multiple pre-connected attack lines",
      "Electronic tank level indicators",
    ].join("\n"),
    "Compartments & Equipment",
    [
      "Full-depth rescue compartments",
      "Adjustable shelving and slide-out trays",
      "Ground ladder storage",
      "Hard suction hose storage",
      "SCBA bottle brackets",
      "Rear access ladder and work lights",
    ].join("\n"),
    "Service Notes",
    [
      "Annual pump service completed",
      "Maintenance records available for review",
      "Vehicle remains in service until sold",
      "Final inspection is encouraged before purchase",
    ].join("\n"),
  ].join("\n\n"),
  sellingPrice: 248_500,
  itemAge: 2018,
  itemBrand: "Freightliner",
  isAuction: false,
  isPickupAvailable: true,
  tags: [],
  address: { state: "PA" },
  category: {
    name: "Engines and Pumpers",
    slug: "engines-and-pumpers",
    industry: "FIRE",
  },
  listingImages: [],
};

function makeTestHero() {
  const canvas = createCanvas(960, 540);
  const context = canvas.getContext("2d");

  context.fillStyle = "#dfe7e8";
  context.fillRect(0, 0, 960, 540);
  context.fillStyle = "#d94332";
  context.fillRect(115, 205, 575, 175);
  context.fillStyle = "#b72e22";
  context.fillRect(690, 250, 145, 130);
  context.fillStyle = "#f5f2e9";
  context.fillRect(155, 235, 170, 75);
  context.fillRect(350, 235, 170, 75);
  context.fillStyle = "#20231f";
  context.beginPath();
  context.arc(260, 390, 58, 0, Math.PI * 2);
  context.arc(720, 390, 58, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#f5f2e9";
  context.beginPath();
  context.arc(260, 390, 25, 0, Math.PI * 2);
  context.arc(720, 390, 25, 0, Math.PI * 2);
  context.fill();

  return `data:image/png;base64,${canvas.toBuffer("image/png").toString("base64")}`;
}

function isPositionedText(value: TextItem | TextMarkedContent): value is TextItem {
  return "str" in value;
}

function rounded(value: number) {
  return Math.round(value * 10) / 10;
}

describe("InvoiceDocument", () => {
  let bytes: Uint8Array;
  let loadingTask: ReturnType<typeof getDocument>;
  let pdf: Awaited<ReturnType<typeof getDocument>["promise"]>;

  beforeAll(async () => {
    const document = React.createElement(InvoiceDocument, {
      listing,
      heroImage: makeTestHero(),
      issuedAt: "2026-08-05T12:00:00.000Z",
    });
    const buffer = await renderToBuffer(
      document as unknown as Parameters<typeof renderToBuffer>[0],
    );

    bytes = Uint8Array.from(buffer);
    loadingTask = getDocument({
      // PDF.js transfers this ArrayBuffer to its worker, so give it a copy and
      // retain `bytes` for the independent file-validity assertions below.
      data: Uint8Array.from(bytes),
      standardFontDataUrl: new URL(
        "../node_modules/pdfjs-dist/standard_fonts/",
        import.meta.url,
      ).href,
      useSystemFonts: true,
    });
    pdf = await loadingTask.promise;
  });

  afterAll(async () => {
    await loadingTask?.destroy();
  });

  it("creates a valid, board-ready Letter PDF with all required content", async () => {
    expect(new TextDecoder().decode(bytes.slice(0, 5))).toBe("%PDF-");
    expect(bytes.byteLength).toBeGreaterThan(12_000);
    expect(pdf.numPages).toBeGreaterThanOrEqual(2);
    expect(pdf.numPages).toBeLessThanOrEqual(4);

    const textByPage: string[] = [];
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const viewport = page.getViewport({ scale: 1 });
      expect(viewport.width).toBeCloseTo(612, 2);
      expect(viewport.height).toBeCloseTo(792, 2);

      const content = await page.getTextContent();
      textByPage.push(
        content.items
          .filter(isPositionedText)
          .map((item) => item.str)
          .join(" "),
      );
    }

    const text = textByPage.join(" ");
    expect(text).toContain("2018 Atlas Freightliner 4x4 Pumper");
    expect(text).toContain("$248,500");
    expect(text).toContain("GRG-482901");
    expect(text).toContain("1,500 GPM single-stage pump");
    expect(text).toContain("Listing description");
    expect(text.replace(/\s+/g, "")).not.toContain("PROFORMA");
  });

  it("keeps the first-page layout inside the printable area", async () => {
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 1 });
    const content = await page.getTextContent();
    const positionedText = content.items.filter(isPositionedText);

    for (const item of positionedText) {
      const left = item.transform[4];
      const right = left + item.width;
      const baseline = item.transform[5];

      expect(left, `left edge of “${item.str}”`).toBeGreaterThanOrEqual(44);
      expect(right, `right edge of “${item.str}”`).toBeLessThanOrEqual(568);
      expect(baseline, `baseline of “${item.str}”`).toBeGreaterThanOrEqual(22);
      expect(baseline, `baseline of “${item.str}”`).toBeLessThanOrEqual(757);
    }

    const layout = positionedText
      .filter((item) => item.str.trim())
      .map((item) => ({
        text: item.str,
        left: rounded(item.transform[4]),
        top: rounded(viewport.height - item.transform[5]),
        width: rounded(item.width),
        height: rounded(item.height),
      }));

    expect(layout).toMatchSnapshot();
  });

  it("renders a balanced first page with the listing image and Garage-orange accents", async () => {
    const page = await pdf.getPage(1);
    const operatorList = await page.getOperatorList();
    const imageOperations = operatorList.fnArray.filter(
      (operation) =>
        operation === OPS.paintImageXObject || operation === OPS.paintInlineImageXObject,
    );
    expect(imageOperations.length).toBeGreaterThan(0);

    const viewport = page.getViewport({ scale: 1 });
    const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
    await page.render({
      canvas: canvas as unknown as HTMLCanvasElement,
      viewport,
    }).promise;

    const context = canvas.getContext("2d");
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let nonPaperPixels = 0;
    let darkPixels = 0;
    let orangePixels = 0;

    for (let index = 0; index < pixels.length; index += 4) {
      const red = pixels[index];
      const green = pixels[index + 1];
      const blue = pixels[index + 2];

      if (red < 245 || green < 244 || blue < 238) nonPaperPixels += 1;
      if (red < 70 && green < 70 && blue < 70) darkPixels += 1;
      if (red > 220 && green >= 70 && green <= 145 && blue < 80 && red > green * 1.5) {
        orangePixels += 1;
      }
    }

    const pixelCount = pixels.length / 4;
    expect(nonPaperPixels / pixelCount).toBeGreaterThan(0.12);
    expect(darkPixels / pixelCount).toBeGreaterThan(0.012);
    expect(orangePixels / pixelCount).toBeGreaterThan(0.002);

    const hero = context.getImageData(46, 150, 520, 174).data;
    let heroInk = 0;
    for (let index = 0; index < hero.length; index += 4) {
      if (hero[index] < 240 || hero[index + 1] < 240 || hero[index + 2] < 235) {
        heroInk += 1;
      }
    }
    expect(heroInk / (hero.length / 4)).toBeGreaterThan(0.45);
  });
});
