import { useEffect, useReducer, useCallback } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import type { FullUserProfile, Platform, ProfileDetailResponse } from "@/types";
import { formatCount, formatEngagementRate } from "@/utils/formatters";
import { loadProfileByUsername } from "@/utils/profileLoader";
import { useListStore } from "@/store/useListStore";
import { getPlatformIcon, PLATFORM_BG } from "@/utils/platformConfig";
import { getPlatformLabel } from "@/utils/dataHelpers";

interface StatCardProps {
  label: string;
  value: string;
}

function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 text-center">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="text-lg font-bold text-gray-900">{value}</p>
    </div>
  );
}

type FetchState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: ProfileDetailResponse }
  | { status: "error" };

type FetchAction =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; data: ProfileDetailResponse }
  | { type: "FETCH_ERROR" };

function fetchReducer(_state: FetchState, action: FetchAction): FetchState {
  switch (action.type) {
    case "FETCH_START":
      return { status: "loading" };
    case "FETCH_SUCCESS":
      return { status: "success", data: action.data };
    case "FETCH_ERROR":
      return { status: "error" };
  }
}

function LoadingSkeleton({ username }: { username: string }) {
  return (
    <Layout>
      <div className="animate-pulse" aria-busy="true" aria-label={`Loading profile for @${username}`}>
        {/* Back link placeholder */}
        <div className="h-4 w-24 bg-gray-200 rounded mb-6" />
        {/* Profile header */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 mb-6">
          <div className="flex items-start gap-5">
            <div className="w-20 h-20 bg-gray-200 rounded-full shrink-0" />
            <div className="flex-1 space-y-3 pt-1">
              <div className="h-5 bg-gray-200 rounded w-40" />
              <div className="h-4 bg-gray-100 rounded w-28" />
              <div className="h-3 bg-gray-100 rounded w-24" />
            </div>
          </div>
        </div>
        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 bg-gray-100 rounded-2xl" />
          ))}
        </div>
      </div>
    </Layout>
  );
}

export function ProfileDetailPage() {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const platform = (searchParams.get("platform") ?? "instagram") as Platform;

  const [fetchState, dispatch] = useReducer(fetchReducer, { status: "idle" } as FetchState);

  const { addToList, removeFromList, isInList } = useListStore();

  useEffect(() => {
    if (!username) return;
    dispatch({ type: "FETCH_START" });

    loadProfileByUsername(username)
      .then((data) => {
        if (data) {
          dispatch({ type: "FETCH_SUCCESS", data });
        } else {
          dispatch({ type: "FETCH_ERROR" });
        }
      })
      .catch(() => {
        dispatch({ type: "FETCH_ERROR" });
      });
  }, [username]);

  const handleListToggle = useCallback(
    (user: FullUserProfile) => {
      const uid = user.user_id ?? "";
      if (isInList(uid)) {
        removeFromList(uid);
      } else {
        addToList({
          user_id: uid,
          username: user.username ?? user.handle ?? username ?? "unknown",
          fullname: user.fullname,
          picture: user.picture,
          is_verified: user.is_verified,
          followers: user.followers,
          platform,
        });
      }
    },
    [isInList, addToList, removeFromList, platform, username]
  );

  // Invalid route
  if (!username) {
    return (
      <Layout>
        <p className="text-gray-500">Invalid profile URL.</p>
        <Link to="/" className="text-violet-600 text-sm mt-2 inline-block hover:underline">
          ← Back to search
        </Link>
      </Layout>
    );
  }

  // Loading
  if (fetchState.status === "idle" || fetchState.status === "loading") {
    return <LoadingSkeleton username={username} />;
  }

  // Error / not found
  if (fetchState.status === "error") {
    return (
      <Layout>
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-violet-600 hover:underline mb-6">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to search
        </Link>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-sm font-semibold text-gray-700 mb-1">Profile not found</h2>
          <p className="text-sm text-gray-400">
            No detailed data available for <span className="font-medium text-gray-600">@{username}</span>.
          </p>
        </div>
      </Layout>
    );
  }

  const user: FullUserProfile = fetchState.data.data.user_profile;
  const displayUsername = user.username ?? user.handle ?? username;
  const inList = user.user_id ? isInList(user.user_id) : false;

  const platformBadgeClass = PLATFORM_BG[platform];

  return (
    <Layout>
      {/* Back link */}
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-sm text-violet-600 hover:underline mb-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to search
      </Link>

      {/* Profile header card */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 mb-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          {/* Avatar */}
          <div className="relative shrink-0">
            <img
              src={user.picture}
              alt={`${user.fullname} avatar`}
              className="w-20 h-20 rounded-full object-cover ring-4 ring-white shadow-md"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullname)}&background=8b5cf6&color=fff&size=160`;
              }}
            />
            {/* Platform badge */}
            <span
              className={`absolute -bottom-1 -right-1 w-7 h-7 rounded-full ${platformBadgeClass} text-white flex items-center justify-center shadow`}
              aria-label={getPlatformLabel(platform)}
            >
              {getPlatformIcon(platform, "w-3.5 h-3.5")}
            </span>
          </div>

          {/* Name and meta */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-bold text-gray-900 leading-tight">
                @{displayUsername}
              </h1>
              <VerifiedBadge verified={user.is_verified} size="md" />
              <span
                className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full text-white ${platformBadgeClass}`}
              >
                {getPlatformIcon(platform, "w-3 h-3")}
                {getPlatformLabel(platform)}
              </span>
            </div>
            <p className="text-gray-500 text-sm mt-0.5">{user.fullname}</p>
            {user.description && (
              <p className="mt-3 text-sm text-gray-600 leading-relaxed max-w-xl">
                {user.description}
              </p>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 shrink-0">
            {user.url && (
              <a
                href={user.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                View Profile
              </a>
            )}
            <button
              type="button"
              onClick={() => handleListToggle(user)}
              aria-pressed={inList}
              className={`
                inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium
                transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500
                ${
                  inList
                    ? "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100"
                    : "bg-violet-600 text-white hover:bg-violet-700 shadow-sm shadow-violet-200"
                }
              `}
            >
              {inList ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Remove from List
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add to List
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <section aria-label="Profile statistics">
        <h2 className="text-sm font-semibold text-gray-700 mb-3">Statistics</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <StatCard label="Followers" value={formatCount(user.followers)} />
          <StatCard
            label="Engagement Rate"
            value={formatEngagementRate(user.engagement_rate)}
          />
          {user.posts_count !== undefined && (
            <StatCard label="Posts" value={user.posts_count.toLocaleString()} />
          )}
          {user.avg_likes !== undefined && (
            <StatCard label="Avg Likes" value={formatCount(user.avg_likes)} />
          )}
          {user.avg_comments !== undefined && (
            <StatCard label="Avg Comments" value={formatCount(user.avg_comments)} />
          )}
          {user.avg_views !== undefined && user.avg_views > 0 && (
            <StatCard label="Avg Views" value={formatCount(user.avg_views)} />
          )}
          {user.engagements !== undefined && (
            <StatCard label="Engagements" value={formatCount(user.engagements)} />
          )}
        </div>
      </section>
    </Layout>
  );
}
