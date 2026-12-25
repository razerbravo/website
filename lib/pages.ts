import type { ComponentType } from "react";
import HomePage from "@/components/pages/home";
import AboutPage from "@/components/pages/about";
import BrandPage from "@/components/pages/brand";
import CookiesPage from "@/components/pages/cookies";
import GiftCardsPage from "@/components/pages/gift-cards";
import GiftCardsGiftCard10Page from "@/components/pages/gift-cards-gift-card-10";
import GiftCardsGiftCard100Page from "@/components/pages/gift-cards-gift-card-100";
import GiftCardsGiftCard25Page from "@/components/pages/gift-cards-gift-card-25";
import GiftCardsGiftCard50Page from "@/components/pages/gift-cards-gift-card-50";
import PrivacyPage from "@/components/pages/privacy";
import RefundsPage from "@/components/pages/refunds";
import ScriptsPage from "@/components/pages/scripts";
import ScriptsAdvancedGaragesPage from "@/components/pages/scripts-advanced-garages";
import ScriptsDealershipsPage from "@/components/pages/scripts-dealerships";
import ScriptsHandlingPage from "@/components/pages/scripts-handling";
import ScriptsHudPage from "@/components/pages/scripts-hud";
import ScriptsMechanicPage from "@/components/pages/scripts-mechanic";
import ScriptsUsedVehiclesPage from "@/components/pages/scripts-used-vehicles";
import ScriptsVehicleKeysPage from "@/components/pages/scripts-vehicle-keys";
import ScriptsVehicleMileagePage from "@/components/pages/scripts-vehicle-mileage";
import ScriptsVehicleStudioPage from "@/components/pages/scripts-vehicle-studio";
import SubscriptionPage from "@/components/pages/subscription";
import SupportPage from "@/components/pages/support";
import TermsPage from "@/components/pages/terms";

export type PageDefinition = {
  slug: string;
  title: string;
  description: string;
  component: ComponentType;
};

export const pages: PageDefinition[] = [
  {
    slug: "/",
    title: "JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "JG Scripts makes the most popular premium vehicle scripts for your FiveM server, compatible with QBCore, Qbox & ESX.",
    component: HomePage,
  },
  {
    slug: "/about",
    title: "About JG Scripts | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "JG Scripts builds premium vehicle gameplay systems and server tools for FiveM roleplay servers. Used by over 8,000 servers worldwide.",
    component: AboutPage,
  },
  {
    slug: "/brand",
    title: "Brand Guide | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "JG Scripts logo assets, brand colours, typography, and usage guidelines.",
    component: BrandPage,
  },
  {
    slug: "/cookies",
    title: "Cookie Policy | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "JG Scripts makes the most popular premium vehicle scripts for your FiveM server, compatible with QBCore, Qbox & ESX.",
    component: CookiesPage,
  },
  {
    slug: "/gift-cards",
    title: "Gift Cards | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "JG Scripts makes the most popular premium vehicle scripts for your FiveM server, compatible with QBCore, Qbox & ESX.",
    component: GiftCardsPage,
  },
  {
    slug: "/gift-cards/gift-card-10",
    title: "£10 Gift Card | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "A £10 gift card to use on the JG Scripts store. An awesome gift for a friend or family member that is looking to enhance their FiveM server.",
    component: GiftCardsGiftCard10Page,
  },
  {
    slug: "/gift-cards/gift-card-100",
    title: "£100 Gift Card | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "A £100 gift card to use on the JG Scripts store. An awesome gift for a friend or family member that is looking to enhance their FiveM server.",
    component: GiftCardsGiftCard100Page,
  },
  {
    slug: "/gift-cards/gift-card-25",
    title: "£25 Gift Card | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "A £25 gift card to use on the JG Scripts store. An awesome gift for a friend or family member that is looking to enhance their FiveM server.",
    component: GiftCardsGiftCard25Page,
  },
  {
    slug: "/gift-cards/gift-card-50",
    title: "£50 Gift Card | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "A £50 gift card to use on the JG Scripts store. An awesome gift for a friend or family member that is looking to enhance their FiveM server.",
    component: GiftCardsGiftCard50Page,
  },
  {
    slug: "/privacy",
    title: "Privacy Policy | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "JG Scripts makes the most popular premium vehicle scripts for your FiveM server, compatible with QBCore, Qbox & ESX.",
    component: PrivacyPage,
  },
  {
    slug: "/refunds",
    title: "Refunds | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "JG Scripts makes the most popular premium vehicle scripts for your FiveM server, compatible with QBCore, Qbox & ESX.",
    component: RefundsPage,
  },
  {
    slug: "/scripts",
    title: "Scripts | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "JG Scripts makes the most popular premium vehicle scripts for your FiveM server, compatible with QBCore, Qbox & ESX.",
    component: ScriptsPage,
  },
  {
    slug: "/scripts/advanced-garages",
    title:
      "Advanced Garages v4 | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "The #1 most popular garage script available for FiveM—featuring public, private, job, and impound support with top-tier performance and seamless integrations.",
    component: ScriptsAdvancedGaragesPage,
  },
  {
    slug: "/scripts/dealerships",
    title: "Dealerships v2 | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "A fully featured dealership system with an in-game creator, ownable businesses, financing, test drives, in-game management, and a sleek UI—easy to run, easy to scale.",
    component: ScriptsDealershipsPage,
  },
  {
    slug: "/scripts/handling",
    title: "Handling Pro | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "Edit vehicle handling in real time with intuitive tools, presets, telemetry, and full JG Mechanic integration—no framework required.",
    component: ScriptsHandlingPage,
  },
  {
    slug: "/scripts/hud",
    title: "HUD | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "FiveM's most flexible HUD: 25+ styles, component drag & resize (even the minimap), ultrawide-ready & vehicle controls. Use with any framework or standalone.",
    component: ScriptsHudPage,
  },
  {
    slug: "/scripts/mechanic",
    title: "Mechanic | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "FiveM's most popular mechanic script—tuning, stance, resprays, dyno, manual transmissions, upgrades, servicing and more in one customizable system.",
    component: ScriptsMechanicPage,
  },
  {
    slug: "/scripts/used-vehicles",
    title: "Used Vehicles | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "Sell real player-owned vehicles through an online marketplace, live auctions, self-service lots and owned dealerships. One click integration with JG Dealerships.",
    component: ScriptsUsedVehiclesPage,
  },
  {
    slug: "/scripts/vehicle-keys",
    title: "Vehicle Keys | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "Branded key fobs, hands-on vehicle theft and security upgrades for your FiveM server.",
    component: ScriptsVehicleKeysPage,
  },
  {
    slug: "/scripts/vehicle-mileage",
    title: "Vehicle Mileage v2 | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description: "Track your vehicle's mileage in real-time.",
    component: ScriptsVehicleMileagePage,
  },
  {
    slug: "/scripts/vehicle-studio",
    title: "Vehicle Studio | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "FiveM vehicle photography tool for creating bulk high-resolution vehicle images with transparent backgrounds for garages, dealerships, stores and custom scripts.",
    component: ScriptsVehicleStudioPage,
  },
  {
    slug: "/subscription",
    title: "JG+ Subscription | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "JG Scripts makes the most popular premium vehicle scripts for your FiveM server, compatible with QBCore, Qbox & ESX.",
    component: SubscriptionPage,
  },
  {
    slug: "/support",
    title: "Support | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "JG Scripts makes the most popular premium vehicle scripts for your FiveM server, compatible with QBCore, Qbox & ESX.",
    component: SupportPage,
  },
  {
    slug: "/terms",
    title: "Terms | JG Scripts | QBCore, Qbox & ESX FiveM Scripts",
    description:
      "JG Scripts makes the most popular premium vehicle scripts for your FiveM server, compatible with QBCore, Qbox & ESX.",
    component: TermsPage,
  },
];

export function getPage(slug: string) {
  const normalized = slug.startsWith("/") ? slug : `/${slug}`;
  return pages.find((page) => page.slug === normalized);
}
