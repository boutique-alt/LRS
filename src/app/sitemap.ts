import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://legalreliefsociety.org";
  const routes = [
    "",
    "/vision",
    "/about",
    "/publication",
    "/faq",
    "/services",
    "/membership",
    "/contact",
    "/disclaimer",
    "/privacy-policy",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
