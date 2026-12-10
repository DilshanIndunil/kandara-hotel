import type { MetadataRoute } from "next";
import { ROOMS } from "@/data/rooms";
import { JOURNAL_ARTICLES } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kandara-hotel.vercel.app";

  const staticRoutes = [
    "",
    "/rooms",
    "/accommodation",
    "/our-services",
    "/about-us",
    "/our-team",
    "/contact-us",
    "/journal",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const roomRoutes = ROOMS.map((room) => ({
    url: `${baseUrl}/rooms/${room.slug}`,
    lastModified: new Date(),
  }));

  const journalRoutes = JOURNAL_ARTICLES.map((article) => ({
    url: `${baseUrl}/journal/${article.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...roomRoutes, ...journalRoutes];
}
