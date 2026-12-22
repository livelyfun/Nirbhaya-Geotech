export type ProjectSector =
  | "Residential"
  | "Commercial"
  | "Hospitality"
  | "Institutional"
  | "Infrastructure";

export type ArticleCategory =
  | "Ground & Foundations"
  | "Design & Build"
  | "Case Notes"
  | "Local Guides"
  | "Lab & Materials";

export interface MediaAsset {
  /** Local fallback path in /public during Phase 1 or full URL in Phase 2 */
  url: string;
  /** Cloudinary public_id (populated when CMS + Cloudinary media uploads are wired) */
  publicId?: string;
  alt: string;
  width: number;
  height: number;
}

export interface SiteSettings {
  companyName: string;
  shortName: string;
  tagline: string;
  description: string;
  registrationNote: string;
  address: {
    line1: string;
    city: string;
    country: string;
  };
  contact: {
    phonePrimary?: string;
    phoneSecondary?: string;
    email: string;
    officeHours: string;
  };
  heroStats: Array<{
    value: string;
    label: string;
    unit?: string;
  }>;
  standards: Array<{
    code: string;
    authority: string;
    scope: string;
  }>;
}

export interface Service {
  id: string;
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  iconName:
    | "soil"
    | "structure"
    | "planning"
    | "construction"
    | "architecture"
    | "interior"
    | "estimate"
    | "valuation"
    | "survey";
  featured: boolean;
  standards: string[];
  fieldMethods: string[];
  deliverables: string[];
  equipmentUsed: string[];
  idealFor: string[];
  image: MediaAsset;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  location: string;
  sector: ProjectSector;
  year: string;
  featured: boolean;
  scope: string;
  services: string[];
  summary: string;
  challenge: string;
  methodology: string;
  outcome: string;
  standards: string[];
  keyFindings: Array<{
    parameter: string;
    value: string;
  }>;
  image: MediaAsset;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  /** Short working philosophy shown as a pull-quote on the team card */
  motto: string;
  credentials: string;
  experienceYears: number;
  specialization: string;
  bio: string;
  /** Optional portrait; a monogram tile is rendered when omitted */
  image?: MediaAsset;
}

export interface ProcessStep {
  step: string;
  code: string;
  title: string;
  summary: string;
  deliverable: string;
}

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "figure"; asset: MediaAsset; caption?: string };

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  tags: string[];
  publishedAt: string;
  readingTime: string;
  authorName: string;
  authorRole: string;
  cover: MediaAsset;
  featured: boolean;
  body: ArticleBlock[];
  relatedProjectSlug?: string;
  relatedServiceSlugs?: string[];
  seo: {
    title: string;
    description: string;
  };
}

export interface InquiryPayload {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  serviceSlug: string;
  sector: ProjectSector | "Other";
  siteLocation: string;
  projectScale: string;
  timeline: string;
  scopeNotes: string;
}

export type ServiceOption = Pick<Service, "id" | "index" | "slug" | "title">;

export type ServiceListItem = Pick<
  Service,
  | "id"
  | "index"
  | "slug"
  | "title"
  | "shortTitle"
  | "summary"
  | "description"
  | "iconName"
  | "featured"
  | "standards"
  | "deliverables"
  | "image"
>;

export type ProjectSummary = Pick<
  Project,
  | "id"
  | "slug"
  | "title"
  | "client"
  | "location"
  | "sector"
  | "year"
  | "featured"
  | "scope"
  | "services"
  | "summary"
  | "image"
>;

export type ArticleSummary = Pick<
  Article,
  | "id"
  | "slug"
  | "title"
  | "excerpt"
  | "category"
  | "tags"
  | "publishedAt"
  | "readingTime"
  | "authorName"
  | "cover"
  | "featured"
>;
