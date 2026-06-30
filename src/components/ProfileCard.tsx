import { memo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import type { Platform, UserProfileSummary } from "@/types";
import { VerifiedBadge } from "./VerifiedBadge";
import { useListStore } from "@/store/useListStore";
import { formatCount } from "@/utils/formatters";
import { resolveUsername } from "@/utils/dataHelpers";
import { getPlatformIcon } from "@/utils/platformConfig";

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
}

export const ProfileCard = memo(function ProfileCard({
  profile,
  platform,
}: ProfileCardProps) {
  const navigate = useNavigate();
  const { addToList, removeFromList, isInList } = useListStore();
  const username = resolveUsername(profile);
  const inList = isInList(profile.user_id);

  const handleCardClick = useCallback(() => {
    navigate(`/profile/${username}?platform=${platform}`);
  }, [navigate, username, platform]);

  const handleListToggle = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (inList) {
        removeFromList(profile.user_id);
      } else {
        addToList({
          user_id: profile.user_id,
          username,
          fullname: profile.fullname,
          picture: profile.picture,
          is_verified: profile.is_verified,
          followers: profile.followers,
          platform,
        });
      }
    },
    [inList, addToList, removeFromList, profile, username, platform]
  );

  return (
    <div
      onClick={handleCardClick}
      role="article"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleCardClick()}
      className="
        group flex items-center gap-4 p-4
        bg-white border border-gray-100 rounded-2xl
        cursor-pointer transition-all duration-200
        hover:border-violet-200 hover:shadow-lg hover:shadow-violet-50
        hover:-translate-y-0.5
        focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500
      "
    >
      {/* Avatar */}
      <div className="relative shrink-0">
        <img
          src={profile.picture}
          alt={`${profile.fullname} avatar`}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.fullname)}&background=8b5cf6&color=fff&size=96`;
          }}
        />
        {/* Platform badge */}
        <span
          className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white shadow flex items-center justify-center text-[10px]"
          aria-label={platform}
        >
          {getPlatformIcon(platform, "w-3 h-3")}
        </span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1 leading-tight">
          <span className="font-semibold text-gray-900 text-sm truncate">
            @{username}
          </span>
          <VerifiedBadge verified={profile.is_verified} />
        </div>
        <p className="text-xs text-gray-500 truncate mt-0.5">{profile.fullname}</p>
        <p className="text-xs text-gray-400 mt-1 font-medium">
          {formatCount(profile.followers)} followers
        </p>
      </div>

      {/* Add / Remove button */}
      <button
        type="button"
        onClick={handleListToggle}
        aria-label={inList ? `Remove ${profile.fullname} from list` : `Add ${profile.fullname} to list`}
        className={`
          shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg
          text-xs font-medium transition-all duration-200
          focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500
          ${
            inList
              ? "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100"
              : "bg-violet-50 text-violet-700 border border-violet-200 hover:bg-violet-100 opacity-0 group-hover:opacity-100"
          }
        `}
      >
        {inList ? (
          <>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Remove
          </>
        ) : (
          <>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add
          </>
        )}
      </button>
    </div>
  );
});
