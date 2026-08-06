import { describe, expect, it } from "vitest";

import { selectPrimarySpecifications } from "@/lib/primary-specifications";
import type { GarageListing, ListingSpecification } from "@/lib/types";

function specification(key: string, label: string, value: string): ListingSpecification {
  return { key, label, value };
}

const allSpecifications = [
  specification("model_year", "Model year", "2020"),
  specification("vehicle_type", "Vehicle type", "Pumper (Engine)"),
  specification("chassis", "Chassis", "Freightliner"),
  specification("mileage", "Mileage", "12,000 miles"),
  specification("engine_hours", "Engine hours", "3,200 hours"),
  specification("pump_size", "Pump size", "1,500 GPM"),
  specification("tank_size", "Tank size", "1,000 gal"),
  specification("aerial_length", "Aerial length", "100 ft"),
  specification("four_wheel_drive", "4WD", "Yes"),
];

function listing(
  categorySlug: string,
  vehicleType: string,
  omittedKeys: string[] = [],
): Pick<GarageListing, "category" | "itemBrand" | "status" | "specifications"> {
  return {
    category: { name: categorySlug, slug: categorySlug, industry: "FIRE" },
    itemBrand: "Freightliner",
    status: "ACTIVE",
    specifications: allSpecifications
      .filter((item) => !omittedKeys.includes(item.key))
      .map((item) =>
        item.key === "vehicle_type" ? { ...item, value: vehicleType } : item,
      ),
  };
}

function selectedKeys(
  value: Pick<GarageListing, "category" | "itemBrand" | "status" | "specifications">,
) {
  return selectPrimarySpecifications(value).map((item) => item.key);
}

describe("first-page vehicle specifications", () => {
  it("prioritizes pump and tank capacity for engines", () => {
    expect(selectedKeys(listing("engines-and-pumpers", "Pumper (Engine)"))).toEqual([
      "mileage",
      "pump_size",
      "tank_size",
    ]);
  });

  it("prioritizes aerial length for ladders, towers, and quints", () => {
    expect(selectedKeys(listing("ladders-aerials-and-quints", "Quint"))).toEqual([
      "mileage",
      "aerial_length",
      "pump_size",
    ]);
  });

  it("puts tank capacity before pump capacity for tankers", () => {
    expect(selectedKeys(listing("tankers-and-tenders", "Tanker (Tender)"))).toEqual([
      "mileage",
      "tank_size",
      "pump_size",
    ]);
  });

  it("uses engine and chassis information for ambulances and command units", () => {
    expect(selectedKeys(listing("ambulances", "Type I"))).toEqual([
      "mileage",
      "engine_hours",
      "chassis",
    ]);
    expect(selectedKeys(listing("command-units", "Command Unit"))).toEqual([
      "mileage",
      "engine_hours",
      "chassis",
    ]);
  });

  it("recognizes rescue pumpers even within the rescue category", () => {
    expect(selectedKeys(listing("rescue-trucks-and-squads", "Rescue Pumper"))).toEqual([
      "mileage",
      "pump_size",
      "tank_size",
    ]);
  });

  it("uses operating hours and chassis for non-pumping rescue vehicles", () => {
    expect(selectedKeys(listing("rescue-trucks-and-squads", "Heavy Rescue"))).toEqual([
      "mileage",
      "engine_hours",
      "chassis",
    ]);
  });

  it("prioritizes water and pump capacity for brush and wildland vehicles", () => {
    expect(selectedKeys(listing("wildland-vehicles", "Wildland Unit"))).toEqual([
      "mileage",
      "tank_size",
      "pump_size",
    ]);
  });

  it("falls back to available identifying fields instead of showing irrelevant blanks", () => {
    expect(
      selectedKeys(
        listing("command-units", "Command Unit", [
          "mileage",
          "engine_hours",
          "pump_size",
          "tank_size",
          "aerial_length",
        ]),
      ),
    ).toEqual(["chassis", "vehicle_type", "model_year"]);
  });
});
