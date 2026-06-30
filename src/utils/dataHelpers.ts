import instagramData from "@/assets/data/search/instagram.json";
import youtubeData from "@/assets/data/search/youtube.json";
import tiktokData from "@/assets/data/search/tiktok.json";
import type { Platform, SearchData, UserProfileSummary } from "@/types";

const platformData: Record<Platform, SearchData> = {
  instagram: instagramData as SearchData,
  youtube: youtubeData as SearchData,
  tiktok: tiktokData as SearchData,
};

export function getSearchData(platform: Platform): SearchData {
  return platformData[platform];
}

/**
 * Resolve a display username for a profile.
 * YouTube profiles sometimes only have `handle` or `custom_name` instead of `username`.
 */
export function resolveUsername(profile: UserProfileSummary): string {
  return profile.username ?? profile.handle ?? profile.custom_name ?? "unknown";
}

export function extractProfiles(platform: Platform): UserProfileSummary[] {
  const data = getSearchData(platform);
  return data.accounts.map((item) => item.account.user_profile);
}

/**
 * Bug fix: original implementation was case-sensitive on username.
 * Now both username and fullname comparisons are case-insensitive.
 */
export function filterProfiles(
  profiles: UserProfileSummary[],
  query: string
): UserProfileSummary[] {
  if (!query.trim()) return profiles;
  const lower = query.toLowerCase();
  return profiles.filter((p) => {
    const username = resolveUsername(p).toLowerCase();
    const fullname = p.fullname.toLowerCase();
    return username.includes(lower) || fullname.includes(lower);
  });
}

export const PLATFORMS: Platform[] = ["instagram", "youtube", "tiktok"];

export const PLATFORM_LABELS: Record<Platform, string> = {
  instagram: "Instagram",
  youtube: "YouTube",
  tiktok: "TikTok",
};

export function getPlatformLabel(platform: Platform): string {
  return PLATFORM_LABELS[platform];
}
