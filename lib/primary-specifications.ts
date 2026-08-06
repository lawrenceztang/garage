import type { GarageListing, ListingSpecification } from "@/lib/types";

type PrimarySpecificationListing = Pick<
  GarageListing,
  "category" | "itemBrand" | "status" | "specifications"
>;

const CATEGORY_PRIORITIES: Record<string, string[]> = {
  ambulances: ["mileage", "engine_hours", "chassis"],
  "tankers-and-tenders": ["mileage", "tank_size", "pump_size"],
  "ladders-aerials-and-quints": ["mileage", "aerial_length", "pump_size", "tank_size"],
  "brush-trucks-and-mini-pumpers": ["mileage", "tank_size", "pump_size", "four_wheel_drive"],
  "command-units": ["mileage", "engine_hours", "chassis"],
  "towers-and-platforms": ["mileage", "aerial_length", "pump_size", "tank_size"],
  "rescue-trucks-and-squads": ["mileage", "engine_hours", "chassis", "pump_size", "tank_size"],
  "wildland-vehicles": ["mileage", "tank_size", "pump_size", "four_wheel_drive"],
  "other-apparatus": ["mileage", "engine_hours", "vehicle_type", "chassis"],
  "engines-and-pumpers": ["mileage", "pump_size", "tank_size"],
};

const DEFAULT_PRIORITIES = [
  "mileage",
  "engine_hours",
  "vehicle_type",
  "chassis",
  "model",
  "model_year",
  "tank_size",
  "pump_size",
  "aerial_length",
  "body",
  "fuel_type",
  "four_wheel_drive",
];

function prioritiesForVehicleType(vehicleType: string | null): string[] {
  const type = vehicleType?.toLowerCase() ?? "";

  if (/aerial|boom truck|quint|snozzle|telesquirt|tiller|platform|tower/.test(type)) {
    return ["mileage", "aerial_length", "pump_size", "tank_size"];
  }
  if (/pumper tanker|tanker|tender/.test(type)) {
    return ["mileage", "tank_size", "pump_size"];
  }
  if (/rescue pumper|pumper \(engine\)|mini pumper/.test(type)) {
    return ["mileage", "pump_size", "tank_size"];
  }
  if (/brush truck|quick attack|wildland/.test(type)) {
    return ["mileage", "tank_size", "pump_size", "four_wheel_drive"];
  }

  return [];
}

function fallbackSpecifications(listing: PrimarySpecificationListing): ListingSpecification[] {
  const fallbacks: ListingSpecification[] = [];

  if (listing.category?.name) {
    fallbacks.push({ key: "category", label: "Category", value: listing.category.name });
  }
  if (listing.itemBrand) {
    fallbacks.push({ key: "make", label: "Make", value: listing.itemBrand });
  }
  if (listing.status) {
    fallbacks.push({
      key: "status",
      label: "Status",
      value: listing.status.charAt(0).toUpperCase() + listing.status.slice(1).toLowerCase(),
    });
  }

  return fallbacks;
}

export function selectPrimarySpecifications(
  listing: PrimarySpecificationListing,
): ListingSpecification[] {
  const specificationsByKey = new Map(
    listing.specifications.map((specification) => [specification.key, specification]),
  );
  const vehicleType = specificationsByKey.get("vehicle_type")?.value ?? null;
  const categoryPriorities = listing.category?.slug
    ? CATEGORY_PRIORITIES[listing.category.slug] ?? []
    : [];
  const priorities = [
    ...prioritiesForVehicleType(vehicleType),
    ...categoryPriorities,
    ...DEFAULT_PRIORITIES,
  ];
  const selected: ListingSpecification[] = [];
  const selectedKeys = new Set<string>();

  for (const key of priorities) {
    const specification = specificationsByKey.get(key);
    if (!specification || selectedKeys.has(key)) continue;
    selected.push(specification);
    selectedKeys.add(key);
    if (selected.length === 3) return selected;
  }

  for (const specification of fallbackSpecifications(listing)) {
    if (selectedKeys.has(specification.key)) continue;
    selected.push(specification);
    selectedKeys.add(specification.key);
    if (selected.length === 3) break;
  }

  return selected;
}
