import type { MetadataRoute } from "next";

const BASE_URL = "https://metamersist.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/farmerapp",
    "/flayr",
    "/legalmind",
    "/agriinsights",
    "/farmerapp/privacy-policy",
    "/farmerapp/delete-policy",
    "/flayr/privacy-policy",
    "/flayr/safety-standards",
    "/legalmind/privacy-policy",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route.includes("policy") ? 0.3 : 0.8,
  }));
}
