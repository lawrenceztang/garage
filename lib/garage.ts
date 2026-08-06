import "server-only";

import { isListingId } from "@/lib/listing-url";
import {
  buildListingSpecifications,
  type RawListingAttribute,
} from "@/lib/listing-specifications";
import type { GarageListing, ListingImage } from "@/lib/types";

const GARAGE_API_ORIGIN = "https://api.shopgarage.com";

export class GarageApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "GarageApiError";
  }
}

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null;
}

function stringOrNull(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function numberOrNull(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function normalizeImages(value: unknown): ListingImage[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter(isRecord)
    .map((image, index) => ({
      id: stringOrNull(image.id) ?? `image-${index}`,
      order: numberOrNull(image.order) ?? index,
      url: stringOrNull(image.url) ?? "",
    }))
    .filter((image) => {
      if (!image.url) return false;
      try {
        return new URL(image.url).protocol === "https:";
      } catch {
        return false;
      }
    })
    .sort((a, b) => a.order - b.order);
}

function normalizeAttributes(value: unknown): RawListingAttribute[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter(isRecord)
    .map((attribute) => ({
      attributeId: stringOrNull(attribute.attributeId) ?? "",
      value: stringOrNull(attribute.value) ?? "",
    }))
    .filter((attribute) => attribute.attributeId && attribute.value);
}

function normalizeListing(payload: unknown): GarageListing {
  if (!isRecord(payload)) {
    throw new GarageApiError("Garage returned an unexpected response.", 502);
  }

  const id = stringOrNull(payload.id);
  const title = stringOrNull(payload.listingTitle);

  if (!id || !title) {
    throw new GarageApiError("This listing is missing required invoice details.", 502);
  }

  const address = isRecord(payload.address) ? payload.address : null;
  const category = isRecord(payload.category) ? payload.category : null;
  const secondaryId = numberOrNull(payload.secondaryId);
  const itemAge = numberOrNull(payload.itemAge);
  const tags = Array.isArray(payload.tags)
    ? payload.tags.filter((tag): tag is string => typeof tag === "string")
    : [];
  const attributes = normalizeAttributes(payload.ListingAttribute);

  return {
    id,
    secondaryId,
    status: stringOrNull(payload.status) ?? "UNKNOWN",
    listingTitle: title,
    listingDescription: stringOrNull(payload.listingDescription) ?? "No description provided.",
    sellingPrice: numberOrNull(payload.sellingPrice),
    itemAge,
    itemBrand: stringOrNull(payload.itemBrand),
    isAuction: payload.isAuction === true,
    isPickupAvailable: payload.isPickupAvailable === true,
    tags,
    address: address
      ? {
          state: stringOrNull(address.state),
        }
      : null,
    category: category
      ? {
          name: stringOrNull(category.name) ?? "Specialty equipment",
          slug: stringOrNull(category.slug),
          industry: stringOrNull(category.industry),
        }
      : null,
    specifications: buildListingSpecifications({ secondaryId, itemAge, tags, attributes }),
    listingImages: normalizeImages(payload.listingImages),
  };
}

export async function getGarageListing(id: string): Promise<GarageListing> {
  if (!isListingId(id)) {
    throw new GarageApiError("That listing ID is not a valid UUID.", 400);
  }

  let response: Response;
  try {
    response = await fetch(`${GARAGE_API_ORIGIN}/listings/${id}`, {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(12_000),
    });
  } catch {
    throw new GarageApiError(
      "Garage is taking longer than expected to respond. Please try again.",
      504,
    );
  }

  if (response.status === 404) {
    throw new GarageApiError("We could not find that Garage listing.", 404);
  }

  if (!response.ok) {
    throw new GarageApiError(
      "Garage could not return this listing right now. Please try again.",
      502,
    );
  }

  try {
    return normalizeListing(await response.json());
  } catch (error) {
    if (error instanceof GarageApiError) throw error;
    throw new GarageApiError("Garage returned an unreadable response.", 502);
  }
}
