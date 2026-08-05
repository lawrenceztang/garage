import { NextResponse } from "next/server";

import { GarageApiError, getGarageListing } from "@/lib/garage";

export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;

  try {
    const listing = await getGarageListing(id);
    return NextResponse.json(listing, {
      headers: {
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    const status = error instanceof GarageApiError ? error.status : 500;
    const message =
      error instanceof GarageApiError
        ? error.message
        : "Something went wrong while loading this listing.";

    return NextResponse.json({ error: message }, { status });
  }
}
