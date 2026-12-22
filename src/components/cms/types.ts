export type CmsTabId =
  | "overview"
  | "projects"
  | "services"
  | "articles"
  | "team"
  | "inquiries"
  | "settings"
  | "media"
  | "security";

export interface InquiryRecord {
  id: number;
  referenceCode: string;
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  serviceSlug: string;
  sector: string;
  siteLocation: string;
  projectScale: string;
  timeline: string;
  scopeNotes: string;
  status: "new" | "reviewed" | "quoted" | "archived";
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface MediaAssetRecord {
  id: number;
  publicId: string;
  url: string;
  width: number;
  height: number;
  format: string;
  alt: string;
  folder: string;
  localPath?: string | null;
  createdAt?: string;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
