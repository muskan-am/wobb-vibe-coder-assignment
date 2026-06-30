import { memo } from "react";
import type { Platform, UserProfileSummary } from "@/types";
import { ProfileCard } from "./ProfileCard";

interface ProfileListProps {
  profiles: UserProfileSummary[];
  platform: Platform;
  isLoading?: boolean;
}

const SkeletonCard = memo(function SkeletonCard() {
  return (
    <div className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl animate-pulse">
      <div className="w-12 h-12 bg-gray-200 rounded-full shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3.5 bg-gray-200 rounded w-32" />
        <div className="h-3 bg-gray-100 rounded w-24" />
        <div className="h-3 bg-gray-100 rounded w-20" />
      </div>
      <div className="w-16 h-7 bg-gray-100 rounded-lg shrink-0" />
    </div>
  );
});

const EmptyState = memo(function EmptyState({ query }: { query?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <svg
          className="w-8 h-8 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <h3 className="text-sm font-semibold text-gray-700 mb-1">No results found</h3>
      {query ? (
        <p className="text-sm text-gray-400">
          No influencers matched{" "}
          <span className="font-medium text-gray-600">"{query}"</span>
        </p>
      ) : (
        <p className="text-sm text-gray-400">Try selecting a different platform</p>
      )}
    </div>
  );
});

export const ProfileList = memo(function ProfileList({
  profiles,
  platform,
  isLoading = false,
}: ProfileListProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-3" aria-busy="true" aria-label="Loading profiles">
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (profiles.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="flex flex-col gap-3" role="list" aria-label="Influencer profiles">
      {profiles.map((profile) => (
        <div key={profile.user_id} role="listitem">
          <ProfileCard profile={profile} platform={platform} />
        </div>
      ))}
    </div>
  );
});
