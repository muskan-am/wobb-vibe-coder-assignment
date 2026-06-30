import { useState, useMemo, useCallback } from "react";
import type { Platform } from "@/types";
import { Layout } from "@/components/Layout";
import { PlatformFilter } from "@/components/PlatformFilter";
import { ProfileList } from "@/components/ProfileList";
import { SearchBar } from "@/components/SearchBar";
import { extractProfiles, filterProfiles, getPlatformLabel } from "@/utils/dataHelpers";

export function SearchPage() {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [searchQuery, setSearchQuery] = useState("");

  // Memoize the full profile list — re-runs only when platform changes
  const allProfiles = useMemo(() => extractProfiles(platform), [platform]);

  // Memoize filtered list — re-runs only when allProfiles or query changes
  const filteredProfiles = useMemo(
    () => filterProfiles(allProfiles, searchQuery),
    [allProfiles, searchQuery]
  );

  const handlePlatformChange = useCallback((p: Platform) => {
    setPlatform(p);
    setSearchQuery("");
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="mb-8">
        <div className="bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-700 rounded-3xl px-6 py-10 text-white relative overflow-hidden">
          {/* Decorative blobs */}
          <div className="absolute -top-8 -right-8 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" aria-hidden="true" />
          <div className="absolute -bottom-12 -left-8 w-52 h-52 bg-white/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

          <div className="relative">
            <p className="text-violet-200 text-xs font-semibold uppercase tracking-widest mb-2">
              Influencer Discovery
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold leading-tight mb-3">
              Find top creators<br />
              <span className="text-violet-200">across every platform</span>
            </h1>
            <p className="text-violet-100 text-sm leading-relaxed max-w-md">
              Browse verified influencers on Instagram, YouTube, and TikTok. Save your favourites and build curated lists.
            </p>
          </div>
        </div>
      </section>

      {/* Controls */}
      <section className="mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <PlatformFilter selected={platform} onChange={handlePlatformChange} />
        <div className="w-full sm:ml-auto sm:max-w-sm">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>
      </section>

      {/* Results header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-gray-700">
          {getPlatformLabel(platform)} Influencers
        </h2>
        <p className="text-xs text-gray-400">
          {filteredProfiles.length === allProfiles.length
            ? `${allProfiles.length} total`
            : `${filteredProfiles.length} of ${allProfiles.length}`}
        </p>
      </div>

      {/* Profile list */}
      <ProfileList
        profiles={filteredProfiles}
        platform={platform}
      />
    </Layout>
  );
}
