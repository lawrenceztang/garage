import React from "react";
import { createCanvas } from "@napi-rs/canvas";
import { renderToBuffer } from "@react-pdf/renderer";
import { getDocument, OPS } from "pdfjs-dist/legacy/build/pdf.mjs";
import type { TextItem, TextMarkedContent } from "pdfjs-dist/types/src/display/api";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { InvoiceDocument } from "@/components/invoice-document";
import { buildListingSpecifications } from "@/lib/listing-specifications";
import type { GarageListing } from "@/lib/types";

const fixtureTags = ["FREE_WARRANTY_3_MONTH"];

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
  tags: fixtureTags,
  address: { state: "PA" },
  category: {
    name: "Engines and Pumpers",
    slug: "engines-and-pumpers",
    industry: "FIRE",
  },
  specifications: buildListingSpecifications({
    secondaryId: 482901,
    itemAge: 2018,
    tags: fixtureTags,
    attributes: [
      { attributeId: "0f5716f2-0d28-4516-a693-ecd1f4436f0f", value: "M2 106" },
      { attributeId: "cf994aac-a927-4724-8e06-e2ce203e1b4c", value: "pumper-engine" },
      { attributeId: "adacd047-7eb8-4200-a1fc-b31c916728e6", value: "Atlas" },
      { attributeId: "76720e50-0ae7-4eb7-91a7-5647f81e875c", value: "Freightliner" },
      { attributeId: "7d794d55-f1dd-4b5d-90ab-b277e202ceed", value: "580" },
      { attributeId: "7f168d23-ba9b-4f9e-89e3-dcf6116ba1f7", value: "1500" },
      { attributeId: "b26315c4-77ca-43f8-bb1f-6b0415ff7ce7", value: "1000" },
      { attributeId: "a1b2c3d4-e5f6-7890-abcd-ef1234567891", value: "true" },
      { attributeId: "c993fd59-8f8b-4800-abd8-b82664f84c61", value: "true" },
      { attributeId: "e7061acf-fca9-45a5-9a1b-865df8dc8dc0", value: "true" },
      { attributeId: "bf1e0441-ad13-4f8e-9c8f-bee12b50c235", value: "diesel" },
      { attributeId: "c032cee3-6023-47e3-9e2e-2a878d19c1e7", value: "4-door-commercial" },
      { attributeId: "d686a369-45e2-4b0e-b38d-c3e380011c40", value: "RED" },
    ],
  }),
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
    expect(text).toContain("580 miles");
    expect(text).toContain("1,500 GPM");
    expect(text).toContain("1,000 gal");
    expect(text).toContain("M2 106");
    expect(text).toContain("Pumper (Engine)");
    expect(text).toContain("Free 3 month warranty");
    expect(text).toContain("1,500 GPM single-stage pump");
    expect(text).toContain("Listing description");
    expect(text.replace(/\s+/g, "")).not.toContain("PROFORMA");
    expect(text).not.toContain("We only use");
    expect(text).not.toContain("Prepared for");
    expect(text).not.toContain("Invoice generator");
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

  it("keeps continuation-page content inside the printable area", async () => {
    for (let pageNumber = 2; pageNumber <= pdf.numPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      const positionedText = content.items.filter(isPositionedText);

      for (const item of positionedText) {
        const left = item.transform[4];
        const right = left + item.width;
        const baseline = item.transform[5];

        expect(left, `page ${pageNumber}, left edge of “${item.str}”`).toBeGreaterThanOrEqual(44);
        expect(right, `page ${pageNumber}, right edge of “${item.str}”`).toBeLessThanOrEqual(568);
        expect(baseline, `page ${pageNumber}, baseline of “${item.str}”`).toBeGreaterThanOrEqual(22);
        expect(baseline, `page ${pageNumber}, baseline of “${item.str}”`).toBeLessThanOrEqual(757);
      }
    }
  });

  it("keeps the specifications grid separate from the pricing table and heading", async () => {
    const pricingPage = await pdf.getPage(1);
    const specificationsPage = await pdf.getPage(2);
    const pricingContent = await pricingPage.getTextContent();
    const specificationsContent = await specificationsPage.getTextContent();
    const pricingText = pricingContent.items
      .filter(isPositionedText)
      .map((item) => item.str)
      .join(" ");
    const specificationItems = specificationsContent.items.filter(isPositionedText);
    const specificationsText = specificationItems.map((item) => item.str).join(" ");

    expect(pricingText).toContain("LISTED TOTAL");
    expect(pricingText).not.toContain("Specifications");
    expect(specificationsText).toContain("Specifications");

    const heading = specificationItems.find((item) => item.str === "Specifications");
    const firstLabel = specificationItems.find((item) => item.str.replace(/\s/g, "") === "LISTINGID");

    expect(heading).toBeDefined();
    expect(firstLabel).toBeDefined();
    if (!heading || !firstLabel) throw new Error("Specifications layout markers are missing.");

    expect(heading.transform[5] - firstLabel.transform[5]).toBeGreaterThanOrEqual(20);
  });

  it("renders vehicle-specific headline facts on the first page", async () => {
    const aerialListing: GarageListing = {
      ...listing,
      listingTitle: "2018 Atlas 100 ft Quint",
      category: {
        name: "Ladders, Aerials, and Quints",
        slug: "ladders-aerials-and-quints",
        industry: "FIRE",
      },
      specifications: [
        ...listing.specifications.map((item) =>
          item.key === "vehicle_type" ? { ...item, value: "Quint" } : item,
        ),
        { key: "aerial_length", label: "Aerial length", value: "100 ft" },
      ],
    };
    const document = React.createElement(InvoiceDocument, {
      listing: aerialListing,
      heroImage: makeTestHero(),
      issuedAt: "2026-08-05T12:00:00.000Z",
    });
    const buffer = await renderToBuffer(
      document as unknown as Parameters<typeof renderToBuffer>[0],
    );
    const aerialTask = getDocument({
      data: Uint8Array.from(buffer),
      standardFontDataUrl: new URL(
        "../node_modules/pdfjs-dist/standard_fonts/",
        import.meta.url,
      ).href,
      useSystemFonts: true,
    });
    const aerialPdf = await aerialTask.promise;

    try {
      const firstPage = await aerialPdf.getPage(1);
      const content = await firstPage.getTextContent();
      const firstPageText = content.items
        .filter(isPositionedText)
        .map((item) => item.str)
        .join(" ");
      const compactText = firstPageText.replace(/\s/g, "");

      expect(firstPageText).toContain("100 ft");
      expect(compactText).toContain("AERIALLENGTH");
      expect(compactText).not.toContain("TANKSIZE");
    } finally {
      await aerialTask.destroy();
    }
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
