import type { MetadataRoute } from "next";
import { menuCategories, getMenuSlug } from "./data/menu";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://cicispizzamenus.com";

  const staticPages = [
    "",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/disclaimer",
  ];

  const staticUrls: MetadataRoute.Sitemap = staticPages.map(
    (page) => ({
      url: `${baseUrl}${page}`,
    })
  );

  const menuUrls: MetadataRoute.Sitemap = menuCategories
    .flatMap((category) => category.items)
    .map((item) => ({
      url: `${baseUrl}/menu/${getMenuSlug(item)}`,
    }));

  return [...staticUrls, ...menuUrls];
}