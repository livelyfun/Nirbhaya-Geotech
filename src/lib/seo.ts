import { getMediaUrl } from "@/lib/cloudinary";
import type {
  Article,
  MediaAsset,
  Project,
  Service,
  SiteSettings,
} from "@/types/cms";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://nirbhayageotech.com.np"
).replace(/\/+$/, "");

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const DEFAULT_OG_ASSET: MediaAsset = {
  url: "/images/hero-birtamode-duplex.jpg",
  publicId: "nirbhaya/images/hero-birtamode-duplex.jpg",
  alt: "Modern duplex residence designed by Nirbhaya Geotech in Birtamode, Jhapa",
  width: 1920,
  height: 1080,
};

const LOGO_ASSET: MediaAsset = {
  url: "/brand/logo-mark.png",
  publicId: "nirbhaya/brand/logo-mark.png",
  alt: "Nirbhaya Geotech Engineering Company Pvt. Ltd.",
  width: 512,
  height: 432,
};

const AREA_SERVED = [
  "Birtamode",
  "Jhapa",
  "Damak",
  "Bhadrapur",
  "Mechinagar",
  "Koshi Province",
  "Eastern Nepal",
];

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function resolveOgImageUrl(asset?: MediaAsset): string {
  const target = asset ?? DEFAULT_OG_ASSET;
  const resolved = getMediaUrl(target, {
    width: 1200,
    height: 630,
    crop: "fill",
  });
  return /^https?:\/\//i.test(resolved) ? resolved : absoluteUrl(resolved);
}

export const DEFAULT_OG_IMAGE_URL = resolveOgImageUrl(DEFAULT_OG_ASSET);

export const DEFAULT_OG_IMAGES = [
  {
    url: DEFAULT_OG_IMAGE_URL,
    width: 1200,
    height: 630,
    alt: DEFAULT_OG_ASSET.alt,
  },
];

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildSiteGraphJsonLd(settings: SiteSettings) {
  const org: Record<string, unknown> = {
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": ORG_ID,
    name: settings.companyName,
    alternateName: [
      settings.shortName,
      "निर्भय जिओटेक ईन्जिनियरिङ कम्पनी",
    ],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: resolveOgImageUrl(LOGO_ASSET),
    },
    image: resolveOgImageUrl(DEFAULT_OG_ASSET),
    description: settings.description,
    foundingDate: "2020",
    email: settings.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address.line1,
      addressLocality: "Birtamode",
      addressRegion: "Koshi Province",
      addressCountry: "NP",
    },
    areaServed: AREA_SERVED.map((name) => ({
      "@type": "AdministrativeArea",
      name,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    knowsAbout: [
      "Soil Testing and Reporting (माटो परीक्षण)",
      "Geotechnical Engineering",
      "Structural Analysis of Concrete and Steel Structures",
      "NBC 105:2020 Seismic Design",
      "Architectural Drawing and Planning",
      "Interior and Exterior 3D Design",
      "Rural and Urban Planning with DPR",
      "Estimating and Costing",
      "Property Valuation",
      "Land Surveying",
      "Construction Consulting and Contracting",
    ],
  };

  if (settings.contact.phonePrimary) {
    org.telephone = settings.contact.phonePrimary;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      org,
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: settings.companyName,
        publisher: {
          "@id": ORG_ID,
        },
        inLanguage: "en-NP",
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildServiceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.shortTitle,
    url: absoluteUrl(`/services/${service.slug}`),
    image: resolveOgImageUrl(service.image),
    provider: {
      "@id": ORG_ID,
    },
    areaServed: ["Birtamode", "Jhapa", "Koshi Province", "Nepal"].map(
      (name) => ({
        "@type": "AdministrativeArea",
        name,
      })
    ),
  };
}

export function buildProjectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: absoluteUrl(`/projects/${project.slug}`),
    image: resolveOgImageUrl(project.image),
    dateCreated: project.year,
    creator: {
      "@id": ORG_ID,
    },
    locationCreated: {
      "@type": "Place",
      name: project.location,
    },
    genre: project.sector,
  };
}

export function buildArticleJsonLd(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seo.description,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    articleSection: article.category,
    keywords: article.tags.join(", "),
    author: {
      "@type": "Person",
      name: article.authorName,
      jobTitle: article.authorRole,
    },
    publisher: {
      "@id": ORG_ID,
    },
    image: resolveOgImageUrl(article.cover),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/journal/${article.slug}`),
    },
  };
}
