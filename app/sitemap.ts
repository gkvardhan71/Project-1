import type { MetadataRoute } from "next";

const routes = ["", "/about", "/skills", "/courses", "/projects", "/blog", "/resources", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://keshavardhan.com${route}`,
    lastModified: new Date()
  }));
}
