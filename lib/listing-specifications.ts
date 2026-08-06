import type { ListingSpecification } from "@/lib/types";

export type RawListingAttribute = {
  attributeId: string;
  value: string;
};

type AttributeDefinition = {
  id: string;
  key: string;
  label: string;
  unit?: string;
  boolean?: boolean;
};

// Garage's public, global listing attribute IDs. Keeping the mapping here
// allows the invoice to retain meaningful labels after the listing API returns
// the attributes as attributeId/value pairs.
const ATTRIBUTE_DEFINITIONS: AttributeDefinition[] = [
  { id: "0f5716f2-0d28-4516-a693-ecd1f4436f0f", key: "model", label: "Model" },
  { id: "cf994aac-a927-4724-8e06-e2ce203e1b4c", key: "vehicle_type", label: "Vehicle type" },
  { id: "adacd047-7eb8-4200-a1fc-b31c916728e6", key: "body", label: "Body" },
  { id: "76720e50-0ae7-4eb7-91a7-5647f81e875c", key: "chassis", label: "Chassis" },
  { id: "7d794d55-f1dd-4b5d-90ab-b277e202ceed", key: "mileage", label: "Mileage", unit: "miles" },
  { id: "97200a37-b9fc-49eb-ac7b-a0e42093a77d", key: "engine_hours", label: "Engine hours", unit: "hours" },
  { id: "7f168d23-ba9b-4f9e-89e3-dcf6116ba1f7", key: "pump_size", label: "Pump size", unit: "GPM" },
  { id: "b26315c4-77ca-43f8-bb1f-6b0415ff7ce7", key: "tank_size", label: "Tank size", unit: "gal" },
  { id: "ec64460c-d0b9-47aa-87d6-c410d3fbe26c", key: "pump_hours", label: "Pump hours", unit: "hours" },
  { id: "1707999b-1b41-4adf-9d24-26b7d5540475", key: "aerial_length", label: "Aerial length", unit: "ft" },
  { id: "a1b2c3d4-e5f6-7890-abcd-ef1234567891", key: "automatic", label: "Automatic", boolean: true },
  { id: "c993fd59-8f8b-4800-abd8-b82664f84c61", key: "four_wheel_drive", label: "4WD", boolean: true },
  { id: "e7061acf-fca9-45a5-9a1b-865df8dc8dc0", key: "runs_without_issue", label: "Runs without issue", boolean: true },
  { id: "a7234685-3bd4-48c3-bff2-b99e1a735a33", key: "service_records", label: "Service records", boolean: true },
  { id: "ce8a5149-a135-4e3a-ae4c-7c2dd313ce33", key: "pump_test", label: "Pump test", boolean: true },
  { id: "558ca985-bfb8-4e46-a94e-a804eefbb52f", key: "siren_system", label: "Siren system", boolean: true },
  { id: "bf1e0441-ad13-4f8e-9c8f-bee12b50c235", key: "fuel_type", label: "Fuel type" },
  { id: "0bda9287-d4bb-4ce7-a043-c45b0e59c591", key: "engine", label: "Engine" },
  { id: "c032cee3-6023-47e3-9e2e-2a878d19c1e7", key: "chassis_type", label: "Chassis type" },
  { id: "d686a369-45e2-4b0e-b38d-c3e380011c40", key: "color", label: "Color" },
  { id: "1d0627eb-2e87-4d13-a20b-6008fbcfdc85", key: "vin", label: "VIN" },
  { id: "84fd2ff2-12de-49d6-8da6-0fda81ddff97", key: "front_axle_weight", label: "Front axle weight", unit: "lb" },
  { id: "4e976f26-ad86-40aa-bbca-069a06a76aef", key: "rear_axle_weight", label: "Rear axle weight", unit: "lb" },
  { id: "fe39752f-c0df-48e9-8d43-c5fca419e216", key: "axle_count", label: "Axle count" },
  { id: "99eba182-703d-4935-be2a-846c5ef99bd8", key: "body_capacity", label: "Body capacity" },
  { id: "11a35fdc-6d0c-45db-bba8-cd06e2c1dad6", key: "truck_class", label: "Truck class" },
];

const OPTION_LABELS: Record<string, Record<string, string>> = {
  vehicle_type: {
    "type-1": "Type I",
    "type-2": "Type II",
    "type-3": "Type III",
    "pumper-tanker": "Pumper Tanker",
    "tanker-tender": "Tanker (Tender)",
    "aerial-ladder": "Aerial (Ladder)",
    "boom-truck": "Boom Truck",
    quint: "Quint",
    snozzle: "Snozzle",
    telesquirt: "Telesquirt",
    tiller: "Tiller",
    "brush-truck": "Brush Truck",
    "mini-pumper": "Mini Pumper",
    "mini-rescue": "Mini Rescue",
    "quick-attack": "Quick Attack",
    "command-center": "Command Center",
    "command-truck": "Command Truck",
    "command-unit": "Command Unit",
    platform: "Platform",
    tower: "Tower",
    "heavy-rescue": "Heavy Rescue",
    "light-rescue": "Light Rescue",
    "medium-rescue": "Medium Rescue",
    "rescue-pumper": "Rescue Pumper",
    squad: "Squad",
    "wildland-unit": "Wildland Unit",
    "other-apparatus": "Other Apparatus",
    "pumper-engine": "Pumper (Engine)",
  },
  chassis_type: {
    "4-door-commercial": "4 Door Commercial",
  },
};

function titleCase(value: string) {
  return value
    .replace(/[-_]+/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function formatValue(definition: AttributeDefinition, rawValue: string) {
  const value = rawValue.trim();
  if (!value) return null;

  if (definition.boolean) {
    return value === "true" || value === "1" ? "Yes" : null;
  }

  const optionLabel = OPTION_LABELS[definition.key]?.[value.toLowerCase()];
  if (optionLabel) return optionLabel;

  if (definition.unit) {
    const number = Number(value);
    if (!Number.isNaN(number)) {
      return `${number.toLocaleString("en-US")} ${definition.unit}`;
    }
  }

  if (definition.key === "fuel_type" || definition.key === "color" || value.includes("-")) {
    return titleCase(value);
  }

  return value;
}

function warrantySpecification(tags: string[]): ListingSpecification | null {
  if (tags.includes("FREE_WARRANTY_6_MONTH")) {
    return { key: "warranty", label: "Warranty", value: "Free 6 month warranty" };
  }
  if (tags.includes("FREE_WARRANTY_3_MONTH")) {
    return { key: "warranty", label: "Warranty", value: "Free 3 month warranty" };
  }
  return null;
}

export function buildListingSpecifications(input: {
  secondaryId: number | null;
  itemAge: number | null;
  tags: string[];
  attributes: RawListingAttribute[];
}): ListingSpecification[] {
  const values = new Map(input.attributes.map((attribute) => [attribute.attributeId, attribute.value]));
  const specifications: ListingSpecification[] = [];

  if (input.secondaryId !== null) {
    specifications.push({ key: "listing_id", label: "Listing ID", value: `#${input.secondaryId}` });
  }
  if (input.itemAge !== null) {
    specifications.push({ key: "model_year", label: "Model year", value: String(input.itemAge) });
  }

  for (const definition of ATTRIBUTE_DEFINITIONS) {
    const rawValue = values.get(definition.id);
    if (rawValue === undefined) continue;
    const value = formatValue(definition, rawValue);
    if (value) specifications.push({ key: definition.key, label: definition.label, value });
  }

  const warranty = warrantySpecification(input.tags);
  if (warranty) specifications.push(warranty);

  return specifications;
}

export function getSpecification(
  specifications: ListingSpecification[],
  key: string,
): string | null {
  return specifications.find((specification) => specification.key === key)?.value ?? null;
}
