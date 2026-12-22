import { revalidateTag } from "next/cache";

export const CMS_TAGS = {
  site: "site",
  services: "services",
  projects: "projects",
  articles: "articles",
  team: "team",
  process: "process",
} as const;

export function revalidateCmsTags(
  ...tags: Array<(typeof CMS_TAGS)[keyof typeof CMS_TAGS]>
) {
  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }
}
