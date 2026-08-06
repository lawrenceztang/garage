const UUID_PATTERN =
  /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i;

const GARAGE_HOSTS = new Set([
  "shopgarage.com",
  "www.shopgarage.com",
  "withgarage.com",
  "www.withgarage.com",
]);

export const LISTING_URL_FORMAT =
  "https://www.shopgarage.com/listing/{truck-name}-{listing-uuid}";

export const INVALID_LISTING_URL_MESSAGE =
  `Enter a Garage listing URL in this format: ${LISTING_URL_FORMAT}`;

export function isListingId(value: string): boolean {
  return UUID_PATTERN.test(value) && value.match(UUID_PATTERN)?.[0] === value;
}

export function extractListingId(value: string): string | null {
  const input = value.trim();

  if (isListingId(input)) {
    return input.toLowerCase();
  }

  let url: URL;
  try {
    url = new URL(input);
  } catch {
    try {
      url = new URL(`https://${input}`);
    } catch {
      return null;
    }
  }

  if (!GARAGE_HOSTS.has(url.hostname.toLowerCase())) {
    return null;
  }

  const listingPath = url.pathname.match(/\/listing\/([^/?#]+)/i);
  const match = listingPath?.[1].match(UUID_PATTERN);
  return match?.[0].toLowerCase() ?? null;
}

export function listingUrl(listing: Pick<GarageListingLike, "id" | "listingTitle">) {
  const slug = listing.listingTitle
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `https://www.shopgarage.com/listing/${slug ? `${slug}-` : ""}${listing.id}`;
}

type GarageListingLike = {
  id: string;
  listingTitle: string;
};
