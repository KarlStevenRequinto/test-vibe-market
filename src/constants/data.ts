export type Category =
  | "cars"
  | "houses"
  | "lots"
  | "condos"
  | "rentals"
  | "commercial";

export type CarListing = {
  id: string;
  type: "car";
  title: string;
  price: number;
  currency: string;
  images: string[];
  specs: {
    make: string;
    model: string;
    year: number;
    mileageKm: number;
    transmission: "Automatic" | "Manual";
    fuel: "Gasoline" | "Diesel" | "Hybrid" | "Electric";
    color: string;
    condition: "Brand New" | "Used";
    drivetrain?: string;
    bodyType?: string; // sedan, suv, pickup, van, etc
    owners?: number;
  };
  location: string;
  description: string;
  featured?: boolean;
  trendingScore?: number;
};

export type PropertyListing = {
  id: string;
  type: "property";
  title: string;
  category: Exclude<Category, "cars">;
  price: number;
  currency: string;
  images: string[];
  details: {
    lotSizeSqm?: number;
    floorAreaSqm?: number;
    bedrooms?: number;
    bathrooms?: number;
    parking?: number;
    furnished?: boolean;
    yearBuilt?: number;
    facing?: "North" | "South" | "East" | "West" | "Northeast" | "Northwest" | "Southeast" | "Southwest";
    propertyType?: string; // house & lot, condo, building, room, etc
  };
  location: string;
  description: string;
  featured?: boolean;
  trendingScore?: number;
};

export type Listing = CarListing | PropertyListing;

export const placeholderImage = "/placeholder.svg";

export const listings: Listing[] = [
  {
    id: "car-001",
    type: "car",
    title: "2021 Toyota Fortuner 4x4",
    price: 1680000,
    currency: "PHP",
    images: [placeholderImage],
    specs: {
      make: "Toyota",
      model: "Fortuner",
      year: 2021,
      mileageKm: 32000,
      transmission: "Automatic",
      fuel: "Diesel",
      color: "White Pearl",
      condition: "Used",
      drivetrain: "4x4",
      bodyType: "SUV",
      owners: 1,
    },
    location: "Cebu City",
    description: "Well-maintained SUV with service records, fresh interior, and new tires.",
    featured: true,
    trendingScore: 92,
  },
  {
    id: "prop-001",
    type: "property",
    title: "House & Lot in Ayala Subdivision",
    category: "houses",
    price: 18500000,
    currency: "PHP",
    images: [placeholderImage],
    details: {
      lotSizeSqm: 280,
      floorAreaSqm: 220,
      bedrooms: 4,
      bathrooms: 3,
      parking: 2,
      furnished: false,
      yearBuilt: 2018,
      facing: "East",
      propertyType: "House & Lot",
    },
    location: "Mandaue City",
    description: "Modern home with open-plan living, quiet street, and nearby parks.",
    featured: true,
    trendingScore: 88,
  },
  {
    id: "car-002",
    type: "car",
    title: "2023 Ford Ranger Wildtrak",
    price: 1990000,
    currency: "PHP",
    images: [placeholderImage],
    specs: {
      make: "Ford",
      model: "Ranger Wildtrak",
      year: 2023,
      mileageKm: 8000,
      transmission: "Automatic",
      fuel: "Diesel",
      color: "Orange",
      condition: "Used",
      drivetrain: "4x4",
      bodyType: "Pickup",
    },
    location: "Davao City",
    description: "Powerful pickup with tech package, bed liner, and camera system.",
    trendingScore: 85,
  },
  {
    id: "prop-002",
    type: "property",
    title: "Downtown Studio Condo",
    category: "condos",
    price: 4200000,
    currency: "PHP",
    images: [placeholderImage],
    details: {
      floorAreaSqm: 32,
      bedrooms: 1,
      bathrooms: 1,
      furnished: true,
      facing: "West",
      propertyType: "Condominium",
    },
    location: "Quezon City",
    description: "Cozy studio with city views, near MRT and malls.",
    trendingScore: 80,
  },
];

export const categories: { key: Category; label: string }[] = [
  { key: "houses", label: "Houses" },
  { key: "cars", label: "Cars" },
  { key: "lots", label: "Subdivision Lots" },
  { key: "condos", label: "Condos" },
  { key: "rentals", label: "Rentals" },
  { key: "commercial", label: "Commercial" },
];

export function formatPrice(value: number, currency: string) {
  return new Intl.NumberFormat("en-PH", { style: "currency", currency }).format(value);
}

export function getTrending(limit = 8) {
  return [...listings]
    .sort((a, b) => (b.trendingScore ?? 0) - (a.trendingScore ?? 0))
    .slice(0, limit);
}

export function getFeaturedByCategory(cat: Category) {
  return listings.filter((l) => {
    if (l.type === "car") return cat === "cars" && l.featured;
    return l.featured && l.category === cat;
  });
}

export function getByCategory(cat: Category) {
  return listings.filter((l) => (l.type === "car" ? cat === "cars" : l.category === cat));
}

export function getListing(id: string) {
  return listings.find((l) => l.id === id);
}

