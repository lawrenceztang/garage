import { describe, expect, it } from "vitest";

import {
  extractListingId,
  INVALID_LISTING_URL_MESSAGE,
  isListingId,
  LISTING_URL_FORMAT,
} from "@/lib/listing-url";

const ID = "f0aafdcc-73b1-4cd0-bc14-36f1a722df30";

describe("Garage listing URL parsing", () => {
  it("accepts current slugged listing URLs", () => {
    expect(
      extractListingId(
        `https://www.shopgarage.com/listing/2025-MidWest-Freightliner-Pumper-${ID}`,
      ),
    ).toBe(ID);
  });

  it("accepts the short assignment URL and a bare UUID", () => {
    expect(extractListingId(`https://shopgarage.com/listing/${ID}`)).toBe(ID);
    expect(extractListingId(ID.toUpperCase())).toBe(ID);
  });

  it("rejects lookalike hosts and malformed IDs", () => {
    expect(extractListingId(`https://shopgarage.example/listing/${ID}`)).toBeNull();
    expect(extractListingId("https://www.shopgarage.com/listing/not-a-uuid")).toBeNull();
    expect(isListingId(`${ID}-extra`)).toBe(false);
  });

  it("provides the accepted URL format for invalid input", () => {
    expect(INVALID_LISTING_URL_MESSAGE).toBe(
      `Enter a Garage listing URL in this format: ${LISTING_URL_FORMAT}`,
    );
    expect(INVALID_LISTING_URL_MESSAGE).toContain(
      "https://www.shopgarage.com/listing/{truck-name}-{listing-uuid}",
    );
  });
});
