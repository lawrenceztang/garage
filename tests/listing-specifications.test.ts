import { describe, expect, it } from "vitest";

import { buildListingSpecifications, getSpecification } from "@/lib/listing-specifications";

describe("Garage listing specifications", () => {
  it("maps Garage attribute IDs into labeled, formatted values", () => {
    const specifications = buildListingSpecifications({
      secondaryId: 790696,
      itemAge: 2025,
      tags: ["FREE_WARRANTY_3_MONTH"],
      attributes: [
        { attributeId: "0f5716f2-0d28-4516-a693-ecd1f4436f0f", value: "M2 106" },
        { attributeId: "7d794d55-f1dd-4b5d-90ab-b277e202ceed", value: "580" },
        { attributeId: "7f168d23-ba9b-4f9e-89e3-dcf6116ba1f7", value: "1250" },
        { attributeId: "b26315c4-77ca-43f8-bb1f-6b0415ff7ce7", value: "750" },
        { attributeId: "a1b2c3d4-e5f6-7890-abcd-ef1234567891", value: "true" },
        { attributeId: "a7234685-3bd4-48c3-bff2-b99e1a735a33", value: "false" },
        { attributeId: "cf994aac-a927-4724-8e06-e2ce203e1b4c", value: "pumper-engine" },
        { attributeId: "bf1e0441-ad13-4f8e-9c8f-bee12b50c235", value: "diesel" },
        { attributeId: "c032cee3-6023-47e3-9e2e-2a878d19c1e7", value: "4-door-commercial" },
      ],
    });

    expect(getSpecification(specifications, "mileage")).toBe("580 miles");
    expect(getSpecification(specifications, "pump_size")).toBe("1,250 GPM");
    expect(getSpecification(specifications, "tank_size")).toBe("750 gal");
    expect(getSpecification(specifications, "vehicle_type")).toBe("Pumper (Engine)");
    expect(getSpecification(specifications, "chassis_type")).toBe("4 Door Commercial");
    expect(getSpecification(specifications, "automatic")).toBe("Yes");
    expect(getSpecification(specifications, "service_records")).toBeNull();
    expect(getSpecification(specifications, "warranty")).toBe("Free 3 month warranty");
  });

  it.each([
    ["aerial-ladder", "Aerial (Ladder)"],
    ["tanker-tender", "Tanker (Tender)"],
    ["type-1", "Type I"],
    ["rescue-pumper", "Rescue Pumper"],
  ])("uses Garage's official label for the %s vehicle type", (rawValue, label) => {
    const specifications = buildListingSpecifications({
      secondaryId: null,
      itemAge: null,
      tags: [],
      attributes: [
        { attributeId: "cf994aac-a927-4724-8e06-e2ce203e1b4c", value: rawValue },
      ],
    });

    expect(getSpecification(specifications, "vehicle_type")).toBe(label);
  });
});
