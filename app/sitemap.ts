import type { MetadataRoute } from "next";

const BASE_URL = "https://metamersist.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/products",
    "/technology",
    "/about",
    "/contact",
    "/shivaar",
    "/flayr",
    "/legalmind",
    "/agriinsights",
    "/shivaar/privacy-policy",
    "/shivaar/delete-policy",
    "/flayr/privacy-policy",
    "/flayr/delete-policy",
    "/flayr/safety-standards",
    "/legalmind/privacy-policy",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route.includes("policy") ? 0.3 : 0.8,
  }));
}
