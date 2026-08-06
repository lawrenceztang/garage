export type ListingImage = {
  id: string;
  order: number;
  url: string;
};

export type ListingSpecification = {
  key: string;
  label: string;
  value: string;
};

export type GarageListing = {
  id: string;
  secondaryId: number | null;
  status: string;
  listingTitle: string;
  listingDescription: string;
  sellingPrice: number | null;
  itemAge: number | null;
  itemBrand: string | null;
  isAuction: boolean;
  isPickupAvailable: boolean;
  tags: string[];
  address: {
    state: string | null;
  } | null;
  category: {
    name: string;
    slug: string | null;
    industry: string | null;
  } | null;
  specifications: ListingSpecification[];
  listingImages: ListingImage[];
};
