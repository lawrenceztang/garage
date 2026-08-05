import React from "react";
import { renderToBuffer } from "@react-pdf/renderer";

import { InvoiceDocument } from "@/components/invoice-document";
import { GarageApiError, getGarageListing } from "@/lib/garage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{ id: string }>;
};

async function fetchImageAsDataUri(url: string | undefined): Promise<string | null> {
  if (!url) return null;

  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.protocol !== "https:") return null;

    const response = await fetch(parsedUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });

    if (!response.ok) return null;

    const statedSize = Number(response.headers.get("content-length") ?? 0);
    if (statedSize > 10_000_000) return null;

    const bytes = await response.arrayBuffer();
    if (bytes.byteLength > 10_000_000) return null;

    const image = Buffer.from(bytes);
    const isJpeg = image[0] === 0xff && image[1] === 0xd8 && image[2] === 0xff;
    const isPng =
      image[0] === 0x89 &&
      image[1] === 0x50 &&
      image[2] === 0x4e &&
      image[3] === 0x47;

    if (!isJpeg && !isPng) return null;

    // Garage's image CDN can report image/png for JPEG bytes, so trust the
    // file signature rather than the response header when building the URI.
    const contentType = isJpeg ? "image/jpeg" : "image/png";
    return `data:${contentType};base64,${image.toString("base64")}`;
  } catch {
    // The invoice remains useful if a listing image is unavailable.
    return null;
  }
}

function safeFilename(title: string) {
  const base = title
    .normalize("NFKD")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);

  return `${base || "garage-listing"}-invoice.pdf`;
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;

  try {
    const listing = await getGarageListing(id);
    const heroImage = await fetchImageAsDataUri(listing.listingImages[0]?.url);
    const document = React.createElement(InvoiceDocument, {
      listing,
      heroImage,
      issuedAt: new Date().toISOString(),
    });
    // react-pdf's public type expects the resolved <Document> element even though
    // its runtime intentionally accepts a component that returns that element.
    const buffer = await renderToBuffer(
      document as unknown as Parameters<typeof renderToBuffer>[0],
    );

    return new Response(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${safeFilename(listing.listingTitle)}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    const status = error instanceof GarageApiError ? error.status : 500;
    const message =
      error instanceof GarageApiError
        ? error.message
        : "The invoice could not be generated. Please try again.";

    return Response.json({ error: message }, { status });
  }
}
