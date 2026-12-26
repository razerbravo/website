export type CatalogItem = {
  id: string;
  name: string;
  href: string;
  price: number;
  image: string;
  description: string;
  interval?: "month";
};

export const catalog: CatalogItem[] = [
  {
    id: "mechanic",
    name: "Mechanic",
    href: "/scripts/mechanic",
    price: 7680,
    image: "/assets/media/mechanic-banner.png",
    description: "Tuning, stance, resprays, dyno, transmissions and upgrades.",
  },
  {
    id: "dealerships",
    name: "Dealerships v2",
    href: "/scripts/dealerships",
    price: 5120,
    image: "/assets/media/dealerships-banner.png",
    description: "A complete vehicle dealership system for FiveM servers.",
  },
  {
    id: "advanced-garages",
    name: "Advanced Garages v4",
    href: "/scripts/advanced-garages",
    price: 3840,
    image: "/assets/media/advanced-garages-banner.png",
    description: "Public, private, job and impound garages.",
  },
  {
    id: "used-vehicles",
    name: "Used Vehicles",
    href: "/scripts/used-vehicles",
    price: 5120,
    image: "/assets/media/used-vehicles-banner.png",
    description: "Player-owned vehicle marketplace and auctions.",
  },
  {
    id: "hud",
    name: "HUD",
    href: "/scripts/hud",
    price: 3840,
    image: "/assets/media/hud-banner.png",
    description: "A flexible, highly customizable FiveM HUD.",
  },
  {
    id: "handling",
    name: "Handling Pro",
    href: "/scripts/handling",
    price: 3200,
    image: "/assets/media/handling-banner.png",
    description: "Real-time vehicle handling tools and presets.",
  },
  {
    id: "vehicle-studio",
    name: "Vehicle Studio",
    href: "/scripts/vehicle-studio",
    price: 1920,
    image: "/assets/media/vehicle-studio-banner.png",
    description: "High-resolution vehicle photography tools.",
  },
  {
    id: "vehicle-keys",
    name: "Vehicle Keys",
    href: "/scripts/vehicle-keys",
    price: 3199,
    image: "/assets/media/vehicle-keys.webp",
    description: "Branded key fobs and vehicle security upgrades.",
  },
  {
    id: "vehicle-mileage",
    name: "Vehicle Mileage v2",
    href: "/scripts/vehicle-mileage",
    price: 0,
    image: "/assets/media/vehicle-mileage-banner.png",
    description: "Real-time vehicle mileage tracking.",
  },
  {
    id: "subscription",
    name: "JG+ Subscription",
    href: "/subscription",
    price: 3199,
    image: "/assets/media/subscription-banner.png",
    description: "Access the JG Scripts collection with JG+.",
    interval: "month",
  },
  {
    id: "gift-card-10",
    name: "£10 Gift Card",
    href: "/gift-cards/gift-card-10",
    price: 1280,
    image: "/assets/media/gift-card-10-banner.png",
    description: "A digital gift card for the JG Scripts store.",
  },
  {
    id: "gift-card-25",
    name: "£25 Gift Card",
    href: "/gift-cards/gift-card-25",
    price: 3200,
    image: "/assets/media/gift-card-25-banner.png",
    description: "A digital gift card for the JG Scripts store.",
  },
  {
    id: "gift-card-50",
    name: "£50 Gift Card",
    href: "/gift-cards/gift-card-50",
    price: 6400,
    image: "/assets/media/gift-card-50-banner.png",
    description: "A digital gift card for the JG Scripts store.",
  },
  {
    id: "gift-card-100",
    name: "£100 Gift Card",
    href: "/gift-cards/gift-card-100",
    price: 12800,
    image: "/assets/media/gift-card-100-banner.png",
    description: "A digital gift card for the JG Scripts store.",
  },
];

export function getCatalogItem(id: string) {
  return catalog.find((item) => item.id === id);
}

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

export function productForPath(pathname: string) {
  const normalized =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return catalog.find((item) => item.href === normalized);
}

export function productForName(name: string) {
  const normalized = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  return catalog.find((item) => {
    const itemName = item.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
    return (
      normalized === itemName ||
      normalized === item.id.replaceAll("-", " ") ||
      (item.id === "handling" && normalized === "handling pro") ||
      (item.id === "subscription" && normalized === "jg subscription")
    );
  });
}
