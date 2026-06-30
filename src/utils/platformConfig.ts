import type { Platform } from "@/types";
import { InstagramIcon, YouTubeIcon, TikTokIcon } from "./platformIcons";

/**
 * Returns the platform icon component for the given platform.
 * Kept here (non-JSX file) to satisfy react-refresh/only-export-components
 * which requires .tsx files that export components to export ONLY components.
 */
export function getPlatformIcon(platform: Platform, className?: string) {
  switch (platform) {
    case "instagram":
      return InstagramIcon({ className });
    case "youtube":
      return YouTubeIcon({ className });
    case "tiktok":
      return TikTokIcon({ className });
  }
}

export const PLATFORM_COLORS: Record<Platform, string> = {
  instagram: "from-purple-500 via-pink-500 to-orange-400",
  youtube: "from-red-500 to-red-600",
  tiktok: "from-gray-900 to-gray-700",
};

export const PLATFORM_ACCENT: Record<Platform, string> = {
  instagram: "text-pink-500",
  youtube: "text-red-500",
  tiktok: "text-gray-800 dark:text-white",
};

export const PLATFORM_BG: Record<Platform, string> = {
  instagram: "bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400",
  youtube: "bg-red-500",
  tiktok: "bg-gray-900",
};
